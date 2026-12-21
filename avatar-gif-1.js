/* avatar-gif-1.js — زرار صورة البروفايل بيسأل: صورة من الاستوديو ولا صورة GIF.
   بيستخدم نفس input بتاع التطبيق (#ph) عشان كل منطق الرفع والقص يفضل زي ما هو،
   وبس بيغيّر accept قبل ما يفتح المعرض. */
(function () {
  'use strict';
  if (window.__zlAvGif) return;
  window.__zlAvGif = 1;

  var css = document.createElement('style');
  css.textContent = ''
    + '.zlag{position:fixed;inset:0;z-index:10000;background:rgba(8,6,26,.72);display:flex;align-items:flex-end;justify-content:center}'
    + '.zlag .box{width:100%;max-width:480px;background:linear-gradient(180deg,#1a1436,#120e26);border-radius:20px 20px 0 0;'
    + 'border:1px solid rgba(124,92,255,.35);border-bottom:0;padding:16px 14px calc(16px + env(safe-area-inset-bottom));'
    + 'font-family:Cairo,system-ui,Tahoma,sans-serif;color:#eae7ff}'
    + '.zlag h4{margin:0 0 12px;font-size:15px;font-weight:800;text-align:center}'
    + '.zlag button{width:100%;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.05);color:#fff;'
    + 'font:inherit;font-size:14px;font-weight:700;padding:14px;border-radius:14px;margin-bottom:8px;display:flex;'
    + 'align-items:center;gap:10px;justify-content:center}'
    + '.zlag button.gif{background:linear-gradient(135deg,rgba(124,92,255,.5),rgba(236,72,153,.45));border-color:rgba(124,92,255,.6)}'
    + '.zlag button.cancel{background:none;border:0;color:#9aa3bd;font-weight:600}';
  (document.head || document.documentElement).appendChild(css);

  function sheet(ph) {
    var old = document.querySelector('.zlag');
    if (old) old.remove();
    var d = document.createElement('div');
    d.className = 'zlag';
    d.innerHTML = '<div class="box"><h4>اختر صورة البروفايل</h4>'
      + '<button data-k="photo">🖼️ صورة من الاستوديو</button>'
      + '<button data-k="gif" class="gif">🎞️ صورة GIF متحركة</button>'
      + '<button data-k="cancel" class="cancel">إلغاء</button></div>';
    document.body.appendChild(d);
    d.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) { if (e.target === d) d.remove(); return; }
      var k = b.getAttribute('data-k');
      d.remove();
      if (k === 'cancel') return;
      try {
        ph.setAttribute('accept', k === 'gif' ? 'image/gif' : 'image/*');
        ph.click();
      } catch (err) {}
    });
  }

  /* زرار الكاميرا بس: label[for=ph] (.camb). متلمسش أي حاوية أكبر —
     #ph نفسه ابن مباشر لـ#app، فممنوع نمسك على الأب وإلا الشيت يفتح مع أي ضغطة في الصفحة. */
  function wire() {
    var btns = document.querySelectorAll('label[for="ph"], .camb');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.__zlWired) continue;
      b.__zlWired = 1;
      b.addEventListener('click', function (e) {
        var ph = document.getElementById('ph');
        if (!ph) return;
        e.preventDefault();
        e.stopPropagation();
        sheet(ph);
      }, true);
    }
  }

  function boot() {
    wire();
    new MutationObserver(wire).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
