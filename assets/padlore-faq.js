/*
  PADLORE — FAQ
  Opening a question closes the other ones in the same section.
  The accordion still works without this script (native <details>).
*/
(function () {
  function init(section) {
    if (section.dataset.faqReady) return;
    section.dataset.faqReady = 'true';
    var items = section.querySelectorAll('details');
    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (!item.open) return;
        items.forEach(function (other) {
          if (other !== item) other.open = false;
        });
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
