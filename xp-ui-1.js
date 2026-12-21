/* XPoint — the diamonds wallet renamed, plus a transfer screen.
   Loaded as a local add-on so no shared bundle has to be rebuilt. */
(function () {
  var DEMO = /(\?|&)xpdemo=1/.test(location.search);
  var API = function (p, d) {
    if (DEMO) {
      var store = window.__XP = window.__XP || { xp: 18400, auto: false };
      if (p === 'xp/home') return Promise.resolve({ xp: store.xp, auto: store.auto, hasPin: !!store.pin, inAgency: true });
      if (p === 'xp/pin') { store.pin = d.pin; return Promise.resolve({ ok: 1 }); }
      if (p === 'xp/auto') { store.auto = !!(d && d.on); return Promise.resolve({ ok: 1, auto: store.auto }); }
      if (p === 'xp/transfer') { if (d.pin !== store.pin) return Promise.reject(new Error('الرقم السري غلط')); store.xp -= d.amount; return Promise.resolve({ ok: 1, to: 'فرج', amount: d.amount, xp: store.xp }); }
      if (p === 'dia/exchange') { store.xp -= d.diamonds; return Promise.resolve({ ok: 1, diamonds: store.xp, coins: 120 }); }
    }
    return real(p, d);
  };
  var real = function (p, d) {
    return fetch('/api/' + p, {
      method: d === undefined ? 'GET' : 'POST',
      headers: { 'content-type': 'application/json' },
      credentials: 'include',
      body: d === undefined ? undefined : JSON.stringify(d)
    }).then(function (r) {
      return r.json().then(function (j) {
        if (!r.ok) { var e = new Error(j && j.error ? j.error : 'خطأ'); e.status = r.status; throw e; }
        return j;
      });
    });
  };
    var nf = function (n) { return Number(n || 0).toLocaleString('en'); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  var CSS = ''
    + '.xpw{position:fixed;inset:0;z-index:9998;background:rgba(8,10,20,.72);backdrop-filter:blur(6px);display:flex;align-items:flex-end;justify-content:center}'
    + '.xps{width:100%;max-width:520px;background:linear-gradient(180deg,#1a1436,#120e26 70%);border:1px solid rgba(124,92,255,.35);border-bottom:0;border-radius:22px 22px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -18px 50px -20px #000;color:#eae7ff;font-family:Cairo,system-ui,Tahoma,sans-serif;max-height:92vh;overflow:auto}'
    + '.xph{display:flex;align-items:center;gap:10px;margin-bottom:14px}'
    + '.xph h3{margin:0;font-size:17px;font-weight:800;flex:1}'
    + '.xpx{border:1px solid rgba(124,92,255,.45);background:rgba(124,92,255,.12);color:#cfc4ff;border-radius:11px;padding:7px 12px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}'
    + '.xpbal{border:1px solid rgba(124,92,255,.3);border-radius:18px;padding:16px;text-align:center;background:radial-gradient(120% 120% at 50% 0%,rgba(124,92,255,.22),transparent 70%)}'
    + '.xpbal b{display:block;font-size:30px;font-weight:800;background:linear-gradient(90deg,#c9bcff,#8fb3ff);-webkit-background-clip:text;background-clip:text;color:transparent}'
    + '.xpbal span{font-size:12.5px;color:#9aa3bd}'
    + '.xprow{display:flex;align-items:center;gap:12px;border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:13px 14px;margin-top:12px;background:rgba(255,255,255,.03)}'
    + '.xprow .t{flex:1;min-width:0}'
    + '.xprow .t b{display:block;font-size:14px;font-weight:700}'
    + '.xprow .t i{display:block;font-size:11.5px;color:#9aa3bd;font-style:normal;margin-top:3px}'
    + '.xpsw{width:46px;height:27px;border-radius:20px;border:1px solid rgba(255,255,255,.18);background:#2a2340;position:relative;cursor:pointer;flex:0 0 auto;transition:.18s}'
    + '.xpsw:after{content:"";position:absolute;top:2px;right:2px;width:21px;height:21px;border-radius:50%;background:#8d86ab;transition:.18s}'
    + '.xpsw.on{background:rgba(124,92,255,.55);border-color:rgba(124,92,255,.7)}'
    + '.xpsw.on:after{right:22px;background:#fff}'
    + '.xpcta{width:100%;margin-top:16px;border:0;border-radius:16px;padding:15px;font:inherit;font-size:15px;font-weight:800;color:#fff;background:linear-gradient(135deg,#7c5cff,#4f8cff);cursor:pointer}'
    + '.xpcta[disabled]{opacity:.5}'
    + '.xptabs{display:flex;gap:8px;background:rgba(255,255,255,.05);padding:5px;border-radius:14px;margin-bottom:14px}'
    + '.xptabs button{flex:1;border:0;background:transparent;color:#a9b1c9;font:inherit;font-size:13.5px;font-weight:700;padding:9px;border-radius:10px;cursor:pointer}'
    + '.xptabs button.on{background:linear-gradient(135deg,rgba(124,92,255,.55),rgba(79,140,255,.45));color:#fff}'
    + '.xpfield{margin-bottom:12px}'
    + '.xpfield label{display:block;font-size:12.5px;color:#9aa3bd;margin-bottom:6px}'
    + '.xpin{display:flex;gap:8px}'
    + '.xpin input{flex:1;min-width:0;background:#191434;border:1px solid rgba(255,255,255,.12);border-radius:13px;padding:13px;color:#fff;font:inherit;font-size:15px}'
    + '.xpin input::placeholder{color:#6b7390}'
    + '.xpin .all{border:1px solid rgba(124,92,255,.5);background:rgba(124,92,255,.14);color:#cfc4ff;border-radius:12px;padding:0 14px;font:inherit;font-size:13px;font-weight:700;cursor:pointer;flex:0 0 auto}'
    + '.xpmut{font-size:11.5px;color:#9aa3bd;margin-top:6px}'
    + '.xperr{color:#ff8b8b;font-size:12.5px;min-height:18px;margin-top:8px}'
    + '.xpok{color:#7ee2a8;font-size:13px;margin-top:10px}'
    + '.xpnote{font-size:11.5px;color:#7f88a3;line-height:1.8;margin-top:12px}';

  function style() {
    if (document.getElementById('xp-css')) return;
    var st = document.createElement('style'); st.id = 'xp-css'; st.textContent = CSS; document.head.appendChild(st);
  }

  function close() { var w = document.querySelector('.xpw'); if (w) w.remove(); }

  function shell(html) {
    style(); close();
    var w = document.createElement('div'); w.className = 'xpw';
    w.innerHTML = '<div class="xps">' + html + '</div>';
    w.addEventListener('click', function (e) { if (e.target === w) close(); });
    document.body.appendChild(w);
    return w;
  }

  function center() {
    API('xp/home').then(function (d) {
      var w = shell(
        '<div class="xph"><h3>XPoint</h3><button class="xpx" id="xpclose">إغلاق</button></div>' +
        '<div class="xpbal"><b>' + nf(d.xp) + '</b><span>رصيد XPoint</span></div>' +
        '<div class="xprow"><div class="t"><b>الاستبدال التلقائي</b><i>يستبدل نقاطك تلقائيًا بدل ما تفضل مركونة</i></div>' +
        '<div class="xpsw' + (d.auto ? ' on' : '') + '" id="xpauto"></div></div>' +
        '<button class="xpcta" id="xpgo">استبدال</button>' +
        '<div class="xpnote">التحويل متاح لأي مستخدم عنده رصيد موجب، ويتسجل في سجل العمليات.</div>'
      );
      w.querySelector('#xpclose').onclick = close;
      var sw = w.querySelector('#xpauto');
      sw.onclick = function () {
        var on = !sw.classList.contains('on');
        API('xp/auto', { on: on }).then(function () { sw.classList.toggle('on', on); }).catch(function (e) { alert(e.message); });
      };
      w.querySelector('#xpgo').onclick = function () { if (!d.hasPin) return setPin(function () { exchange(d.xp); }); exchange(d.xp); };
    }).catch(function (e) { alert(e.message); });
  }

  function setPin(done) {
    var w = shell(
      '<div class="xph"><h3>رقم سري لـXPoint</h3><button class="xpx" id="xpclose">إغلاق</button></div>' +
      '<div class="xpnote" style="margin:0 0 14px">اعمل رقم سري من 4 لـ6 أرقام، هيتطلب في كل تحويل. مينفعش يظهر تاني بعد الحفظ.</div>' +
      '<div class="xpfield"><label>الرقم السري</label><div class="xpin"><input id="xpp1" type="password" inputmode="numeric" maxlength="6" placeholder="••••" autocomplete="new-password"></div></div>' +
      '<div class="xpfield"><label>تأكيد الرقم</label><div class="xpin"><input id="xpp2" type="password" inputmode="numeric" maxlength="6" placeholder="••••" autocomplete="new-password"></div></div>' +
      '<div class="xperr" id="xpe"></div>' +
      '<button class="xpcta" id="xpsave">حفظ</button>'
    );
    w.querySelector('#xpclose').onclick = close;
    w.querySelector('#xpsave').onclick = function () {
      var a = (w.querySelector('#xpp1').value || '').trim(), b = (w.querySelector('#xpp2').value || '').trim(), err = w.querySelector('#xpe');
      err.textContent = '';
      if (!/^\d{4,6}$/.test(a)) return (err.textContent = 'الرقم من 4 لـ6 أرقام');
      if (a !== b) return (err.textContent = 'الرقمين مش متطابقين');
      API('xp/pin', { pin: a, confirm: b }).then(function () { close(); if (done) done(); }).catch(function (e) { err.textContent = e.message; });
    };
  }

  function exchange(xp) {
    var tab = 'self';
    function paint() {
      var w = shell(
        '<div class="xph"><h3>استبدال</h3><button class="xpx" id="xpclose">إغلاق</button></div>' +
        '<div class="xptabs"><button data-t="self" class="' + (tab === 'self' ? 'on' : '') + '">لنفسك</button>' +
        '<button data-t="other" class="' + (tab === 'other' ? 'on' : '') + '">للآخرين</button></div>' +
        '<div class="xpfield"><label>المتاح: ' + nf(xp) + ' XPoint</label>' +
        '<div class="xpin"><input id="xpamt" inputmode="numeric" placeholder="المبلغ" autocomplete="off" readonly>' +
        '<button class="all" id="xpall">الكل</button></div></div>' +
        (tab === 'other'
          ? '<div class="xpfield"><label>ID المستلم</label><div class="xpin"><input id="xppid" inputmode="numeric" placeholder="مثال: 100192" autocomplete="off" readonly></div></div>'
          : '') +
        '<div class="xpfield"><label>الرقم السري</label><div class="xpin"><input id="xppw" type="password" inputmode="numeric" maxlength="6" placeholder="••••" autocomplete="new-password"></div></div>' +
        '<div class="xperr" id="xpe"></div>' +
        '<button class="xpcta" id="xpok">تأكيد</button>' +
        '<div class="xpnote">' + (tab === 'other' ? 'المبلغ يتحول من رصيدك لرصيد المستلم فورًا، ويتسجل في السجل.' : 'استبدال نقاطك لنفسك يحوّلها لرصيدك داخل التطبيق.') + '</div>'
      );
      w.querySelector('#xpclose').onclick = close;
      Array.prototype.forEach.call(w.querySelectorAll('.xptabs button'), function (b) {
        b.onclick = function () { tab = b.dataset.t; paint(); };
      });
      var amt = w.querySelector('#xpamt'), pid = w.querySelector('#xppid'), pw = w.querySelector('#xppw'), err = w.querySelector('#xpe');
      [amt, pid].forEach(function (i) {
        if (!i) return;
        i.onfocus = function () { i.removeAttribute('readonly'); };
        setTimeout(function () { if (!i.dataset.t) i.value = ''; }, 400);
        i.oninput = function () { i.dataset.t = '1'; };
      });
      w.querySelector('#xpall').onclick = function () { amt.value = String(xp); amt.dataset.t = '1'; };
      w.querySelector('#xpok').onclick = function () {
        var a = Math.trunc(+amt.value);
        err.textContent = '';
        if (!(a > 0)) return (err.textContent = 'اكتب مبلغ أكبر من صفر');
        if (a > xp) return (err.textContent = 'المبلغ أكبر من المتاح (' + nf(xp) + ')');
        if (!/^\d{4,6}$/.test(pw.value)) return (err.textContent = 'اكتب الرقم السري (4-6 أرقام)');
        var p = tab === 'other'
          ? API('xp/transfer', { pid: Math.trunc(+pid.value), amount: a, pin: pw.value })
          : API('dia/exchange', { diamonds: a }).then(function (r) { return { amount: a, self: true, coins: r.coins, xp: r.diamonds }; });
        p.then(function (r) {
          w.querySelector('.xps').innerHTML = '<div class="xph"><h3>تم</h3><button class="xpx" id="xpclose2">إغلاق</button></div>' +
            '<div class="xpbal"><b>' + nf(tab === 'other' ? a : (r.xp || 0)) + '</b><span>' + (tab === 'other' ? 'تم التحويل إلى ' + esc(r.to || 'المستلم') : 'رصيد XPoint المتبقي') + '</span></div>' +
            (tab === 'other' ? '<div class="xpok">تم التحويل بنجاح</div>' : '<div class="xpok">تم الاستبدال لرصيدك</div>');
          w.querySelector('#xpclose2').onclick = close;
        }).catch(function (e) { err.textContent = e.message; });
      };
    }
    paint();
  }

  function rename() {
    var spans = document.querySelectorAll('span');
    for (var i = 0; i < spans.length; i++) {
      var s = spans[i];
      if (s.textContent.trim() === 'الألماس' && !s.dataset.xp) {
        s.dataset.xp = '1'; s.textContent = 'XPoint';
        var btn = s.closest('button');
        if (btn) { btn.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); center(); }, true); }
      }
    }
  }

  function boot() {
    rename();
    try { new MutationObserver(function () { rename(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
  window.ZLXPoint = { open: center, exchange: exchange };
})();
