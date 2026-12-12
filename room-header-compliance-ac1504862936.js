// ---- v607 store compliance: terms acceptance gate, content reporting, blocking ----
// Loaded last so it can use the app's own helpers (api, esc, toast, sheet, profile...).
(function(){
'use strict';

// ---------- shared styles ----------
(function(){const st=document.createElement('style');st.textContent=`
.tzbar{display:flex;align-items:center;gap:6px;background:#120a33;border:1px solid #33206e;border-radius:12px;padding:9px 10px;margin:10px 0 6px;font-size:12.5px;line-height:1.5}
.tzbar .tzb{display:flex;align-items:center;gap:8px;flex:1;cursor:pointer;color:#cfc4f5}
.tzbar .tzb input{width:17px;height:17px;accent-color:#7c3aed;flex:0 0 auto}
.tzbar .tzb b{color:#f9a8d4;font-weight:700}
.tzl{background:none;border:0;color:#c4b5fd;font:inherit;font-weight:700;padding:4px 2px;text-decoration:underline;white-space:nowrap;cursor:pointer}
.btn.tzoff{opacity:.45}
.tzgate{position:fixed;left:0;right:0;bottom:0;z-index:9997;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:linear-gradient(180deg,rgba(21,10,58,.96),#150a3a);border-top:1px solid #33206e;box-shadow:0 -8px 24px #0009;font-family:'Cairo',system-ui,Tahoma,sans-serif;color:#fff}
.tzgate .tzg{max-width:520px;margin:0 auto;display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.tzgate .tzb{display:flex;align-items:center;gap:8px;flex:1;min-width:190px;font-size:12.5px;color:#cfc4f5;cursor:pointer}
.tzgate .tzb input{width:17px;height:17px;accent-color:#7c3aed;flex:0 0 auto}
.tzgate .tzb b{color:#f9a8d4}
.tzgate .tzgo{border:0;border-radius:10px;padding:8px 16px;font:inherit;font-weight:800;color:#fff;background:linear-gradient(135deg,#7c3aed,#ec4899)}
.tzgate .tzgo.tzoff{opacity:.45}
body.tzgate-on #app{padding-bottom:calc(var(--tzbar-h,86px) + 22px)}
body.tzgate-on .wrap{padding-bottom:calc(var(--tzbar-h,86px) + 100px)}
body.tzgate-on .sheet .sbox{max-height:calc(100dvh - var(--tzbar-h,86px) - 10px);overflow-y:auto;padding-bottom:18px}
body.tzgate-on .sheet{bottom:var(--tzbar-h,86px)}
.tzdoc{max-height:56vh;overflow:auto;border:1px solid #2a1a63;border-radius:12px;background:#120a33;padding:10px 12px;margin-top:8px}
.tzdoc h4{margin:8px 0 4px;font-size:13.5px;color:#f9a8d4}
.tzdoc ol{margin:0;padding-inline-start:18px}
.tzdoc li{font-size:12.5px;line-height:1.85;color:#cfc4f5;margin-bottom:6px}
.tzdoc .tzup{color:#7d71a8;font-size:11.5px;margin-top:8px;text-align:center}
.rpmenu{position:fixed;inset:0;z-index:9998;background:rgba(5,2,18,.55);display:flex;align-items:flex-end;justify-content:center}
.rpmenu .rpm{width:100%;max-width:520px;background:linear-gradient(180deg,#1b0e47,#150a3a);border:1px solid #2a1a63;border-bottom:0;border-radius:18px 18px 0 0;padding:14px 14px 22px;font-family:'Cairo',system-ui,Tahoma,sans-serif;color:#fff}
.rpmenu .rpm h4{margin:0 0 4px;font-size:15px}
.rpmenu .rpm .rps{color:#9a8fc4;font-size:12px;margin-bottom:10px}
.rpmenu .rpm button.rp{width:100%;text-align:start;padding:12px 14px;margin:6px 0;border-radius:12px;border:1px solid #33206e;background:#120a33;color:#fff;font:inherit;font-size:14px}
.rpmenu .rpm button.rp.danger{color:#fda4af}
.rpmenu .rpm button.rpx{width:100%;padding:11px;border-radius:12px;border:0;background:#24135c;color:#c4b5fd;font:inherit;font-weight:700;margin-top:6px}
`;document.head.appendChild(st)})();

const esc0=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// ---------- terms: compact consent bar + full-text sheet (no full page) ----------
let TERMS_CACHE=null;
async function termsText(){if(TERMS_CACHE)return TERMS_CACHE;try{TERMS_CACHE=await api('terms')}catch(e){}return TERMS_CACHE}
window.zlTermsSheet=async function(){
  const t=await termsText();
  const old=document.getElementById('tzs');if(old)old.remove();
  const sh=document.createElement('div');sh.className='sheet';sh.id='tzs';
  sh.innerHTML=`<div class="sbox"><div class="top"><b>الشروط والأحكام</b><button class="btn s g" id="tzx">إغلاق</button></div>
   <div class="tzdoc">${t?('<h4>شروط الاستخدام</h4><ol>'+t.terms.map(x=>'<li>'+esc0(x)+'</li>').join('')+'</ol><h4>سياسة الخصوصية</h4><ol>'+t.privacy.map(x=>'<li>'+esc0(x)+'</li>').join('')+'</ol>'+(t.updated?'<div class="tzup">آخر تحديث: '+esc0(t.updated)+'</div>':'')):'<div class="terr">تعذر تحميل النص — تحقق من الاتصال وحاول مرة أخرى</div>'}</div></div>`;
  document.body.appendChild(sh);
  sh.onclick=e=>{if(e.target===sh)sh.remove()};
  sh.querySelector('#tzx').onclick=()=>sh.remove();
};
const BARHTML='<label class="tzb"><input type="checkbox" class="tzc"><span>أوافق على <b>الشروط والأحكام</b> وسياسة الخصوصية</span></label><button type="button" class="tzl">اقرأ</button>';
// sign-in screens: a slim bar under the sign-in options / above the main button,
// which stays locked until the box is ticked. Nothing covers the screen.
window.zlAuthTerms=function(){
  if(document.getElementById('tzbA'))return;
  const go=document.querySelector('#go');
  const icons=document.querySelector('#zlg')?document.querySelector('#zlg').parentNode:null;
  const bar=document.createElement('div');bar.className='tzbar';bar.id='tzbA';bar.innerHTML=BARHTML;
  const tick=()=>{try{localStorage.setItem('zlTermsPend','1')}catch(e){}};
  if(go){
    go.parentNode.insertBefore(bar,go);
    const c=bar.querySelector('.tzc');
    const sync=()=>{go.disabled=!c.checked;go.classList.toggle('tzoff',!c.checked);if(c.checked)tick()};
    c.onchange=sync;sync();
  }else if(icons){
    icons.parentNode.insertBefore(bar,icons.nextSibling);
    const c=bar.querySelector('.tzc');
    c.onchange=()=>{if(c.checked)tick()};
    icons.parentNode.addEventListener('click',e=>{
      if(e.target.closest&&e.target.closest('#tzbA'))return;
      if(!c.checked){e.stopPropagation();e.preventDefault();toast('وافق على الشروط والأحكام أولًا')}
    },true);
  }else return;
  bar.querySelector('.tzl').onclick=e=>{e.preventDefault();e.stopPropagation();window.zlTermsSheet()};
  termsText();
};
window.zlAutoTerms=async function(){
  let pend=null;try{pend=localStorage.getItem('zlTermsPend')}catch(e){}
  if(pend!=='1')return false;
  const t=await termsText();if(!t)return false;
  try{await api('terms/accept',{ver:t.ver});localStorage.removeItem('zlTermsPend');return true}catch(e){return false}
};
// after a successful login/register: record the consent the user just gave on that screen
window.zlTermsOk=async function(){
  const c=document.querySelector('#tzbA .tzc');
  if(!c||!c.checked)return false;
  const t=await termsText();
  if(!t)return false;
  try{await api('terms/accept',{ver:t.ver});return true}catch(e){toast(e.message||'تعذر تسجيل الموافقة');return false}
};
// nothing clickable may end up under the bar: lift fixed bottom bars, pad the page, and
// scroll the first covered control into view
function zlLiftBottom(h){
  const moved=[];
  document.querySelectorAll('body > *:not(#tzg), body > *:not(#tzg) *').forEach(el=>{
    const cs=getComputedStyle(el);
    if(cs.position!=='fixed')return;
    const r=el.getBoundingClientRect();
    if(r.height<8||r.width<8)return;
    if(r.height>innerHeight*0.7)return;
    if(Math.abs(r.bottom-innerHeight)<6){
      el.dataset.tzlb=el.style.bottom||'';
      el.style.bottom=(h+4)+'px';
      moved.push(el);
    }
  });
  return ()=>moved.forEach(el=>{el.style.bottom=el.dataset.tzlb||'';delete el.dataset.tzlb});
}
function zlReveal(h){
  const barTop=innerHeight-h-4;
  const els=[...document.querySelectorAll('#app button,#app input,#app select,#app textarea,#app a,.sheet .sbox button,.sheet .sbox input')];
  const hit=els.map(el=>({el,r:el.getBoundingClientRect()})).filter(o=>o.r.height>4&&o.r.bottom>barTop&&o.r.top<innerHeight).pop();
  if(!hit)return;
  try{hit.el.scrollIntoView({block:'center',inline:'nearest',behavior:'auto'})}catch(e){try{window.scrollBy(0,hit.r.bottom-barTop+12)}catch(x){}}
}
// an existing account that has not accepted yet: the same slim bar at the bottom of whatever screen is open
window.__zlTerms=async function(){
  if(document.getElementById('tzg'))return;
  const t=await termsText();
  const g=document.createElement('div');g.className='tzgate';g.id='tzg';
  g.innerHTML=`<div class="tzg"><label class="tzb"><input type="checkbox" class="tzc"><span>أوافق على <b>الشروط والأحكام</b> وسياسة الخصوصية</span></label><button type="button" class="tzl">اقرأ</button><button class="tzgo tzoff" disabled>متابعة</button></div>`;
  document.body.appendChild(g);document.body.classList.add('tzgate-on');
  const barH=g.offsetHeight||86;
  document.documentElement.style.setProperty('--tzbar-h',barH+'px');
  const unlift=zlLiftBottom(barH);
  [300,900,1600].forEach(t=>setTimeout(()=>zlReveal(barH),t));
  let moT=null;const mo=new MutationObserver(()=>{clearTimeout(moT);moT=setTimeout(()=>zlReveal(barH),300)});
  try{mo.observe(document.getElementById('app')||document.body,{childList:true,subtree:true})}catch(e){}
  const c=g.querySelector('.tzc'),go=g.querySelector('.tzgo');
  c.onchange=()=>{go.disabled=!c.checked;go.classList.toggle('tzoff',!c.checked)};
  g.querySelector('.tzl').onclick=()=>window.zlTermsSheet();
  return new Promise(res=>{
    go.onclick=async()=>{
      go.disabled=true;
      try{
        await api('terms/accept',{ver:(t&&t.ver)||''});
        g.remove();document.body.classList.remove('tzgate-on');document.documentElement.style.removeProperty('--tzbar-h');try{mo.disconnect();clearTimeout(moT)}catch(e){}try{unlift()}catch(e){}try{me=await api('me')}catch(e){}
        res();
      }catch(e){go.disabled=false;toast(e.message||'تعذر تسجيل الموافقة')}
    };
  });
};

// ---------- report sheet ----------
const KINDS={
 user:['إساءة أو تحرش','محتوى غير لائق','انتحال شخصية','احتيال أو نصب','حساب مزعج','أخرى'],
 message:['إساءة أو تحرش','محتوى جنسي أو غير لائق','تهديد أو عنف','إزعاج أو رسائل مزعجة','دعاية أو احتيال','أخرى'],
 room:['محتوى غير لائق في الغرفة','إساءة من مالك الغرفة أو المشرفين','غرفة تنتهك الشروط','احتيال أو نصب','أخرى'],
 moment:['إساءة أو تحرش','محتوى جنسي أو غير لائق','تهديد أو عنف','انتحال شخصية','احتيال أو نصب','أخرى']
};
const TITLES={user:'الإبلاغ عن مستخدم',message:'الإبلاغ عن رسالة',room:'الإبلاغ عن غرفة',moment:'الإبلاغ عن لحظة'};
window.zlReport=function(ctype,ref,label){
  ctype=KINDS[ctype]?ctype:'user';
  const old=document.getElementById('rpsheet');if(old)old.remove();
  const sh=document.createElement('div');sh.className='sheet';sh.id='rpsheet';
  let kind=KINDS[ctype][0];
  sh.innerHTML=`<div class="sbox"><b>${TITLES[ctype]}</b>
   ${label?`<div class="muted" style="margin:6px 0 0">${esc0(label)}</div>`:''}
   <div class="chips" style="margin:10px 0">${KINDS[ctype].map((k,i)=>`<button class="chip ${i?'':'on'}" data-k="${esc0(k)}">${esc0(k)}</button>`).join('')}</div>
   <textarea id="rn" rows="2" maxlength="200" placeholder="تفاصيل إضافية (اختياري)" style="width:100%;background:#120a33;border:1.5px solid #33206e;border-radius:12px;color:#fff;padding:10px;font-family:inherit;resize:none"></textarea>
   <div class="err" id="e"></div><button class="btn" id="go">إرسال البلاغ</button><button class="btn g" id="x">إلغاء</button>
   <div class="muted" style="font-size:12px;margin-top:8px">يراجع فريق الإشراف البلاغ ويحذف المحتوى أو يوقف الحساب عند المخالفة.</div></div>`;
  document.body.appendChild(sh);
  sh.onclick=e=>{if(e.target===sh)sh.remove()};
  sh.querySelector('#x').onclick=()=>sh.remove();
  sh.querySelectorAll('[data-k]').forEach(c=>c.onclick=()=>{kind=c.dataset.k;sh.querySelectorAll('[data-k]').forEach(x=>x.classList.toggle('on',x===c))});
  sh.querySelector('#go').onclick=async()=>{
    const go=sh.querySelector('#go');go.disabled=true;
    try{
      if(ctype==='user')await api('report',{pid:ref,kind,note:sh.querySelector('#rn').value,room:window.rid||null});
      else await api('report',{ctype,ref:ref,kind,note:sh.querySelector('#rn').value});
      sh.remove();toast('تم إرسال البلاغ، سيراجعه فريق Zaat Live');
    }catch(e){go.disabled=false;sh.querySelector('#e').textContent=e.message}
  };
};

// ---------- block helpers ----------
window.zlIsBlocked=uid=>!!(window.__blk&&window.__blk.has(+uid));
window.zlBlockUser=async function(uid,name){
  if(!uid)return;
  if(!confirm('حظر '+(name||'هذا المستخدم')+'؟ لن يظهر محتواه لك ولن يستطيع مراسلتك.'))return;
  try{
    await api('block',{pid:100000+uid});
    window.__blk=window.__blk||new Set();window.__blk.add(+uid);
    try{document.querySelectorAll('#chat .msg[data-u="'+uid+'"]').forEach(el=>el.remove())}catch(e){}
    toast('تم حظر '+(name||'المستخدم'));
  }catch(e){toast(e.message)}
};
window.zlUnblockUser=async function(uid){
  try{await api('block',{pid:100000+uid});if(window.__blk)window.__blk.delete(+uid);toast('تم إلغاء الحظر')}catch(e){toast(e.message)}
};

// ---------- message / moment action menu ----------
function actionMenu(title,sub,items){
  const old=document.getElementById('rpmenu');if(old)old.remove();
  const w=document.createElement('div');w.className='rpmenu';w.id='rpmenu';
  w.innerHTML=`<div class="rpm"><h4>${esc0(title)}</h4><div class="rps">${esc0(sub||'')}</div>
   ${items.map((it,i)=>`<button class="rp ${it.danger?'danger':''}" data-i="${i}">${esc0(it.label)}</button>`).join('')}
   <button class="rpx" data-x="1">إغلاق</button></div>`;
  document.body.appendChild(w);
  w.onclick=e=>{if(e.target===w)w.remove()};
  w.querySelector('[data-x]').onclick=()=>w.remove();
  w.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const it=items[+b.dataset.i];w.remove();try{it.run()}catch(e){}});
}
function msgMenu(uid,mid,text,name){
  const items=[];
  if(mid)items.push({label:'الإبلاغ عن الرسالة',run:()=>window.zlReport('message',mid,(name||'')+': '+(text||'').slice(0,60))});
  if(uid&&me&&uid!==me.id){
    if(window.zlIsBlocked(uid))items.push({label:'إلغاء حظر '+(name||''),run:()=>window.zlUnblockUser(uid)});
    else items.push({label:'حظر '+(name||'المستخدم'),danger:true,run:()=>window.zlBlockUser(uid,name)});
    items.push({label:'عرض الملف الشخصي',run:()=>{try{userCard(uid)}catch(e){}}});
  }
  actionMenu('خيارات الرسالة',name||'',items);
}

