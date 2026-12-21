/* rooms-1.js — اسم الروم في كارت الغرفة بقى بنفس مقاس سطر اسم صاحب الروم.
   ملف ستايل محلي (بيتحمّل من السيرفر)، مفيش أي تغيير في التخطيط. */
(function () {
  'use strict';
  if (window.__zlRoomTitle) return;
  window.__zlRoomTitle = 1;
  var css = document.createElement('style');
  css.id = 'zlRoomTitleCss';
  css.textContent = ''
    + '.rin .tt{font-size:12px!important;font-weight:600!important;line-height:1.5!important}'
    + '.rin .rmeta b{font-size:11px!important}'
    + '.rin{gap:5px!important}'
    + '.sec h3{font-size:16px!important}';
  (document.head || document.documentElement).appendChild(css);
})();
