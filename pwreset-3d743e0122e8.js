/* Zaat Live — استعادة كلمة المرور من شاشة الدخول.
   التطبيق مش بياخد إيميل وقت التسجيل، ومفيش SMS مدفوع، فالاستعادة مسار طلب:
   المستخدم يبعت اسمه ووسيلة تواصل، والطلب يظهر في لوحة الإدارة، والإدارة تعمل كلمة مرور مؤقتة. */
(function(){
 if(window.__zlPwReset)return;window.__zlPwReset=1;
 const appEl=()=>document.getElementById('app');
 const escA=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 async function jp(p,b){const r=await fetch('/api/'+p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b||{})});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'تعذر إرسال الطلب');return j}
 async function jg(p){const r=await fetch('/api/'+p);const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||'تعذر تحميل الطلب');return j}
 const ST={pending:'بانتظار المراجعة',reviewing:'جاري المراجعة',done:'تم التنفيذ',rejected:'مرفوض'};
 const KEY='zlPwReq';
 const when=t=>{try{return new Date(t).toLocaleString('ar-EG',{dateStyle:'medium',timeStyle:'short'})}catch(e){return ''}};
 function statusHtml(d){return `<div style="text-align:center"><b>طلبك ${escA(d.ref)}</b><div class="muted" style="margin-top:4px">الحالة: <b style="color:#fbbf24">${escA(ST[d.status]||d.status)}</b></div><div class="muted">${escA(when(d.created))}</div>${d.status==='done'?'<div class="muted" style="margin-top:6px">اتعملت لك كلمة مرور مؤقتة — بص على وسيلة التواصل اللي كتبتها.</div>':''}${d.status==='rejected'?'<div class="muted" style="margin-top:6px">الطلب اترفض. ابعت طلب جديد بوسيلة تواصل أوضح.</div>':''}</div>`}
 async function screen(){
  const el=appEl();if(!el)return;
  el.innerHTML=`<div class="logo" style="font-size:22px">استعادة كلمة المرور</div>
   <div class="card" style="display:block">
    <div class="muted" style="line-height:1.9">التطبيق مش بيطلب إيميل وقت التسجيل، فمفيش إرسال أوتوماتيك لكلمة المرور. اكتب اسم المستخدم ووسيلة تواصل (واتساب أو بريد) وهنبعت طلبك لفريق الدعم، وبعد ما نتأكد إنك صاحب الحساب بنعمل كلمة مرور مؤقتة وبنبعتها لك على وسيلة التواصل دي.</div>
    <input id="zrU" placeholder="اسم المستخدم (إنجليزي)" autocapitalize="none" autocomplete="username">
    <input id="zrC" placeholder="رقم واتساب أو بريد للتواصل" autocomplete="tel">
    <input id="zrN" placeholder="ملاحظة (اختياري): آخر شحنة أو الغرفة اللي بتدخلها" maxlength="300">
    <div class="err" id="zrE"></div>
    <button class="btn" id="zrGo" type="button">إرسال طلب الاستعادة</button>
    <button class="btn g" id="zrBk" type="button">رجوع لتسجيل الدخول</button>
   </div>
   <div class="card" id="zrRes" style="display:none"></div>`;
  const res=document.getElementById('zrRes'),errEl=document.getElementById('zrE'),go=document.getElementById('zrGo');
  document.getElementById('zrBk').onclick=()=>{try{authView('login')}catch(e){location.reload()}};
  const ref0=localStorage.getItem(KEY);
  if(ref0){try{const d=await jg('password/request/'+encodeURIComponent(ref0));res.style.display='block';res.innerHTML=statusHtml(d)}catch(e){if(/مش موجود/.test(e.message))localStorage.removeItem(KEY)}}
  go.onclick=async()=>{
   errEl.textContent='';
   const u=document.getElementById('zrU').value.trim(),c=document.getElementById('zrC').value.trim(),n=document.getElementById('zrN').value.trim();
   if(!u||!c){errEl.textContent='اكتب اسم المستخدم ووسيلة التواصل';return}
   go.disabled=true;go.textContent='جارٍ الإرسال…';
   try{
    const d=await jp('password/request',{username:u,contact:c,note:n});
    localStorage.setItem(KEY,d.ref);
    res.style.display='block';
    res.innerHTML=`<div style="text-align:center"><b>تم إرسال الطلب</b><div class="muted" style="margin-top:6px">رقم الطلب: <b style="color:#fbbf24;font-size:17px">${escA(d.ref)}</b></div><div class="muted">الحالة: ${escA(ST[d.status]||ST.pending)}</div><div class="muted" style="margin-top:6px">فريق الدعم هيتواصل معاك على ${escA(c)} بعد التأكد من الحساب، وهيوصلك كلمة مرور مؤقتة تغيّرها من «حسابي» بعد الدخول.</div></div>`;
    go.disabled=false;go.textContent='إرسال طلب استعادة تاني';
   }catch(err){errEl.textContent=err.message;go.disabled=false;go.textContent='إرسال طلب الاستعادة'}
  };
 }
 const orig=window.authView;
 if(!orig)return;
 window.authView=function(mode){
  const r=orig.apply(this,arguments);
  try{
   if(mode!=='register'){
    const go=document.getElementById('go');
    if(go&&go.parentElement&&!document.getElementById('zrFgt')){
     go.parentElement.insertAdjacentHTML('beforeend','<button class="btn g" id="zrFgt" type="button">نسيت كلمة المرور؟</button>');
     document.getElementById('zrFgt').onclick=screen;
    }
   }
  }catch(e){}
  return r;
 };
})();
