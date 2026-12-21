/* wallet-1.js — شاشة المحفظة بعد XPoint.
   - بيشيل بلوك «اشحن عبر محفظتك» وبلوك «بيع كوينز لوكيل وكالتك» (XPoint بقى بديلهم).
   - بيضيف بلوك «صندوق الهدايا»: نص قيمة أي هدية وصلت لمستخدم مش في وكالة.
   الملف بيتحمّل من السيرفر نفسه، مش من الـCDN. */
(function () {
  'use strict';
  if (window.__zlWalletXp) return;
  window.__zlWalletXp = 1;

  var css = document.createElement('style');
  css.textContent = '.rbanner{display:none!important}#cww{display:none!important}';
  (document.head || document.documentElement).appendChild(css);

  var API = function (p, d) {
    return fetch('/api/' + p, {
      method: d === undefined ? 'GET' : 'POST',
      headers: { 'content-type': 'application/json' },
      credentials: 'include',
      body: d === undefined ? undefined : JSON.stringify(d)
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) { var e = new Error(j && j.error ? j.error : 'خطأ'); throw e; }
        return j;
      });
    });
  };
  var nf = function (n) { return Number(n || 0).toLocaleString('en'); };
  var say = function (m) { try { if (typeof toast === 'function') return toast(m); } catch (e) {} };

  /* البلوك اللي فيه زرار بيع الكوينز للوكيل */
  function hideSellBlock() {
    var els = document.querySelectorAll('div');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (e.__zlSell) continue;
      if (e.children.length > 4) continue;
      var t = e.textContent || '';
      if (t.indexOf('بيع كوينز لوكيل') > -1 && e.querySelector('input,button')) {
        e.style.display = 'none';
        e.__zlSell = 1;
      }
    }
  }

  function fillBox() {
    var v = document.getElementById('gbxv'), b = document.getElementById('gbxc');
    if (!v) return;
    API('giftbox/home').then(function (r) {
      v.textContent = nf(r.balance);
      if (b) {
        b.disabled = !(r.balance > 0);
        b.style.opacity = r.balance > 0 ? '' : '.5';
      }
    }).catch(function () { v.textContent = '—'; });
  }

  function addBox() {
    if (document.getElementById('gbx')) return;
    var bal = document.querySelector('#app .bal');
    if (!bal || !bal.parentNode) return;
    var d = document.createElement('div');
    d.className = 'card';
    d.id = 'gbx';
    d.style.cssText = 'display:block;margin-top:10px';
    d.innerHTML = '<div style="display:flex;align-items:center;gap:8px">'
      + '<b><svg class="ic" viewBox="0 0 24 24" style="width:20px;height:20px;vertical-align:-4px;margin-inline-end:6px">'
      + '<path d="M4 11h16v9H4z"/><path d="M3 7h18v4H3z"/><path d="M12 7v13"/>'
      + '<path d="M12 7c0-2-2.6-3.6-4-2.2C6.8 6.2 9.4 7 12 7zm0 0c0-2 2.6-3.6 4-2.2C17.2 6.2 14.6 7 12 7z"/></svg>'
      + 'صندوق الهدايا</b><span style="flex:1"></span>'
      + '<b id="gbxv" style="color:#fbbf24">—</b><span class="muted">عملة</span></div>'
      + '<div class="muted" style="margin-top:6px;font-size:11.5px">نص قيمة كل هدية وصلتلك قبل ما تدخل وكالة</div>'
      + '<button class="btn s" id="gbxc" style="width:100%;margin-top:8px">حوّل لرصيدك</button>';
    bal.parentNode.insertBefore(d, bal.nextSibling);
    fillBox();
    d.querySelector('#gbxc').onclick = function () {
      var btn = this;
      btn.disabled = true;
      API('giftbox/claim', {}).then(function (r) {
        say('اتحول ' + nf(r.moved) + ' عملة لرصيدك');
        fillBox();
        try { if (typeof window.syncCoins === 'function') window.syncCoins(); } catch (e) {}
      }).catch(function (e) {
        say(e.message || 'مش قادر أحوّل');
        btn.disabled = false;
      });
    };
  }

  function tick() {
    hideSellBlock();
    addBox();
  }

  function boot() {
    tick();
    new MutationObserver(function () { tick(); }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
