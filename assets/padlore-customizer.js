/*
  PADLORE — Customize page ("Create your mat.")
  - The visitor's image is shown on the mat, on the size guide's desk, to scale.
  - Make it fit: drag (mouse / finger), pinch or slider to zoom, 90° rotation,
    arrows to nudge, center, reset. The image always covers the mat, never
    stretched: the crop keeps the real ratio of the chosen size.
  - Print quality: pixels of the original image actually used across the mat's
    width, divided by its width in inches. Thresholds come from the section
    settings (to be replaced by the supplier's values).
  - Add to cart: the print file is generated from the ORIGINAL image (crop,
    zoom, rotation; no desk, no effects), plus a small preview, and sent with
    the original as line item properties of the real Shopify variant.
  No library. Reduced motion respected through CSS.
*/
(function () {
  var KEYBOARD = [44, 13.1];
  var MOUSE = [6.4, 12];
  var CENTER_Y = 0.58;
  var UNIT_KEY = 'padlore-unit';
  var WORK_MAX = 2400; // longest side of the in-browser working copy (preview only)
  var PRINT_MAX_AREA = 16777216; // biggest canvas every browser (iPhone included) can export
  var MAX_ZOOM = 5;
  var US_ZONE = /^(America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Boise|Juneau|Sitka|Nome|Adak|Metlakatla|Yakutat|Menominee|Indiana\/.+|Kentucky\/.+|North_Dakota\/.+)|Pacific\/Honolulu)$/;

  function storedUnit() {
    try {
      var u = window.localStorage.getItem(UNIT_KEY);
      return u === 'cm' || u === 'in' ? u : null;
    } catch (e) {
      return null;
    }
  }

  function looksUS() {
    var lang = (navigator.language || '').toLowerCase();
    var zone = '';
    try {
      zone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    } catch (e) {}
    return lang === 'en-us' && US_ZONE.test(zone);
  }

  function inches(cm) {
    return String(Math.round((cm / 2.54) * 10) / 10);
  }

  function dims(w, h, unit) {
    return unit === 'in' ? inches(w) + ' × ' + inches(h) + ' in' : w + ' × ' + h + ' cm';
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function init(root) {
    if (root.dataset.czReady) return;
    root.dataset.czReady = 'true';

    var $ = function (s) {
      return root.querySelector(s);
    };
    var $$ = function (s) {
      return Array.prototype.slice.call(root.querySelectorAll(s));
    };

    var deskW = parseFloat(root.dataset.deskWidth) || 160;
    var deskH = deskW / 2;
    var qExcellent = parseFloat(root.dataset.qExcellent) || 150;
    var qAcceptable = parseFloat(root.dataset.qAcceptable) || 100;
    var maxBytes = (parseFloat(root.dataset.maxMb) || 20) * 1024 * 1024;
    var demo = root.hasAttribute('data-cz-demo');

    var scene = $('[data-cz-scene]');
    var mat = $('[data-cz-mat]');
    var canvas = $('[data-cz-canvas]');
    var ctx = canvas.getContext('2d');
    var keyboard = $('[data-cz-keyboard]');
    var mouse = $('[data-cz-mouse]');
    var label = $('[data-cz-label]');
    var rulerW = $('[data-cz-ruler-w]');
    var rulerH = $('[data-cz-ruler-h]');
    var hint = $('[data-cz-hint]');
    var input = $('[data-cz-input]');
    var drop = $('[data-cz-drop]');
    var fileBox = $('[data-cz-file]');
    var errorBox = $('[data-cz-error]');
    var zoomRange = $('[data-cz-zoom]');
    var confirmBox = $('[data-cz-confirm]');
    var addButton = $('[data-cz-add]');
    var status = $('[data-cz-status]');
    var reviewCanvas = $('[data-cz-review-canvas]');
    var sizes = $$('[data-cz-size]');
    var unitButtons = $$('[data-sg-unit-btn]');
    var modeButtons = $$('[data-cz-mode]');

    var state = {
      file: null,
      image: null, // original, full resolution
      work: null, // smaller copy for the preview
      iw: 0,
      ih: 0,
      rot: 0,
      zoom: 1,
      px: 0.5, // center of the crop, share of the rotated image
      py: 0.5,
      w: 80,
      h: 30,
      size: null,
      mode: 'desk',
      unit: 'cm',
      objectUrl: null
    };

    /* ---------- crop geometry ---------- */

    function rotatedSize() {
      return state.rot % 180 === 0 ? [state.iw, state.ih] : [state.ih, state.iw];
    }

    // Crop window in pixels of the rotated original image.
    function crop() {
      var r = rotatedSize();
      var ratio = state.w / state.h;
      var base = Math.min(r[0], r[1] * ratio);
      var cw = base / state.zoom;
      var ch = cw / ratio;
      var cx = clamp(state.px * r[0], cw / 2, r[0] - cw / 2);
      var cy = clamp(state.py * r[1], ch / 2, r[1] - ch / 2);
      state.px = cx / r[0];
      state.py = cy / r[1];
      return { x: cx - cw / 2, y: cy - ch / 2, w: cw, h: ch, rw: r[0], rh: r[1] };
    }

    // Draws the crop of `src` (the original or a scaled copy of it) into a w × h area.
    function drawCrop(context, src, outW, outH) {
      var c = crop();
      var s = src.width / state.iw || 1; // src pixels per original pixel
      context.save();
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = 'high';
      context.scale(outW / c.w, outH / c.h);
      context.translate(-c.x, -c.y);
      if (state.rot === 90) {
        context.translate(state.ih, 0);
        context.rotate(Math.PI / 2);
      } else if (state.rot === 180) {
        context.translate(state.iw, state.ih);
        context.rotate(Math.PI);
      } else if (state.rot === 270) {
        context.translate(0, state.iw);
        context.rotate(-Math.PI / 2);
      }
      context.scale(1 / s, 1 / s);
      context.drawImage(src, 0, 0);
      context.restore();
    }

    function ppi() {
      return crop().w / (state.w / 2.54);
    }

    function qualityLevel() {
      var v = ppi();
      if (v >= qExcellent) return 'excellent';
      if (v >= qAcceptable) return 'acceptable';
      return 'low';
    }

    /* ---------- drawing ---------- */

    var frame = null;
    function render() {
      if (frame) return;
      frame = requestAnimationFrame(function () {
        frame = null;
        draw();
      });
    }

    function draw() {
      var rect = mat.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var cw = Math.max(1, Math.round(rect.width * dpr));
      var chh = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== cw || canvas.height !== chh) {
        canvas.width = cw;
        canvas.height = chh;
      }
      ctx.clearRect(0, 0, cw, chh);
      if (state.work) drawCrop(ctx, state.work, cw, chh);
      drawReview();
    }

    function drawReview() {
      if (!reviewCanvas) return;
      var box = reviewCanvas.parentNode.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var ratio = state.w / state.h;
      var bw = box.width * 0.86;
      var bh = box.height * 0.8;
      var w = Math.min(bw, bh * ratio);
      var h = w / ratio;
      reviewCanvas.style.width = w + 'px';
      reviewCanvas.style.height = h + 'px';
      reviewCanvas.width = Math.round(w * dpr);
      reviewCanvas.height = Math.round(h * dpr);
      var rc = reviewCanvas.getContext('2d');
      rc.fillStyle = '#16151d';
      rc.fillRect(0, 0, reviewCanvas.width, reviewCanvas.height);
      if (state.work) drawCrop(rc, state.work, reviewCanvas.width, reviewCanvas.height);
    }

    if ('ResizeObserver' in window) {
      new ResizeObserver(render).observe(mat);
    }
    window.addEventListener('resize', function () {
      place();
    });

    /* ---------- placing the mat ---------- */

    function placePct(el, left, top, width, height) {
      if (!el) return;
      el.style.left = left + '%';
      el.style.top = top + '%';
      el.style.width = width + '%';
      el.style.height = height + '%';
    }

    function place() {
      var w = state.w;
      var h = state.h;
      var cy = CENTER_Y * deskH;
      var keyboardX = deskW / 2 - 8;
      var mouseX = deskW / 2 + 36;
      placePct(keyboard, (keyboardX / deskW) * 100, (cy / deskH) * 100, (KEYBOARD[0] / deskW) * 100, (KEYBOARD[1] / deskH) * 100);
      placePct(mouse, (mouseX / deskW) * 100, (cy / deskH) * 100, (MOUSE[0] / deskW) * 100, (MOUSE[1] / deskH) * 100);

      var matW, matH, left, top;
      if (state.mode === 'design') {
        // The mat alone, as large as it fits (2:1 scene).
        var s = Math.min((0.84 * 2) / w, 0.7 / h); // in scene heights per cm
        matW = ((w * s) / 2) * 100;
        matH = h * s * 100;
        left = 50;
        top = 52;
      } else {
        var matX = w < 50 ? mouseX : deskW / 2;
        matW = (w / deskW) * 100;
        matH = (h / deskH) * 100;
        left = (matX / deskW) * 100;
        top = (cy / deskH) * 100;
      }
      placePct(mat, left, top, matW, matH);
      if (rulerW) {
        rulerW.style.left = left + '%';
        rulerW.style.top = 'calc(' + (top - matH / 2) + '% - 1.4rem)';
        rulerW.textContent = state.unit === 'in' ? inches(w) + ' in' : w + ' cm';
      }
      if (rulerH) {
        rulerH.style.left = 'calc(' + (left - matW / 2) + '% - 1.4rem)';
        rulerH.style.top = top + '%';
        rulerH.textContent = state.unit === 'in' ? inches(h) + ' in' : h + ' cm';
      }
      render();
    }

    /* ---------- texts: size, price, quality, steps ---------- */

    function update() {
      var size = state.size;
      if (label) label.textContent = dims(state.w, state.h, state.unit);
      $$('[data-cz-chosen-size], [data-cz-fact-size]').forEach(function (el) {
        el.textContent = dims(state.w, state.h, state.unit);
      });
      var price = size ? size.dataset.price || '' : '';
      $$('[data-cz-price]').forEach(function (el) {
        el.textContent = price;
      });

      var level = state.image ? qualityLevel() : null;
      $$('[data-cz-quality]').forEach(function (el) {
        el.hidden = !level;
        if (!level) return;
        el.dataset.level = level;
        var text = el.querySelector('[data-cz-quality-text]');
        if (text) text.textContent = root.dataset['label' + level.charAt(0).toUpperCase() + level.slice(1)] || level;
      });
      var help = $('[data-cz-quality-help]');
      if (help) help.textContent = level ? root.dataset['help' + level.charAt(0).toUpperCase() + level.slice(1)] || '' : '';

      var has = !!state.image;
      $$('[data-cz-step]').forEach(function (step) {
        var n = step.dataset.czStep;
        var done = (n === '1' && has) || (n === '2' && has && !!size) || (n === '3' && has);
        step.classList.toggle('is-done', done);
        step.classList.toggle('is-locked', !has && (n === '3' || n === '4'));
      });
      mat.classList.toggle('has-image', has);
      mat.tabIndex = has ? 0 : -1;

      if (zoomRange) {
        zoomRange.value = state.zoom;
        zoomRange.style.setProperty('--fill', ((state.zoom - 1) / (MAX_ZOOM - 1)) * 100 + '%');
      }
      var available = size && (size.dataset.available !== 'false' || demo);
      if (addButton) addButton.disabled = !(has && confirmBox && confirmBox.checked && available && (size.dataset.variant || demo));
      render();
    }

    // Any change after "I've checked my design" asks to check again.
    function changed() {
      if (confirmBox && confirmBox.checked) confirmBox.checked = false;
      if (status) {
        status.textContent = '';
        status.className = 'padlore-cz__status';
      }
      update();
    }

    /* ---------- upload ---------- */

    function showError(message) {
      if (errorBox) errorBox.textContent = message || '';
    }

    function loadFile(file) {
      if (!file) return;
      showError('');
      var okType = /^image\/(jpeg|png)$/.test(file.type) || /\.(jpe?g|png)$/i.test(file.name || '');
      if (!okType) {
        showError(root.dataset.errorType);
        return;
      }
      if (file.size > maxBytes) {
        showError(root.dataset.errorSize);
        return;
      }
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.decoding = 'async';
      img.onload = function () {
        if (state.objectUrl) URL.revokeObjectURL(state.objectUrl);
        state.objectUrl = url;
        state.file = file;
        state.image = img;
        state.iw = img.naturalWidth;
        state.ih = img.naturalHeight;
        var s = Math.min(1, WORK_MAX / Math.max(state.iw, state.ih));
        var work = document.createElement('canvas');
        work.width = Math.round(state.iw * s);
        work.height = Math.round(state.ih * s);
        var wc = work.getContext('2d');
        wc.imageSmoothingQuality = 'high';
        wc.drawImage(img, 0, 0, work.width, work.height);
        state.work = work;
        state.rot = 0;
        state.zoom = 1;
        state.px = 0.5;
        state.py = 0.5;

        if (drop) drop.hidden = true;
        if (fileBox) {
          fileBox.hidden = false;
          var thumb = fileBox.querySelector('[data-cz-file-thumb]');
          if (thumb) thumb.style.backgroundImage = "url('" + url + "')";
          var name = fileBox.querySelector('[data-cz-file-name]');
          if (name) name.textContent = file.name || 'Image';
          var meta = fileBox.querySelector('[data-cz-file-meta]');
          if (meta) meta.textContent = state.iw + ' × ' + state.ih + ' px · ' + (file.size / 1048576).toFixed(1) + ' MB';
        }
        if (hint) {
          hint.classList.add('is-on');
          setTimeout(function () {
            hint.classList.remove('is-on');
          }, 3200);
        }
        changed();
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        showError(root.dataset.errorRead);
      };
      img.src = url;
    }

    if (input) {
      input.addEventListener('change', function () {
        loadFile(input.files && input.files[0]);
        input.value = '';
      });
    }
    $$('[data-cz-pick]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (input) input.click();
      });
    });

    // Drag and drop: on the drop zone and on the whole preview.
    var dragDepth = 0;
    function isFileDrag(e) {
      return e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], 'Files') !== -1;
    }
    [root].forEach(function (zone) {
      zone.addEventListener('dragenter', function (e) {
        if (!isFileDrag(e)) return;
        e.preventDefault();
        dragDepth++;
        root.classList.add('is-dropping');
        scene.classList.add('is-dropping');
      });
      zone.addEventListener('dragover', function (e) {
        if (!isFileDrag(e)) return;
        e.preventDefault();
        e.dataTransfer.dropEffect = 'copy';
      });
      zone.addEventListener('dragleave', function () {
        dragDepth = Math.max(0, dragDepth - 1);
        if (!dragDepth) {
          root.classList.remove('is-dropping');
          scene.classList.remove('is-dropping');
        }
      });
      zone.addEventListener('drop', function (e) {
        if (!isFileDrag(e)) return;
        e.preventDefault();
        dragDepth = 0;
        root.classList.remove('is-dropping');
        scene.classList.remove('is-dropping');
        loadFile(e.dataTransfer.files && e.dataTransfer.files[0]);
      });
    });

    /* ---------- size, unit, mode ---------- */

    function setSize(button, quiet) {
      state.size = button;
      state.w = parseFloat(button.dataset.w);
      state.h = parseFloat(button.dataset.h);
      sizes.forEach(function (b) {
        b.setAttribute('aria-pressed', b === button ? 'true' : 'false');
      });
      place();
      if (quiet) update();
      else changed();
    }

    sizes.forEach(function (b) {
      b.addEventListener('click', function () {
        setSize(b);
      });
    });

    function applyUnit(unit) {
      state.unit = unit;
      root.dataset.sgUnit = unit;
      unitButtons.forEach(function (b) {
        b.setAttribute('aria-pressed', b.dataset.sgUnitBtn === unit ? 'true' : 'false');
      });
      place();
      update();
    }

    unitButtons.forEach(function (b) {
      b.addEventListener('click', function () {
        var next = b.dataset.sgUnitBtn;
        try {
          window.localStorage.setItem(UNIT_KEY, next);
        } catch (e) {}
        document.dispatchEvent(new CustomEvent('padlore:unit', { detail: next }));
      });
    });
    document.addEventListener('padlore:unit', function (event) {
      applyUnit(event.detail);
    });

    modeButtons.forEach(function (b) {
      b.addEventListener('click', function () {
        state.mode = b.dataset.czMode;
        scene.classList.toggle('is-design', state.mode === 'design');
        modeButtons.forEach(function (m) {
          m.setAttribute('aria-pressed', m === b ? 'true' : 'false');
        });
        place();
      });
    });

    /* ---------- make it fit ---------- */

    function setZoom(z) {
      state.zoom = clamp(z, 1, MAX_ZOOM);
      changed();
    }

    function nudge(dx, dy) {
      // dx, dy: share of the crop window
      var c = crop();
      state.px += (dx * c.w) / c.rw;
      state.py += (dy * c.h) / c.rh;
      changed();
    }

    if (zoomRange) {
      zoomRange.max = MAX_ZOOM;
      zoomRange.addEventListener('input', function () {
        setZoom(parseFloat(zoomRange.value));
      });
    }
    $$('[data-cz-zoom-step]').forEach(function (b) {
      b.addEventListener('click', function () {
        setZoom(state.zoom * (b.dataset.czZoomStep === '1' ? 1.2 : 1 / 1.2));
      });
    });
    $$('[data-cz-nudge]').forEach(function (b) {
      b.addEventListener('click', function () {
        var d = b.dataset.czNudge;
        nudge(d === 'left' ? -0.06 : d === 'right' ? 0.06 : 0, d === 'up' ? -0.06 : d === 'down' ? 0.06 : 0);
      });
    });
    var rotate = $('[data-cz-rotate]');
    if (rotate) {
      rotate.addEventListener('click', function () {
        state.rot = (state.rot + 90) % 360;
        state.px = 0.5;
        state.py = 0.5;
        changed();
      });
    }
    var center = $('[data-cz-center]');
    if (center) {
      center.addEventListener('click', function () {
        state.px = 0.5;
        state.py = 0.5;
        changed();
      });
    }
    var reset = $('[data-cz-reset]');
    if (reset) {
      reset.addEventListener('click', function () {
        state.rot = 0;
        state.zoom = 1;
        state.px = 0.5;
        state.py = 0.5;
        changed();
      });
    }

    // Drag to move, pinch to zoom (mouse, pen, finger).
    var pointers = {};
    var gesture = null;
    function pointerList() {
      return Object.keys(pointers).map(function (k) {
        return pointers[k];
      });
    }
    function startGesture() {
      var list = pointerList();
      var c = crop();
      gesture = { zoom: state.zoom, px: state.px, py: state.py, c: c, rect: mat.getBoundingClientRect() };
      if (list.length >= 2) {
        gesture.dist = Math.hypot(list[0].x - list[1].x, list[0].y - list[1].y) || 1;
        gesture.mx = (list[0].x + list[1].x) / 2;
        gesture.my = (list[0].y + list[1].y) / 2;
      } else if (list.length === 1) {
        gesture.mx = list[0].x;
        gesture.my = list[0].y;
      }
    }
    mat.addEventListener('pointerdown', function (e) {
      if (!state.image || e.button > 0) return;
      e.preventDefault();
      mat.setPointerCapture(e.pointerId);
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      mat.classList.add('is-dragging');
      startGesture();
    });
    mat.addEventListener('pointermove', function (e) {
      if (!pointers[e.pointerId] || !gesture) return;
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      var list = pointerList();
      var g = gesture;
      var mx, my;
      if (list.length >= 2) {
        var dist = Math.hypot(list[0].x - list[1].x, list[0].y - list[1].y) || 1;
        state.zoom = clamp((g.zoom * dist) / g.dist, 1, MAX_ZOOM);
        mx = (list[0].x + list[1].x) / 2;
        my = (list[0].y + list[1].y) / 2;
      } else {
        mx = list[0].x;
        my = list[0].y;
      }
      var perPx = g.c.w / g.rect.width; // image pixels per screen pixel
      state.px = g.px - ((mx - g.mx) * perPx) / g.c.rw;
      state.py = g.py - ((my - g.my) * perPx) / g.c.rh;
      changed();
    });
    function endPointer(e) {
      if (!pointers[e.pointerId]) return;
      delete pointers[e.pointerId];
      if (!Object.keys(pointers).length) {
        gesture = null;
        mat.classList.remove('is-dragging');
      } else {
        startGesture();
      }
    }
    mat.addEventListener('pointerup', endPointer);
    mat.addEventListener('pointercancel', endPointer);

    mat.addEventListener('keydown', function (e) {
      if (!state.image) return;
      var map = { ArrowLeft: [-0.03, 0], ArrowRight: [0.03, 0], ArrowUp: [0, -0.03], ArrowDown: [0, 0.03] };
      if (map[e.key]) {
        e.preventDefault();
        nudge(map[e.key][0], map[e.key][1]);
      } else if (e.key === '+' || e.key === '=') {
        setZoom(state.zoom * 1.1);
      } else if (e.key === '-') {
        setZoom(state.zoom / 1.1);
      }
    });

    /* ---------- files for the order ---------- */

    function toBlob(cv, type, quality) {
      return new Promise(function (resolve, reject) {
        cv.toBlob(
          function (b) {
            if (b) resolve(b);
            else reject(new Error('export'));
          },
          type,
          quality
        );
      });
    }

    // Print file: the crop of the ORIGINAL image, at its own resolution (never enlarged).
    function printFile() {
      var c = crop();
      var w = c.w;
      var h = c.h;
      if (w * h > PRINT_MAX_AREA) {
        var s = Math.sqrt(PRINT_MAX_AREA / (w * h));
        w *= s;
        h *= s;
      }
      var cv = document.createElement('canvas');
      cv.width = Math.round(w);
      cv.height = Math.round(h);
      var cc = cv.getContext('2d');
      cc.fillStyle = '#ffffff';
      cc.fillRect(0, 0, cv.width, cv.height);
      drawCrop(cc, state.image, cv.width, cv.height);
      return toBlob(cv, 'image/jpeg', 0.95).then(function (blob) {
        return { blob: blob, width: cv.width, height: cv.height };
      });
    }

    function previewFile() {
      var ratio = state.w / state.h;
      var cv = document.createElement('canvas');
      cv.width = 800;
      cv.height = Math.round(800 / ratio);
      drawCrop(cv.getContext('2d'), state.work, cv.width, cv.height);
      return toBlob(cv, 'image/jpeg', 0.85);
    }

    function setStatus(text, kind) {
      if (!status) return;
      status.innerHTML = text;
      status.className = 'padlore-cz__status' + (kind ? ' is-' + kind : '');
    }

    function busy(on, text) {
      addButton.classList.toggle('is-busy', on);
      addButton.disabled = on;
      var t = addButton.querySelector('[data-cz-add-text]');
      if (t) {
        if (!t.dataset.idle) t.dataset.idle = t.textContent;
        t.textContent = on ? text : t.dataset.idle;
      }
    }

    if (confirmBox) confirmBox.addEventListener('change', update);

    if (addButton) {
      addButton.addEventListener('click', function () {
        if (addButton.disabled || !state.image) return;
        var size = state.size;
        var c = crop();
        busy(true, root.dataset.textPreparing);
        setStatus('');
        var print;
        printFile()
          .then(function (p) {
            print = p;
            return previewFile();
          })
          .then(function (preview) {
            busy(true, root.dataset.textUploading);
            var settings = {
              size_cm: state.w + 'x' + state.h,
              rotation: state.rot,
              zoom: Math.round(state.zoom * 100) / 100,
              crop_px: [Math.round(c.x), Math.round(c.y), Math.round(c.w), Math.round(c.h)],
              original_px: [state.iw, state.ih],
              print_px: [print.width, print.height],
              ppi: Math.round(ppi()),
              quality: qualityLevel()
            };
            if (demo) {
              return new Promise(function (resolve) {
                setTimeout(resolve, 1600);
              });
            }
            var data = new FormData();
            data.append('id', size.dataset.variant);
            data.append('quantity', '1');
            data.append('properties[_Print file]', print.blob, 'padlore-print-' + state.w + 'x' + state.h + '.jpg');
            data.append('properties[_Original]', state.file, state.file.name || 'original');
            data.append('properties[_Preview]', preview, 'padlore-preview.jpg');
            data.append('properties[_Settings]', JSON.stringify(settings));
            var url = ((window.routes && window.routes.cart_add_url) || '/cart/add') + '.js';
            return fetch(url, { method: 'POST', body: data, headers: { Accept: 'application/json' } }).then(function (r) {
              if (!r.ok) throw new Error('upload');
              return r.json();
            });
          })
          .then(function () {
            busy(false);
            if (confirmBox) confirmBox.checked = false;
            update();
            setStatus(root.dataset.textAdded, 'ok');
            document.dispatchEvent(new CustomEvent('padlore:cart-updated'));
          })
          .catch(function () {
            busy(false);
            update();
            setStatus(root.dataset.textFailed, 'error');
          });
      });
    }

    /* ---------- start ---------- */

    var unit = storedUnit();
    if (!unit) {
      unit = root.dataset.sgUnit === 'in' ? 'in' : 'cm';
      if (unit === 'cm' && root.hasAttribute('data-sg-unit-auto') && looksUS()) unit = 'in';
    }
    var start = root.querySelector('[data-cz-size][aria-pressed="true"]') || sizes[0];
    if (start) setSize(start, true);
    applyUnit(unit);
  }

  function startAll() {
    document.querySelectorAll('[data-padlore-cz]').forEach(init);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startAll);
  } else {
    startAll();
  }
  document.addEventListener('shopify:section:load', startAll);
})();
