// v641: phone-verification card inside the admin Settings tab (no new tab, no admin.js edit).
(function () {
  async function card() {
    var v = document.getElementById('v');
    if (!v || document.getElementById('phadm')) return;
    var d;
    try { d = await api('admin/phone'); } catch (e) { return; }
    var box = document.createElement('div');
    box.className = 'c'; box.id = 'phadm';
    var rows = (d.pending || []).map(function (p) {
      return '<div class="r1" style="padding:6px 0;border-bottom:1px solid #241458"><b>' + (p.phone || '') + '</b>' +
        '<span class="m"> · ' + (p.channel === 'wa' ? 'واتساب' : p.channel === 'tg' ? 'تيليجرام' : 'يدوي') + ' · ' + new Date(p.created).toLocaleString('ar-EG') + '</span>' +
        '<div class="act"><button data-pok="' + p.ticket + '">موافقة</button><button class="r" data-pno="' + p.ticket + '">رفض</button></div></div>';
    }).join('') || '<p class="m">لا يوجد طلبات معلّقة</p>';
    var rec = (d.recent || []).slice(0, 8).map(function (r) {
      return '<div class="m">' + (r.phone || '') + ' · ' + (r.channel || '') + ' · ' + (r.username || '') + '</div>';
    }).join('');
    box.innerHTML = '<b>التحقق برقم الموبايل</b>' +
      '<div class="m">الأرقام المؤكدة: ' + (d.verified_total || 0) + ' · واتساب: ' + (d.cfg.wa_on ? 'مفعّل' : 'مقفول') + ' · تيليجرام: ' + (d.cfg.tg_on ? ('مفعّل @' + (d.cfg.tg_bot || '')) : 'مقفول') +
      ' · الموافقة اليدوية: وافق فقط لو وصلتك رسالة واتساب من نفس الرقم فيها الكود.</div>' +
      '<div style="margin-top:8px">' + rows + '</div>' +
      '<div style="margin-top:10px"><b>توكن بوت تيليجرام</b><div class="act"><input id="phtg" placeholder="123456:ABC..." style="background:#120a33;border:1.5px solid #33206e;border-radius:10px;color:#fff;padding:8px;width:230px"><button id="phtgs">حفظ وتفعيل</button></div></div>' +
      '<div style="margin-top:10px"><b>واتساب Cloud API</b><div class="act"><input id="phwaid" placeholder="Phone number ID" style="background:#120a33;border:1.5px solid #33206e;border-radius:10px;color:#fff;padding:8px;width:150px"><input id="phwatok" placeholder="Access token" style="background:#120a33;border:1.5px solid #33206e;border-radius:10px;color:#fff;padding:8px;width:170px"><input id="phwasec" placeholder="App secret" style="background:#120a33;border:1.5px solid #33206e;border-radius:10px;color:#fff;padding:8px;width:140px"><input id="phwanum" placeholder="2010..." style="background:#120a33;border:1.5px solid #33206e;border-radius:10px;color:#fff;padding:8px;width:120px"><button id="phwas">حفظ</button></div><div class="m">رابط الـwebhook: /api/wa/hook · verify token: vt1</div></div>' +
      (rec ? '<div style="margin-top:10px"><b>آخر المؤكدين</b>' + rec + '</div>' : '');
    v.appendChild(box);
    box.querySelectorAll('[data-pok]').forEach(function (b) {
      b.onclick = async function () {
        try { await api('admin/phone/approve', { ticket: b.dataset.pok }); box.remove(); card(); } catch (e) { alert(e.message); }
      };
    });
    box.querySelectorAll('[data-pno]').forEach(function (b) {
      b.onclick = async function () {
        try { await api('admin/phone/reject', { ticket: b.dataset.pno }); box.remove(); card(); } catch (e) { alert(e.message); }
      };
    });
    var tgs = document.getElementById('phtgs');
    if (tgs) tgs.onclick = async function () {
      try {
        var r = await api('admin/phone/cfg', { key: 'tg', val: { token: document.getElementById('phtg').value.trim() } });
        alert(r.check && r.check.ok ? ('تم — البوت @' + r.check.username + (r.check.webhook ? ' والـwebhook متسجل' : ' لكن تسجيل الـwebhook فشل: ' + (r.check.webhook_error || ''))) : 'التوكن غير صحيح');
        box.remove(); card();
      } catch (e) { alert(e.message); }
    };
    var was = document.getElementById('phwas');
    if (was) was.onclick = async function () {
      try {
        var r = await api('admin/phone/cfg', { key: 'wa', val: { phone_id: document.getElementById('phwaid').value.trim(), token: document.getElementById('phwatok').value.trim(), app_secret: document.getElementById('phwasec').value.trim(), number: document.getElementById('phwanum').value.trim(), verify_token: 'vt1' } });
        alert(r.check && r.check.ok ? ('تم — الرقم ' + (r.check.number || '')) : ('فشل: ' + ((r.check && r.check.error) || '')));
        box.remove(); card();
      } catch (e) { alert(e.message); }
    };
  }
  if (typeof window.settings === 'function') {
    var o = window.settings;
    window.settings = async function () { await o(); try { await card(); } catch (e) {} };
  }
})();