// long-press (or right-click) on a chat message
(function(){
 let tmr=null,el0=null,moved=false;
 const start=e=>{
   const el=e.target.closest&&e.target.closest('#chat .msg[data-mid]');
   if(!el)return;
   el0=el;moved=false;
   tmr=setTimeout(()=>{
     tmr=null;
     if(moved||!el.isConnected)return;
     const uid=+(el.dataset.u||0),mid=+(el.dataset.mid||0);
     const name=(el.querySelector('.mname b')||el.querySelector('.mname')||{}).textContent||'';
     const body=(el.querySelector('.bb')||{}).textContent||'';
     msgMenu(uid,mid,body.trim(),name.trim());
   },480);
 };
 const cancel=()=>{if(tmr){clearTimeout(tmr);tmr=null}};
 document.addEventListener('pointerdown',start,true);
 document.addEventListener('pointermove',()=>{moved=true;cancel()},true);
 document.addEventListener('pointerup',cancel,true);
 document.addEventListener('pointercancel',cancel,true);
 document.addEventListener('contextmenu',e=>{
   const el=e.target.closest&&e.target.closest('#chat .msg[data-mid]');
   if(!el)return;
   e.preventDefault();
   const uid=+(el.dataset.u||0),mid=+(el.dataset.mid||0);
   const name=(el.querySelector('.mname b')||el.querySelector('.mname')||{}).textContent||'';
   const body=(el.querySelector('.bb')||{}).textContent||'';
   msgMenu(uid,mid,body.trim(),name.trim());
 });
})();

