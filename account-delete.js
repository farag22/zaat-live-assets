// ---- v640 account deletion (Play policy: in-app path + a public web page) ----
// Loaded last, so it uses the app's own helpers (api, toast) and hooks the settings screen
// that home2.js renders. Nothing here runs unless the user opens Settings.
(function(){
'use strict';
if(window.__zlDelHooked)return;window.__zlDelHooked=1;

function openSheet(){
  const sh=document.createElement('div');sh.className='sheet';
  sh.innerHTML=`<div class="sbox"><b style="color:#fb7185">حذف الحساب نهائيًا</b>
  <div class="muted" style="font-size:12.5px;line-height:1.9;margin:8px 0">هيتحذف حسابك وكل البيانات المرتبطة بيه: الرسائل، اللحظات والتعليقات، الهدايا والعملات، المتابعات، الإشعارات، والغرف اللي أنت مالكها (بتتقفل). الحذف مش ممكن الرجوع فيه.</div>
  <input id="zldp" type="password" placeholder="كلمة المرور للتأكيد" autocomplete="current-password" style="width:100%">
  <div class="err" id="zlde"></div>
  <button class="btn" id="zldgo" style="background:linear-gradient(135deg,#be123c,#7c3aed)">احذف حسابي نهائيًا</button>
  <button class="btn g" id="zldx">إلغاء</button></div>`;
  document.body.appendChild(sh);
  sh.onclick=e=>{if(e.target===sh)sh.remove()};
  sh.querySelector('#zldx').onclick=()=>sh.remove();
  sh.querySelector('#zldgo').onclick=async()=>{
    const b=sh.querySelector('#zldgo'),E=sh.querySelector('#zlde'),pw=sh.querySelector('#zldp').value;
    if(!pw){E.textContent='اكتب كلمة المرور للتأكيد';return}
    b.disabled=true;b.textContent='جارٍ الحذف…';
    try{
      await api('account/delete',{password:pw});
      sh.remove();
      try{localStorage.clear()}catch(e){}
      try{toast('تم حذف الحساب وبياناته')}catch(e){}
      setTimeout(()=>{location.href='/delete-account?done=1'},600);
    }catch(e){
      E.textContent=e.message;b.disabled=false;b.textContent='احذف حسابي نهائيًا';
    }
  };
}

function addRow(){
  const app=document.getElementById('app');if(!app)return;
  const sl=app.querySelector('#sl');if(!sl||app.querySelector('#sdel'))return;
  const b=document.createElement('button');
  b.id='sdel';b.className='red';
  b.innerHTML='<span class="pi">'+sl.querySelector('.pi').innerHTML+'</span><b>حذف الحساب</b><small class="muted">حذف نهائي للحساب وكل بياناته</small>';
  b.onclick=openSheet;
  sl.parentNode.insertBefore(b,sl);
}

// settingsScreen is async: wait for it to paint, then add the row above "تسجيل الخروج".
const orig=window.settingsScreen;
if(typeof orig==='function'){
  window.settingsScreen=function(){
    const r=orig.apply(this,arguments);
    const run=()=>{addRow();setTimeout(addRow,120)};
    if(r&&typeof r.then==='function')r.then(run,run);else run();
    return r;
  };
}
// also catch a settings screen that was already open when this file loaded
if(document.getElementById('sl'))addRow();
})();
