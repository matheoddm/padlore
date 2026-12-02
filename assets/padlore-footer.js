/*
  PADLORE — Footer
  - Back to top: smooth scroll (instant with reduced motion), then focus
    moves to the top of the page for keyboard users.
  - "Cookie preferences": shown only when Shopify's cookie banner is active
    (window.privacyBanner, Settings → Customer privacy); opens its panel.
*/
(function () {
  function reducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function backToTop() {
    window.scrollTo({ top: 0, behavior: reducedMotion() ? 'auto' : 'smooth' });
    var target = document.getElementById('MainContent') || document.body;
    if (target && target.focus) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    }
  }

  function hasCookieBanner() {
    return !!(window.privacyBanner && typeof window.privacyBanner.showPreferences === 'function');
  }

  function setupCookieLink(item) {
    if (item.dataset.ready) return;
    item.dataset.ready = 'true';
    var button = item.querySelector('button');
    if (button) {
      button.addEventListener('click', function () {
        if (hasCookieBanner()) window.privacyBanner.showPreferences();
      });
    }
    // Shopify loads its banner script asynchronously: check a few times.
    var tries = 0;
    (function check() {
      if (hasCookieBanner()) {
        item.hidden = false;
        return;
      }
      if (++tries < 10) setTimeout(check, 600);
    })();
  }

  function start() {
    document.querySelectorAll('[data-padlore-top]').forEach(function (button) {
      if (button.dataset.ready) return;
      button.dataset.ready = 'true';
      button.addEventListener('click', backToTop);
    });
    document.querySelectorAll('[data-padlore-cookie]').forEach(setupCookieLink);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }

  document.addEventListener('shopify:section:load', start);
})();