// long-press on a moment card
(function(){
 let tmr=null;
 const pick=e=>e.target.closest&&e.target.closest('.mom[data-m]');
 document.addEventListener('pointerdown',e=>{
   const el=pick(e);if(!el)return;
   const id=+el.dataset.m;if(!id)return;
   tmr=setTimeout(()=>{
     tmr=null;if(!el.isConnected)return;
     const name=(el.querySelector('.mi b')||{}).textContent||'';
     const body=(el.querySelector('.mtxt')||el.querySelector('.mbd')||{}).textContent||'';
     const items=[{label:'الإبلاغ عن اللحظة',run:()=>window.zlReport('moment',id,(name||'')+': '+(body||'').slice(0,60))}];
     actionMenu('خيارات اللحظة',name,items);
   },480);
 },true);
 ['pointerup','pointermove','pointercancel'].forEach(ev=>document.addEventListener(ev,()=>{if(tmr){clearTimeout(tmr);tmr=null}},true));
})();

// ---------- report a room (button in the room header) ----------
(function(){
  const ICON='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 3v18M6 4.5h9l-1.2 3 1.2 3H6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  const addBtn=()=>{
    const h=document.querySelector('.rhead:not(.rhDateOnly) .rh1');
    if(!h||document.getElementById('rmrep'))return;
    const b=document.createElement('button');
    b.className='cupbtn';b.id='rmrep';b.setAttribute('aria-label','الإبلاغ عن الغرفة');b.innerHTML=ICON;
    b.onclick=()=>{
      const rid2=window.__roomId||window.rid||rid;
      const title=(document.querySelector('.rt b')||{}).textContent||'';
      if(!rid2)return;
      window.zlReport('room',+rid2,title);
    };
    const sh=h.querySelector('#shr');
    if(sh)sh.insertAdjacentHTML('beforebegin','');sh?sh.parentNode.insertBefore(b,sh):h.appendChild(b);
  };
  const oe=window.enter;
  if(typeof oe==='function')window.enter=async function(){const r=await oe.apply(this,arguments);setTimeout(addBtn,300);return r};
  setInterval(addBtn,1500);
})();

// ---------- blocked content filter (used by app.js when rendering chat) ----------
window.zlHidden=uid=>window.zlIsBlocked(uid);

// ---------- refresh the blocked set ----------
window.zlLoadBlocks=async function(){
  try{const l=await api('blocks');window.__blk=new Set((l||[]).map(x=>+x.b))}catch(e){window.__blk=window.__blk||new Set()}
  return window.__blk;
};
})();
