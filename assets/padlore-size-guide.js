/*
  PADLORE — Size guide preview
  Places the mat (to scale), the keyboard and the mouse on the desk image, and
  switches design and size when the buttons are pressed.
  Real sizes (cm): full-size keyboard 44 × 13.1, mouse 6.4 × 12.
  Mouse pads (narrower than 50 cm) sit under the mouse, like on a real desk.
*/
(function () {
  var KEYBOARD = [44, 13.1];
  var MOUSE = [6.4, 12];
  var CENTER_Y = 0.58; // vertical position of the mat on the desk (share of depth)
  var UNIT_KEY = 'padlore-unit';
  // US time zones: with an en-US browser, a good hint that the visitor counts in inches.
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

  // 80 → "31.5", 160 → "63"
  function inches(cm) {
    return String(Math.round((cm / 2.54) * 10) / 10);
  }

  function dims(w, h, unit) {
    return unit === 'in' ? inches(w) + ' × ' + inches(h) + ' in' : w + ' × ' + h + ' cm';
  }

  function init(section) {
    if (section.dataset.sgReady) return;
    section.dataset.sgReady = 'true';

    var deskW = parseFloat(section.dataset.deskWidth) || 160;
    var deskH = parseFloat(section.dataset.deskDepth) || deskW / 2;
    var desks = section.querySelectorAll('[data-sg-desk]');
    var ref = section.querySelector('[data-sg-ref]');
    var current = null;
    var mat = section.querySelector('[data-sg-mat]');
    var keyboard = section.querySelector('[data-sg-keyboard]');
    var mouse = section.querySelector('[data-sg-mouse]');
    var label = section.querySelector('[data-sg-label]');
    var sizes = section.querySelectorAll('[data-sg-size]');
    var designs = section.querySelectorAll('[data-sg-design]');
    var arts = section.querySelectorAll('[data-sg-art]');
    var unitButtons = section.querySelectorAll('[data-sg-unit-btn]');
    var refLabel = ref ? ref.dataset.sgRefLabel || 'Desk' : 'Desk';
    var unit = storedUnit();
    if (!unit) {
      unit = section.dataset.sgUnit === 'in' ? 'in' : 'cm';
      if (unit === 'cm' && section.hasAttribute('data-sg-unit-auto') && looksUS()) unit = 'in';
    }

    function writeLabels() {
      if (current && label) {
        label.textContent = dims(parseFloat(current.dataset.w), parseFloat(current.dataset.h), unit);
      }
      if (ref) ref.textContent = refLabel + ' ' + dims(deskW, deskH, unit) + ' · to scale';
    }

    function applyUnit(next) {
      unit = next;
      section.dataset.sgUnit = unit;
      unitButtons.forEach(function (b) {
        b.setAttribute('aria-pressed', b.dataset.sgUnitBtn === unit ? 'true' : 'false');
      });
      writeLabels();
    }

    function place(el, cx, cy, w, h) {
      if (!el) return;
      el.style.left = (cx / deskW) * 100 + '%';
      el.style.top = (cy / deskH) * 100 + '%';
      el.style.width = (w / deskW) * 100 + '%';
      el.style.height = (h / deskH) * 100 + '%';
    }

    // Each design may come in several shapes: show the one closest to the size.
    var variantSets = [];
    arts.forEach(function (art) {
      var list = (art.dataset.sgVariants || '')
        .split(',')
        .map(function (entry) {
          var parts = entry.split('|');
          return { url: parts[0], ratio: parseFloat(parts[1]) };
        })
        .filter(function (v) {
          return v.url && v.ratio > 0;
        });
      variantSets.push({ art: art, list: list, current: null });
    });

    function pickVariants(ratio) {
      variantSets.forEach(function (set) {
        if (!set.list.length) return;
        var best = set.list[0];
        set.list.forEach(function (v) {
          if (Math.abs(Math.log(v.ratio / ratio)) < Math.abs(Math.log(best.ratio / ratio))) best = v;
        });
        if (best.url !== set.current) {
          set.current = best.url;
          set.art.style.backgroundImage = "url('" + best.url + "')";
        }
      });
    }

    function setSize(button) {
      var w = parseFloat(button.dataset.w);
      var h = parseFloat(button.dataset.h);
      var cy = CENTER_Y * deskH;
      var keyboardX = deskW / 2 - 8;
      var mouseX = deskW / 2 + 36;
      var matX = w < 50 ? mouseX : deskW / 2;

      pickVariants(w / h);
      place(mat, matX, cy, w, h);
      place(keyboard, keyboardX, cy, KEYBOARD[0], KEYBOARD[1]);
      place(mouse, mouseX, cy, MOUSE[0], MOUSE[1]);
      current = button;
      writeLabels();

      // chips and table rows for the same size stay in sync
      sizes.forEach(function (b) {
        var same = b.dataset.w === button.dataset.w && b.dataset.h === button.dataset.h;
        b.setAttribute('aria-pressed', same ? 'true' : 'false');
      });
    }

    function setDesign(button) {
      var index = button.dataset.sgDesign;
      arts.forEach(function (art) {
        art.classList.toggle('is-on', art.dataset.sgArt === index);
      });
      designs.forEach(function (b) {
        b.setAttribute('aria-pressed', b === button ? 'true' : 'false');
      });
    }

    sizes.forEach(function (b) {
      b.addEventListener('click', function () {
        setSize(b);
        // from the table: bring the desk back into view
        if (b.classList.contains('padlore-sg__row')) {
          var scene = section.querySelector('.padlore-sg__scene');
          if (scene && scene.getBoundingClientRect().top < 0) {
            scene.scrollIntoView({
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
              block: 'center'
            });
          }
        }
      });
    });

    // Families: show only the designs of the chosen family, select its first one.
    var familyTabs = section.querySelectorAll('[data-sg-family-tab]');
    familyTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var family = tab.dataset.sgFamilyTab;
        var first = null;
        familyTabs.forEach(function (t) {
          t.setAttribute('aria-pressed', t === tab ? 'true' : 'false');
        });
        designs.forEach(function (d) {
          var inFamily = d.dataset.sgFamily === family;
          d.hidden = !inFamily;
          if (inFamily && !first) first = d;
        });
        if (first) setDesign(first);
      });
    });

    desks.forEach(function (b) {
      b.addEventListener('click', function () {
        deskW = parseFloat(b.dataset.sgDesk);
        deskH = deskW / 2;
        desks.forEach(function (d) {
          d.setAttribute('aria-pressed', d === b ? 'true' : 'false');
        });
        if (current) setSize(current);
        writeLabels();
      });
    });
    designs.forEach(function (b) {
      b.addEventListener('click', function () {
        setDesign(b);
      });
    });

    // cm | in: every size guide on the page follows, and the choice is remembered.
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

    var start = section.querySelector('[data-sg-size][aria-pressed="true"]') || sizes[0];
    if (start) setSize(start);
    applyUnit(unit);
  }

  function startAll() {
    document.querySelectorAll('[data-padlore-sg]').forEach(init);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startAll);
  } else {
    startAll();
  }

  document.addEventListener('shopify:section:load', startAll);
})();
