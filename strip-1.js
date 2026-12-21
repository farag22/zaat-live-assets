/* strip-1.js — شريط البروفايل موحّد: العمر والاشتراك والثروة والكاريزما كلهم دواير بنفس القطر
   في صف واحد، ومن غير أي كلمة مكتوبة جانبها. وكمان سطر البلد تحت الاسم بيبقى اسم البلد
   بصيغته الكاملة بدل سطر «المعجبون».
   ملف محلي بيتحمّل من السيرفر — مفيش أي تغيير في التخطيط الأساسي. */
(function () {
  'use strict';
  if (window.__zlStrip) return;
  window.__zlStrip = 1;
  var S = 26; // القطر الموحّد
  var css = document.createElement('style');
  css.id = 'zlStripCss';
  css.textContent = ''
    /* الحاوية الأم: العمر بره الشريط وباقي البادجات جوه — بنخليهم صف واحد */
    + '.pbadges.pbart{display:flex!important;align-items:center!important;justify-content:center!important;'
    + 'gap:6px!important;flex-wrap:nowrap!important;max-width:100%!important;margin:0!important}'
    + '.pbadges.pbart .zbadge-strip{display:inline-flex!important;align-items:center!important;justify-content:center!important;'
    + 'gap:6px!important;flex-wrap:nowrap!important;max-width:100%!important;margin:0!important;padding:0!important;'
    + 'border:0!important;background:none!important;box-shadow:none!important}'
    + '.pbadges.pbart .zlwbox{display:inline-flex!important;align-items:center!important;justify-content:center!important;'
    + 'width:' + S + 'px!important;height:' + S + 'px!important;min-width:' + S + 'px!important;max-width:' + S + 'px!important;'
    + 'padding:0!important;margin:0!important;border:0!important;background:none!important;flex:0 0 auto!important;'
    + 'border-radius:50%!important;overflow:hidden!important}'
    + '.pbadges.pbart .zlwbox>*{width:' + S + 'px!important;height:' + S + 'px!important;min-width:' + S + 'px!important;'
    + 'padding:0!important;margin:0!important;border-radius:50%!important;display:inline-flex!important;align-items:center!important;'
    + 'justify-content:center!important;gap:0!important;overflow:hidden!important;background-size:cover!important;'
    + 'background-position:center!important;box-shadow:none!important}'
    + '.pbadges.pbart .zppic{width:100%!important;height:100%!important;border:0!important}'
    + '.pbadges.pbart .zppic img{width:100%!important;height:100%!important;object-fit:cover!important}'
    + '.pbadges.pbart .zlwbox>*>span{font-size:10px!important;line-height:1!important;font-weight:800!important}'
    /* البادج اللي جواه رقم وأيقونة (الثروة/الكاريزما) بيتظبط على نفس الدايرة بدل ما يتقص */
    + '.pbadges.pbart .zlwbox>span.lvb,.pbadges.pbart .zlwbox>span.clvb{'
    + 'width:' + S + 'px!important;height:' + S + 'px!important;min-width:0!important;max-width:100%!important;'
    + 'padding:0!important;border-radius:50%!important;gap:1px!important;font-size:9px!important;'
    + 'line-height:1!important;overflow:hidden!important;justify-content:center!important;align-items:center!important}'
    + '.pbadges.pbart .zlwbox>span.lvb .zppic,.pbadges.pbart .zlwbox>span.clvb .zppic{'
    + 'width:11px!important;height:11px!important;min-width:11px!important;max-width:11px!important;transform:none!important}'
    + '.pbadges.pbart .zlwbox>span.lvb>span,.pbadges.pbart .zlwbox>span.clvb>span{font-size:9px!important;line-height:1!important}'
    /* مفيش أي كلمة مكتوبة جانب البادجات */
    + '.pbadges.pbart .zlwbox::after,.pbadges.pbart .zlwbox::before,'
    + '.pbadges.pbart .zlwbox>*::after,.pbadges.pbart .zlwbox>*::before{content:none!important;display:none!important}';
  (document.head || document.documentElement).appendChild(css);

  /* سطر «المعجبون» تحت الاسم: بيتشال، وبيفضل اسم البلد بصيغته الكاملة. */
  var FULL = {
    SA: 'المملكة العربية السعودية', AE: 'الإمارات العربية المتحدة', GB: 'المملكة المتحدة',
    US: 'الولايات المتحدة الأمريكية', KR: 'كوريا الجنوبية', KP: 'كوريا الشمالية',
    CD: 'جمهورية الكونغو الديمقراطية', CG: 'جمهورية الكونغو', CF: 'جمهورية أفريقيا الوسطى',
    DO: 'جمهورية الدومينيكان', BA: 'البوسنة والهرسك', MK: 'مقدونيا الشمالية',
    TT: 'ترينيداد وتوباغو', PG: 'بابوا غينيا الجديدة', ST: 'ساو تومي وبرينسيبي'
  };
  var myCode = null, ready = false;

  /* البادجات اللي جواها رقم وأيقونة بيقاوموا الـCSS، فبنظبط مقاسها inline */
  function fitBadges() {
    var kids = document.querySelectorAll('.pbadges.pbart .zlwbox>*');
    for (var i = 0; i < kids.length; i++) {
      var k = kids[i];
      if (k.__zlFit) continue;
      k.__zlFit = 1;
      k.style.setProperty('width', S + 'px', 'important');
      k.style.setProperty('height', S + 'px', 'important');
      k.style.setProperty('min-width', '0', 'important');
      k.style.setProperty('max-width', '100%', 'important');
      k.style.setProperty('padding', '0', 'important');
      k.style.setProperty('border-radius', '50%', 'important');
      k.style.setProperty('overflow', 'hidden', 'important');
      k.style.setProperty('gap', '1px', 'important');
      k.style.setProperty('display', 'inline-flex', 'important');
      k.style.setProperty('align-items', 'center', 'important');
      k.style.setProperty('justify-content', 'center', 'important');
      var pic = k.querySelector('.zppic');
      if (pic) { pic.style.setProperty('width', '11px', 'important'); pic.style.setProperty('height', '11px', 'important'); pic.style.setProperty('transform', 'none', 'important'); }
    }
  }

  function fixLine() {
    var lines = document.querySelectorAll('.ctyline');
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      var fans = line.querySelector('.ctyfans');
      if (fans) fans.style.display = 'none';
      var sep = line.querySelector('.ctysep');
      if (sep) sep.style.display = 'none';
      var nm = line.querySelector('.ctyname');
      if (!nm) { if (!line.__zlHid) { line.__zlHid = 1; line.style.display = 'none'; } continue; }
      line.style.display = '';
      if (ready && myCode) {
        var full = FULL[String(myCode).toUpperCase()];
        if (full && nm.textContent.trim() !== full) nm.textContent = full;
      }
    }
  }

  function boot() {
    fetch('/api/me', { credentials: 'include' }).then(function (r) { return r.json(); }).then(function (me) {
      myCode = me && me.country ? me.country : null;
      ready = true;
      fixLine();
    }).catch(function () {});
    fixLine();
    fitBadges();
    try { new MutationObserver(function () { fixLine(); fitBadges(); }).observe(document.body, { childList: true, subtree: true }); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
