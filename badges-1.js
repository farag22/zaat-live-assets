/* badges-1.js — أيقونة الثروة والكاريزما في صف الرموز.
   المستويات العالية كانت بتطلع من غير صورة (الفن مش موجود) فبتظهر فاضية،
   فالملف بيحط أيقونة من نفس ستايل الصف بدالها. مفيش أي تغيير في التخطيط أو المقاسات. */
(function () {
  'use strict';
  if (window.__zlBadgeIcons) return;
  window.__zlBadgeIcons = 1;

  var ART = {
    w: 'data:image/svg+xml;utf8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">'
      + '<circle cx="12" cy="12" r="10" fill="#3b2a12" stroke="#e9a66b" stroke-width="1.6"/>'
      + '<path d="M12 6.4l1.7 3.4 3.7.5-2.7 2.6.7 3.7-3.4-1.8-3.4 1.8.7-3.7L6.6 10.3l3.7-.5z" fill="#ffd675"/>'
      + '</svg>'),
    c: 'data:image/svg+xml;utf8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">'
      + '<circle cx="12" cy="12" r="10" fill="#3a1226" stroke="#fb7185" stroke-width="1.6"/>'
      + '<path d="M12 17.3l-4.2-4.1a2.5 2.5 0 013.5-3.6l.7.7.7-.7a2.5 2.5 0 013.5 3.6z" fill="#fb7185"/>'
      + '</svg>')
  };

  function iconMissing(chip, img) {
    if (!img) return true;
    var src = img.getAttribute('src') || '';
    if (!src || /undefined|null/.test(src)) return true;
    if (img.complete && img.naturalWidth === 0) return true;
    // الشريحة نفسها لو الـCSS بتاعها مش متطبق (زي حالات الـWebView) بيبقى مفيش خلفية ولا رمز
    var bg = '';
    try { bg = getComputedStyle(chip).backgroundImage || ''; } catch (e) {}
    if (bg === 'none' || bg === '') {
      var r = img.getBoundingClientRect();
      if (!r.width || !r.height) return true;
    }
    return false;
  }

  function fix() {
    var chips = document.querySelectorAll('.zcat-w, .zcat-c');
    for (var i = 0; i < chips.length; i++) {
      var chip = chips[i];
      if (chip.__zlIc) continue;
      var pic = chip.querySelector('.zppic');
      if (!pic) {
        pic = document.createElement('i');
        pic.className = 'zppic';
        chip.insertBefore(pic, chip.firstChild);
      }
      var img = pic.querySelector('img');
      if (!iconMissing(chip, img)) { chip.__zlIc = 1; continue; }
      var src = ART[chip.classList.contains('zcat-w') ? 'w' : 'c'];
      if (img) img.src = src;
      else {
        img = document.createElement('img');
        img.src = src;
        img.alt = '';
        pic.appendChild(img);
      }
      img.style.width = '15px';
      img.style.height = '15px';
      img.style.objectFit = 'contain';
      img.style.display = 'inline-block';
      img.style.verticalAlign = 'middle';
      pic.style.width = '15px';
      pic.style.height = '15px';
      pic.style.display = 'inline-flex';
      pic.style.alignItems = 'center';
      pic.style.justifyContent = 'center';
      chip.__zlIc = 1;
    }
  }

  function boot() {
    fix();
    try {
      new MutationObserver(fix).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    // الصور بتحمّل بعدين، فنتأكد تاني بعد لحظة
    setTimeout(fix, 800);
    setTimeout(fix, 2500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, { once: true });
  else boot();
})();
