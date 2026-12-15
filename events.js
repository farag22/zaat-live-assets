// ---- events center: one place for daily activities with live progress ----
(function(){
const EVC={
 checkin:'<svg viewBox="0 0 48 48"><rect x="8" y="10" width="32" height="30" rx="5" fill="#1f1050" stroke="#fbbf24" stroke-width="2.5"/><path d="M8 18h32" stroke="#fbbf24" stroke-width="2.5"/><path d="M16 27l5 5 11-12" fill="none" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 tasks:'<svg viewBox="0 0 48 48"><rect x="10" y="6" width="28" height="36" rx="5" fill="#1f1050" stroke="#7dd3fc" stroke-width="2.5"/><path d="M17 16l3 3 6-6M17 26l3 3 6-6M17 36l3 3 6-6" fill="none" stroke="#7dd3fc" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 invite:'<svg viewBox="0 0 48 48"><path d="M6 24L42 8 30 40l-8-12z" fill="#86efac" stroke="#15803d" stroke-width="2" stroke-linejoin="round"/><path d="M22 28L42 8" stroke="#15803d" stroke-width="2"/></svg>',
 top:'<svg viewBox="0 0 48 48"><path d="M14 6h20v12c0 8-4 12-10 12S14 26 14 18z" fill="#fbbf24" stroke="#b45309" stroke-width="2"/><path d="M14 10H6c0 8 3 11 8 12M34 10h8c0 8-3 11-8 12" fill="none" stroke="#fbbf24" stroke-width="3"/><rect x="20" y="32" width="8" height="6" fill="#d97706"/><rect x="15" y="38" width="18" height="5" rx="2" fill="#fbbf24"/></svg>'};
window.eventsScreen=async function(){setNav('me');if(window.scr!==undefined){scr='news';if(window.pushed)pushed()}
 const [tk,ck,iv,tp]=await Promise.all([api('tasks').catch(()=>null),api('checkin').catch(()=>null),api('invite').catch(()=>({count:0,earned:0})),api('top?p=week').catch(()=>[])]);
 const done=tk?tk.tasks.filter(t=>t.claimed).length:0,total=tk?tk.tasks.length:4,can=tk?tk.tasks.filter(t=>t.can).length:0;
 const rank=Array.isArray(tp)?tp.findIndex(x=>x.id===me.id):-1;
 const row=(k,t,d,btn,fn,badge)=>`<div class="evc"><span class="evi">${EVC[k]}</span><div class="evb"><b>${t}</b><div class="muted">${d}</div></div>${badge?`<span class="evn">${badge}</span>`:''}<button class="btn s" data-ev="${fn}">${btn}</button></div>`;
 app.innerHTML=`<div class="hbar"><span class="lg">مركز الفعاليات</span></div>
 <div class="evh"><b>فعاليات اليوم والأسبوع</b><span>أكمل الأنشطة اليومية واكسب عملات</span></div>
 ${row('checkin','الحضور اليومي',ck&&ck.claimed?`سجلت حضورك اليوم · سلسلة ${ck.streak} ${ck.streak===1?'يوم':'أيام'}`:'سجل حضورك اليوم واكسب حتى 200 عملة',ck&&ck.claimed?'تم':'تسجيل','ck',ck&&!ck.claimed?'جديد':'')}
 ${row('tasks','مهام اليوم',`${done}/${total} مهام مستلمة${can?' · '+can+' جاهزة للاستلام':''}`,'المهام','tk',can||'')}
 ${row('invite','دعوة الأصدقاء',`${nf(iv.count)} أصدقاء انضموا · كسبت ${nf(iv.earned)} عملة`,'ادعُ','iv','200+')}
 ${row('top','سباق الترتيب الأسبوعي',rank>=0?`مركزك #${rank+1} بـ ${nf(tp[rank].v)} هدية هذا الأسبوع`:'أرسل واستقبل الهدايا لتدخل الترتيب','الترتيب','tp','')}
 <div class="note" style="margin-top:14px">جوائز الفعاليات عملات داخل التطبيق فقط ولا تتحول لأموال حقيقية.</div>`;
 app.querySelectorAll('[data-ev]').forEach(b=>b.onclick=()=>({ck:()=>checkinSheet(),tk:()=>tasksScreen(),iv:()=>inviteScreen(),tp:()=>topScreen()})[b.dataset.ev]())};
(function(){const oh=window.home3;if(!oh)return;window.home3=async function(){const r=await oh.apply(this,arguments);try{const hb=document.querySelector('.hbar');if(hb&&document.querySelector('#fab')&&!hb.querySelector('#evb')){const b=document.createElement('button');b.id='evb';b.className='bellb';b.setAttribute('aria-label','الفعاليات');b.innerHTML='<svg class="ic" viewBox="0 0 24 24"><path d="M12 2l2.6 6.6L21 9.3l-5 4.4 1.5 6.8L12 16.9 6.5 20.5 8 13.7 3 9.3l6.4-.7z"/></svg>';b.onclick=eventsScreen;hb.insertBefore(b,hb.querySelector('.cchip'))}}catch(e){}return r}})();
})();

// Home header icons appear at once from the last known state (no waiting for the network).
(function(){let busy=0;const NB='<i class="nb" style="min-width:8px;width:8px;height:8px;padding:0"></i>';const rd=()=>{try{return JSON.parse(localStorage.zlHdr||'{}')}catch(e){return{}}};
 const mkb=(id,cls,lab,html,fn)=>{const b=document.createElement('button');if(id)b.id=id;b.className=cls;b.setAttribute('aria-label',lab);b.innerHTML=html;b.onclick=fn;return b};
 function inject(){if(busy)return;const hb=document.querySelector('#app .hbar');if(!hb||hb.querySelector('#ckb')||!hb.querySelector('.cchip')||!document.querySelector('#fab'))return;busy=1;try{
  const f=rd(),cc=hb.querySelector('.cchip');
  if(!hb.querySelector('.bellb')&&typeof topScreen==='function'){const b=mkb('','bellb','الترتيب',ic('podium'),()=>topScreen());b.id='nwb';hb.insertBefore(b,cc)}
  if(!hb.querySelector('.srchb')&&typeof searchSheet==='function'){const b=mkb('','bellb srchb','بحث',ic('search'),searchSheet);b.style.marginInlineStart='0';hb.insertBefore(b,hb.querySelector('.bellb')||cc)}
  if(typeof checkinSheet==='function')hb.insertBefore(mkb('ckb','bellb','الحضور اليومي',ic('gift')+(f.ck===0?'':NB),checkinSheet),cc);
  if(typeof tasksScreen==='function')hb.insertBefore(mkb('tkb','bellb','مهام اليوم',ic('trophy')+(f.tk?NB:''),tasksScreen),cc);
  if(typeof eventsScreen==='function'&&!hb.querySelector('#evb'))hb.insertBefore(mkb('evb','bellb','الفعاليات','<svg class="ic" viewBox="0 0 24 24"><path d="M12 2l2.6 6.6L21 9.3l-5 4.4 1.5 6.8L12 16.9 6.5 20.5 8 13.7 3 9.3l6.4-.7z"/></svg>',eventsScreen),cc);
  Promise.all([api('checkin').catch(()=>null),api('tasks').catch(()=>null),api('inbox').catch(()=>null)]).then(([c,t,ib])=>{const n={ck:c&&c.claimed?0:1,tk:t&&t.tasks&&t.tasks.some(x=>x.can)?1:0,nb:ib?(ib.n+ib.d):0};const nw=document.querySelector('#nav [data-n="news"]');if(nw){const d=nw.querySelector('.nbdg');if(n.nb){const t=n.nb>99?'99+':n.nb;if(d)d.textContent=t;else nw.insertAdjacentHTML('beforeend','<em class="nbdg">'+t+'</em>')}else if(d)d.remove()};localStorage.zlHdr=JSON.stringify(n);
   const set=(id,ic0,on)=>{const b=document.getElementById(id);if(!b)return;const d=b.querySelector('.nb');if(on&&!d)b.insertAdjacentHTML('beforeend',NB);if(!on&&d)d.remove()};set('ckb',0,!!n.ck);set('tkb',0,!!n.tk)});
 }catch(e){}busy=0}
 const a=document.getElementById('app');if(a)new MutationObserver(()=>{if(document.querySelector('#app .hbar'))inject()}).observe(a,{childList:true,subtree:true});
})();

;(function(){const og=window.playGift;if(typeof og==='function')window.playGift=function(m){if(localStorage.getItem('zlHideGift')==='1')return;return og.apply(this,arguments)};
const oe=window.playEnter2;if(typeof oe==='function')window.playEnter2=function(m){if(localStorage.getItem('zlHideVeh')==='1')return;return oe.apply(this,arguments)}})();
