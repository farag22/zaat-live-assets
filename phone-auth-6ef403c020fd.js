// v641: phone-first registration in the app UI (no password).
// Kept in its own file so app.js stays untouched; it wraps authView and adds the entry button.
(function () {
  var CH = null;

  function el(id) { return document.getElementById(id); }

  async function cfg() {
    if (CH) return CH;
    CH = await api('phone/config');
    return CH;
  }

  function stopPoll() { if (window.__zlphT) { clearInterval(window.__zlphT); window.__zlphT = null; } }

  async function screen() {
    try {
      var c = await cfg();
      if (!c || !c.ready) { if (window.toast) toast('التحقق برقم الموبايل مش مفعّل حاليًا'); return; }
    } catch (e) { return; }
    stopPoll();
    app.innerHTML = '<div class="logo">Zaat Live</div><div class="card" style="display:block">' +
      '<b style="display:block;margin-bottom:10px">الدخول برقم الموبايل</b>' +
      '<input id="php" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx">' +
      '<input id="phn" placeholder="اسمك (اختياري)">' +
      '<div class="err" id="phe"></div>' +
      '<button class="btn" id="phgo">تحقق واستمر</button>' +
      '<button class="btn g" id="phbk">رجوع</button>' +
      '<div class="muted" id="phhint" style="margin-top:10px;font-size:13px;line-height:1.7"></div></div>';
    var saved = '';
    try { saved = localStorage.zlPhone || ''; } catch (e) {}
    if (saved) el('php').value = saved;
    el('phbk').onclick = function () { stopPoll(); authView('login'); };
    el('phgo').onclick = function () { start(); };
  }

  async function start() {
    var phone = String(el('php').value || '').trim();
    var name = String(el('phn').value || '').trim();
    var err = el('phe');
    err.textContent = '';
    if (!/^0?1[0125]\d{8}$/.test(phone.replace(/\D/g, ''))) { err.textContent = 'اكتب رقم موبايل مصري صحيح (01xxxxxxxxx)'; return; }
    el('phgo').disabled = true;
    try {
      var c = await cfg();
      var channel = c.channel || 'manual';
      var r = await api('phone/start', { phone: phone, name: name, channel: channel });
      try { localStorage.zlPhone = phone; } catch (e) {}
      sent(r, name);
    } catch (e) {
      err.textContent = e.message || 'تعذر بدء التحقق';
    } finally { const b = el('phgo'); if (b) b.disabled = false; }
  }

  function sent(r, name) {
    var wa = r.wa_link, tg = r.tg_link, code = r.code || '';
    app.innerHTML = '<div class="logo">Zaat Live</div><div class="card" style="display:block">' +
      '<b style="display:block;margin-bottom:8px">آخر خطوة</b>' +
      (wa ? '<div class="muted" style="margin-bottom:10px;line-height:1.8">اضغط الزر تحت: هيفتح واتساب برسالة جاهزة فيها الكود — دوس إرسال وارجع هنا.</div>' +
        '<div style="font-size:30px;letter-spacing:6px;font-weight:800;text-align:center;margin:12px 0">' + code + '</div>' +
        '<a class="btn" id="phwa" style="display:block;text-align:center;text-decoration:none" href="' + wa + '">افتح واتساب وابعت الكود</a>'
        : '') +
      (tg ? '<a class="btn" id="phtg" style="display:block;text-align:center;text-decoration:none;margin-top:8px" href="' + tg + '">التحقق على تيليجرام</a>' : '') +
      '<div class="muted" id="phst" style="margin-top:12px;font-size:13px">في انتظار التأكيد…</div>' +
      '<button class="btn g" id="phbk2" style="margin-top:10px">رجوع</button></div>';
    el('phbk2').onclick = function () { stopPoll(); screen(); };
    if (wa) { try { el('phwa').click(); } catch (e) {} }
    poll(r.ticket, name);
  }

  function poll(ticket, name) {
    stopPoll();
    var tries = 0;
    window.__zlphT = setInterval(async function () {
      tries++;
      if (tries > 120) { stopPoll(); var st = el('phst'); if (st) st.textContent = 'انتهت المدة — اضغط رجوع وابدأ من جديد'; return; }
      try {
        var s = await api('phone/status?t=' + encodeURIComponent(ticket));
        if (s.status === 'verified') {
          stopPoll();
          var st2 = el('phst'); if (st2) st2.textContent = 'تم التأكيد ✅ جاري تجهيز الحساب…';
          var f = await api('phone/finish', { vtoken: s.vtoken, name: name });
          me = await api('me');
          if (window.zlTermsOk && !me.terms_ok) { try { await window.zlTermsOk(); me = await api('me'); } catch (e) {} }
          if (!me.gender) { profile(true); } else { home(); }
          setTimeout(function () { if (window.apkVerCheck) apkVerCheck(); }, 3000);
        } else if (s.status === 'expired') {
          stopPoll(); var st3 = el('phst'); if (st3) st3.textContent = 'انتهت صلاحية الكود — ارجع وابدأ من جديد';
        }
      } catch (e) {}
    }, 2500);
  }

  window.zlPhone = screen;
  // the login screen keeps a phone tile of its own: it is only shown once a real channel can
  // verify, otherwise a tap would leave the user waiting for an admin.
  window.zlPhoneGate = async function (el) {
    if (!el) return;
    try {
      var c = await cfg();
      if (!c || !c.ready) { el.style.display = 'none'; return; }
      el.style.display = '';
      el.style.opacity = '1';
      el.onclick = function () { screen(); };
    } catch (e) { el.style.display = 'none'; }
  };
  // the login screen comes from the design layer (room-badges-ui) before this file loads, and
  // again on every return to it, so gate the phone tile whenever it appears.
  function gateNow() { var e = document.getElementById('zlp'); if (e) window.zlPhoneGate(e); }
  if (document.readyState !== 'loading') gateNow(); else document.addEventListener('DOMContentLoaded', gateNow);
  try {
    new MutationObserver(function () { gateNow(); }).observe(document.getElementById('app') || document.body, { childList: true, subtree: false });
  } catch (e) {}
  [600, 1800, 4000].forEach(function (t) { setTimeout(gateNow, t); });

  // The entry button only exists when a real channel (whatsapp or telegram) can verify on its
  // own. With nothing configured it must not appear at all: a user cannot be left waiting for
  // an admin to approve a signup.
  async function addEntry() {
    try {
      var c = await cfg();
      if (!c || !c.ready) return;
      var sw = document.getElementById('sw');
      if (!sw || document.getElementById('zlph')) return;
      var b = document.createElement('button');
      b.className = 'btn g'; b.id = 'zlph'; b.textContent = 'الدخول برقم الموبايل';
      b.onclick = function () { screen(); };
      sw.parentNode.insertBefore(b, sw.nextSibling);
    } catch (e) {}
  }

  if (typeof window.authView === 'function') {
    var orig = window.authView;
    window.authView = function (mode) { orig(mode); addEntry(); };
  }
})();
