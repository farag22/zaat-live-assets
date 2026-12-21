/* nav-1.js — بيشيل تاب «المحفظة» من الشريط السفلي.
   الشاشة نفسها زي ما هي: بتتفتح من شارة الكوينز (أيقونة العملات) في الهيدر،
   وفيها الرصيد والشحن وطلبات الشحن والسحب.
   الملف بيتحمّل من السيرفر نفسه (مش من الـCDN) عشان مفيش باندل مشترك يتلمس. */
(function () {
  'use strict';
  if (window.__zlNavNoWallet) return;
  window.__zlNavNoWallet = 1;

  var SEL = '#nav button[data-n="wallet"]';

  /* الشريط السفلي: خلفية معتمة (مفيش نص الصفحة بيبان من وراه) والأسماء مرفوعة
     فوق شريط النظام عشان متتقصّش على أي موبايل. */
  var css = document.createElement('style');
  css.id = 'zlNavFix';
  css.textContent = ''
    + '#nav{background:#0e0630!important;'
    + 'padding:8px 6px calc(20px + env(safe-area-inset-bottom,0px))!important}'
    + '#nav button{padding:3px 10px 0!important;gap:4px!important}'
    + '#nav button span{font-size:10px!important;line-height:1.1;display:block}'
    + '#nav button .navic,#nav button svg{width:21px!important;height:21px!important}';
  (document.head || document.documentElement).appendChild(css);

  function strip() {
    var b = document.querySelector(SEL);
    while (b) {
      if (b.parentNode) b.parentNode.removeChild(b);
      b = document.querySelector(SEL);
    }
  }

  function watch(nav) {
    if (!nav || nav.__zlNoWalletWatch) return;
    nav.__zlNoWalletWatch = 1;
    new MutationObserver(strip).observe(nav, { childList: true });
  }

  function boot() {
    strip();
    var nav = document.getElementById('nav');
    if (nav) return watch(nav);
    var mo = new MutationObserver(function () {
      var n = document.getElementById('nav');
      if (n) { watch(n); strip(); mo.disconnect(); }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
