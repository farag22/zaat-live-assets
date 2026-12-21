/* ============================================================
   Zaat Live — typography pass loader (v2 "Calm")
   Loads zl-typo.css and switches it on with html.zty.
   Purely additive: it never edits the app's own CSS/JS,
   and removing the <script> line turns everything off.
   ============================================================ */
(function () {
  if (window.__ztyLoaded) return;
  window.__ztyLoaded = true;

  var CSS_URL = 'https://farag22.github.io/zaat-live-assets/zl-typo.css?v=1';   // على GitHub Pages: صفر باندويث من Render

  function ensure() {
    var link = document.getElementById('zty-css');
    if (!link) {
      link = document.createElement('link');
      link.id = 'zty-css';
      link.rel = 'stylesheet';
      link.href = CSS_URL;
      document.head.appendChild(link);
    }
    document.documentElement.classList.add('zty');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', ensure);
  } else {
    ensure();
  }

  /* if the app ever clears classes on <html>, put ours back */
  new MutationObserver(function () {
    if (!document.documentElement.classList.contains('zty')) {
      document.documentElement.classList.add('zty');
    }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
})();
