/*
  PADLORE — FAQ
  - Smooth height animation when a question opens or closes.
  - Opening a question closes the one that was open.
  - Reduced motion: instant open/close. Without JS: native <details> still works.
*/
(function () {
  var OPEN_MS = 360;
  var CLOSE_MS = 260;
  var EASE = 'cubic-bezier(0.23, 1, 0.32, 1)';

  function reducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function animateHeight(box, from, to, duration) {
    if (!box.animate) return null;
    return box.animate(
      [
        { height: from + 'px', opacity: from === 0 ? 0 : 1 },
        { height: to + 'px', opacity: to === 0 ? 0 : 1 }
      ],
      { duration: duration, easing: EASE }
    );
  }

  function close(item) {
    if (!item.open || item.dataset.faqBusy) return;
    var box = item.querySelector('[data-faq-answer]');
    item.classList.remove('is-open');
    if (!box || reducedMotion()) {
      item.open = false;
      return;
    }
    item.dataset.faqBusy = 'true';
    var anim = animateHeight(box, box.offsetHeight, 0, CLOSE_MS);
    if (!anim) {
      item.open = false;
      delete item.dataset.faqBusy;
      return;
    }
    anim.onfinish = function () {
      item.open = false;
      delete item.dataset.faqBusy;
    };
  }

  function open(item) {
    if (item.open || item.dataset.faqBusy) return;
    var box = item.querySelector('[data-faq-answer]');
    item.open = true;
    item.classList.add('is-open');
    if (!box || reducedMotion()) return;
    item.dataset.faqBusy = 'true';
    var anim = animateHeight(box, 0, box.offsetHeight, OPEN_MS);
    if (!anim) {
      delete item.dataset.faqBusy;
      return;
    }
    anim.onfinish = function () {
      delete item.dataset.faqBusy;
    };
  }

  function init(section) {
    if (section.dataset.faqReady) return;
    section.dataset.faqReady = 'true';
    var items = Array.prototype.slice.call(section.querySelectorAll('details'));

    items.forEach(function (item) {
      if (item.open) item.classList.add('is-open');
      var summary = item.querySelector('summary');
      if (!summary) return;
      summary.addEventListener('click', function (event) {
        event.preventDefault();
        if (item.open) {
          close(item);
        } else {
          items.forEach(function (other) {
            if (other !== item) close(other);
          });
          open(item);
        }
      });
    });
  }

  function start() {
    document.querySelectorAll('[data-padlore-faq]').forEach(init);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  document.addEventListener('shopify:section:load', start);
})();
