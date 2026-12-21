// Zaat Live design layer: icons, original gift art, screens
const RLVL=[0,500,1500,3000,6000,12000,25000,50000,100000,200000];
const RLVN=['برونزي','فضي','ذهبي','بلاتيني','ماسي','أسطوري','ملكي','إمبراطوري','كوني','خالد'];
function ageOf(bd){if(!bd)return null;const b=new Date(String(bd).slice(0,10)+'T00:00:00'),n=new Date();if(isNaN(b))return null;let a=n.getFullYear()-b.getFullYear();const m=n.getMonth()-b.getMonth();if(m<0||(m===0&&n.getDate()<b.getDate()))a--;return a>=0?a:null}
const agePill=(a,g)=>a==null?'':`<span class="zlwbox"><span class="agc ${g==='female'?'f':'m'}" title="العمر"><span class="agn">${a}</span>${typeof gdB==='function'?gdB(g):''}</span></span>`;
const ageChip=(bd,g)=>agePill(ageOf(bd),g);
function rlvl(xp){xp=+xp||0;let i=0;while(i+1<RLVL.length&&xp>=RLVL[i+1])i++;return{lv:i+1,name:RLVN[i]||RLVN[RLVN.length-1],next:RLVL[i+1]!=null?RLVL[i+1]:null}}
function rlvB(xp){const l=rlvl(xp);return '<span class="rlvb">مستوى '+l.lv+' · '+l.name+'</span>'}
const BDGSVG={mic:'<svg viewBox="0 0 48 48"><rect x="18" y="6" width="12" height="20" rx="6" fill="#8b5cf6"/><path d="M12 20a12 12 0 0024 0M24 34v8M18 42h12" fill="none" stroke="#c4b5fd" stroke-width="3" stroke-linecap="round"/></svg>',owner:'<svg viewBox="0 0 48 48"><path d="M8 22L24 8l16 14v18H28V28h-8v12H8z" fill="#7dd3fc" stroke="#0ea5e9" stroke-width="2" stroke-linejoin="round"/></svg>',streak:'<svg viewBox="0 0 48 48"><rect x="8" y="10" width="32" height="30" rx="5" fill="#1f1050" stroke="#fbbf24" stroke-width="2.5"/><path d="M8 18h32" stroke="#fbbf24" stroke-width="2.5"/><path d="M16 27l5 5 11-12" fill="none" stroke="#4ade80" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',vip:'<svg viewBox="0 0 48 48"><path d="M6 14l8 7 10-12 10 12 8-7-4 22H10z" fill="#fbbf24" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/></svg>',invite:'<svg viewBox="0 0 48 48"><path d="M6 24L42 8 30 40l-8-12z" fill="#86efac" stroke="#15803d" stroke-width="2" stroke-linejoin="round"/><path d="M22 28L42 8" stroke="#15803d" stroke-width="2"/></svg>'};
function badgeArt(id){if((id==='first_gift'||id==='gen1'||id==='gen2')&&window.gsvg)return gsvg(id==='first_gift'?'rose':id==='gen1'?'box':'castle');return BDGSVG[id]||''}
async function inviteScreen(){setNav('me');let inf={count:0,done:0,earned:0,cfg:{on:true,inviter:250,invitee:100,minCoins:500,cap:20}};try{inf=await api('invite')}catch(e){}
 const link=location.origin+'/?inv='+me.id,c=inf.cfg;
 app.innerHTML=`<div class="hbar"><span class="lg">دعوة الأصدقاء</span></div><div class="card" style="display:block;text-align:center"><div style="display:flex;justify-content:center;margin:8px 0"><span style="width:64px;height:64px;display:inline-block">${BDGSVG.invite}</span></div><b style="font-size:18px">ادعُ أصدقاءك واكسبوا معاً</b>${c.on?`<div class="muted" style="margin:8px 0 14px;line-height:1.7">عندما يسجل صديقك من رابطك ويشحن أول مرة (${nf(c.minCoins)} عملة أو أكثر) تحصل أنت على <b style="color:var(--gold)">${nf(c.inviter)} عملة</b>${c.invitee?` وهو يحصل على <b style="color:var(--gold)">${nf(c.invitee)} عملة</b> إضافية`:''}</div>`:`<div class="muted" style="margin:8px 0 14px">مكافآت الدعوة متوقفة مؤقتًا</div>`}
 <div class="stats fs"><div class="stat"><b>${nf(inf.count)}</b><span>أصدقاء انضموا</span></div><div class="stat"><b>${nf(inf.done||0)}</b><span>أتموا أول شحن</span></div><div class="stat"><b>${nf(inf.earned)}</b><span>عملات كسبتها</span></div></div>
 <div class="invl">${esc(link)}</div><button class="btn" id="ic1" style="width:100%;margin-bottom:8px">نسخ رابط الدعوة</button><button class="btn g" id="ic2" style="width:100%">مشاركة عبر واتساب</button>${c.on?`<div class="muted" style="margin-top:10px;font-size:12px">الحد الأقصى ${nf(c.cap)} صديقًا مكافأً لكل حساب</div>`:''}</div>`;
 $('#ic1').onclick=()=>{try{navigator.clipboard.writeText(link)}catch(e){}toast('تم نسخ الرابط')};
 $('#ic2').onclick=()=>open('https://wa.me/?text='+encodeURIComponent('تعال جرّب Zaat Live وسجّل من رابطي: '+link),'_blank')}
const P=d=>`<svg class="ic" viewBox="0 0 24 24">${d}</svg>`;
const IC={
 flag:'<path d="M6 3v18M6 4.5h9l-1.2 3 1.2 3H6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>',
edit:'<path d="M4 20h4l10-10-4-4L4 16v4z"/><path d="M13 7l4 4"/>',
home:'<path d="M3 11l9-8 9 8v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z"/>',
trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 01-10 0zM17 5h3v2a3 3 0 01-3 3M7 5H4v2a3 3 0 003 3"/>',
wallet:'<path d="M3 7a2 2 0 012-2h13v4M3 7v11a2 2 0 002 2h15a1 1 0 001-1v-9a1 1 0 00-1-1H5a2 2 0 01-2-2z"/><circle cx="17" cy="14.5" r="1.2"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
mic:'<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
micoff:'<path d="M3 3l18 18M9 9v2a3 3 0 005 2.1M15 9V6a3 3 0 00-5.9-.8M5 11a7 7 0 0011.2 5.6M19 11a7 7 0 01-.6 2.8M12 18v3"/>',
gift:'<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8M12 8v12M12 8S10 3 7.5 4.5 8 8 12 8zm0 0s2-5 4.5-3.5S16 8 12 8z"/>',
dots:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',
plus:'<path d="M12 5v14M5 12h14"/>',
back:'<path d="M9 5l7 7-7 7"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.6 3-6 7-6s7 2.4 7 6M16 4.5a3.5 3.5 0 010 7M19 20c0-2.4-1.2-4.3-3-5.2"/>',
game:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 10v5M4.5 12.5h5M16 11.5h.01M18.5 14h.01"/>',
palette:'<path d="M12 3a9 9 0 100 18c1.5 0 2-1 1.5-2-.6-1.2.2-2.5 1.6-2.5H17a4 4 0 004-4c0-5-4-9.5-9-9.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
note:'<path d="M9 18V5l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/>',
share:'<circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="5" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.2 10.7l7.6-4.4M8.2 13.3l7.6 4.4"/>',
hand:'<path d="M8 21v-8a1.6 1.6 0 013 0V7a1.6 1.6 0 013 0v5a1.6 1.6 0 013 0v1a1.6 1.6 0 013 0v3a6 6 0 01-6 6h-1c-2.5 0-4-1-5-3l-2-3.5a1.5 1.5 0 012.5-1.5z"/>',
out:'<path d="M15 4h4a1 1 0 011 1v14a1 1 0 01-1 1h-4M10 17l5-5-5-5M15 12H4"/>',
camera:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"/><circle cx="12" cy="13.5" r="3.5"/>'};
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24">${IC[n]}</svg>`;
IC.img='<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M3 17l5-4 4 3 4-4 5 5"/>';
IC.sofa='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11V8a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3"/><path d="M3 13a2 2 0 0 1 4 0v1h10v-1a2 2 0 0 1 4 0v2a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-2z"/><path d="M6 18v2M18 18v2"/></svg>';
IC.clock='<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>';
IC.play='<path d="M7 4.5l13 7.5-13 7.5z"/>';
IC.pause='<path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z"/>';
IC.trash='<path d="M4 7h16M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M6.5 7l1 13a1 1 0 001 1h7a1 1 0 001-1l1-13"/>';
IC.spk='<path d="M4 10v4h3l5 4V6l-5 4H4z"/><path d="M15.5 9a4 4 0 010 6M18 6.5a8 8 0 010 11"/>';
IC.topic='<path d="M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H9l-5 4V6a1 1 0 011-1z"/><path d="M8 9.5h8M8 12.5h5"/>';
const COIN=`<svg class="coin" viewBox="0 0 32 32"><defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#f59e0b"/></linearGradient></defs><circle cx="16" cy="16" r="14" fill="url(#cg)" stroke="#b45309" stroke-width="2"/><circle cx="16" cy="16" r="9.5" fill="none" stroke="#b45309" stroke-opacity=".5" stroke-width="1.6"/><path d="M12 12.5h8l-8 7h8" fill="none" stroke="#92400e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const CROWN=`<svg class="crn" viewBox="0 0 24 24"><path d="M3 18L4.5 7l5 5L12 4l2.5 8 5-5L21 18z" fill="#fbbf24" stroke="#b45309" stroke-width="1.2" stroke-linejoin="round"/></svg>`;
const MODB=`<svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="#38bdf8" stroke="#075985" stroke-width="1.3" stroke-linejoin="round"/><path d="M12 6.6l1.6 3.2 3.5.5-2.5 2.5.6 3.5-3.2-1.7-3.2 1.7.6-3.5-2.5-2.5 3.5-.5z" fill="#fff"/></svg>`;
// original gift art
const GART={
rose:`<defs><radialGradient id="g_r" cx=".4" cy=".35"><stop offset="0" stop-color="#fb7185"/><stop offset="1" stop-color="#be123c"/></radialGradient></defs><path d="M32 34v24" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/><path d="M32 50c-9 0-14-5-15-11 8 0 14 4 15 11z" fill="#22c55e"/><path d="M32 46c8 0 12-4 13-9-7 0-12 3-13 9z" fill="#16a34a"/><circle cx="32" cy="22" r="16" fill="url(#g_r)"/><path d="M32 8c-6 3-9 9-6 14 3 4 9 4 11 0 2-4-2-8-5-8" fill="none" stroke="#9f1239" stroke-width="2.2" stroke-linecap="round"/><path d="M20 20c2 7 8 11 15 10" fill="none" stroke="#fecdd3" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"/>`,
heart:`<defs><linearGradient id="g_h" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fb7185"/><stop offset="1" stop-color="#be185d"/></linearGradient></defs><path d="M32 57C10 42 5 26 14 16c7-7 16-3 18 4 2-7 11-11 18-4 9 10 4 26-18 41z" fill="url(#g_h)"/><ellipse cx="20" cy="22" rx="5" ry="3.2" transform="rotate(-35 20 22)" fill="#fff" fill-opacity=".55"/>`,
coffee:`<defs><linearGradient id="g_c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cbd5e1"/></linearGradient></defs><path d="M24 8c-3 4 3 6 0 10M33 6c-3 4 3 6 0 12M42 8c-3 4 3 6 0 10" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2.4" stroke-linecap="round"/><path d="M12 24h34v14a14 14 0 01-14 14h-6A14 14 0 0112 38z" fill="url(#g_c)"/><path d="M46 28h4a6 6 0 010 14h-5" fill="none" stroke="#e2e8f0" stroke-width="4.5"/><ellipse cx="29" cy="24" rx="17" ry="3.5" fill="#7c4a24"/><ellipse cx="32" cy="57" rx="22" ry="3.5" fill="#94a3b8"/>`,
crown:`<defs><linearGradient id="g_k" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#d97706"/></linearGradient></defs><path d="M7 50L10 18l15 15 7-21 7 21 15-15 3 32z" fill="url(#g_k)" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/><rect x="7" y="48" width="50" height="8" rx="3" fill="#f59e0b" stroke="#b45309" stroke-width="2"/><circle cx="32" cy="40" r="4.5" fill="#ef4444"/><circle cx="19" cy="42" r="3" fill="#38bdf8"/><circle cx="45" cy="42" r="3" fill="#22c55e"/><circle cx="10" cy="16" r="3" fill="#fde68a"/><circle cx="32" cy="10" r="3" fill="#fde68a"/><circle cx="54" cy="16" r="3" fill="#fde68a"/>`,
car:`<defs><linearGradient id="g_a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f43f5e"/><stop offset="1" stop-color="#9f1239"/></linearGradient></defs><path d="M4 42c0-4 2-6 6-7l10-3 10-9c2-2 4-3 7-3h8c4 0 6 2 8 5l6 8c3 1 5 3 5 7v4H4z" fill="url(#g_a)"/><path d="M26 25l-8 8h16V23zM38 23v10h15l-5-8c-1-1-3-2-5-2z" fill="#bae6fd" fill-opacity=".9"/><path d="M4 46h56v3H4z" fill="#7f1d1d"/><circle cx="17" cy="48" r="8" fill="#1e293b"/><circle cx="17" cy="48" r="3.5" fill="#cbd5e1"/><circle cx="47" cy="48" r="8" fill="#1e293b"/><circle cx="47" cy="48" r="3.5" fill="#cbd5e1"/><rect x="57" y="39" width="5" height="3" rx="1.5" fill="#fde047"/>`,
rocket:`<defs><linearGradient id="g_o" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e2e8f0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs><path d="M32 60c-5-4-6-9-5-14h10c1 5 0 10-5 14z" fill="#fb923c"/><path d="M32 58c-2-2.5-3-5-2.5-8h5c.5 3-.5 5.5-2.5 8z" fill="#fde047"/><path d="M32 3c9 7 12 17 10 36H22C20 20 23 10 32 3z" fill="url(#g_o)"/><circle cx="32" cy="23" r="6" fill="#38bdf8" stroke="#475569" stroke-width="2.5"/><path d="M22 32L12 44l10-2zM42 32l10 12-10-2z" fill="#ef4444"/><path d="M26 39h12l-1 7H27z" fill="#ef4444"/>`,
castle:`<defs><linearGradient id="g_t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4b5fd"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs><path d="M6 58V24h10v-4h-3v-4h4v4h4v-4h4v4h-3v4h10v-8h-3v-4h4v4h4v-4h4v4h-3v8h10v-4h-3v-4h4v4h4v-4h4v4h-3v4h10v34z" transform="translate(-1 0) scale(.98 1)" fill="url(#g_t)" stroke="#5b21b6" stroke-width="1.5"/><path d="M26 58V44a6 6 0 0112 0v14z" fill="#3b0764"/><rect x="11" y="32" width="5" height="8" rx="2.5" fill="#fde68a"/><rect x="48" y="32" width="5" height="8" rx="2.5" fill="#fde68a"/><path d="M32 4v12" stroke="#78350f" stroke-width="2"/><path d="M32 4l10 3-10 3z" fill="#f43f5e"/>`,
balloon:`<path d="M22 34c-1 8-2 14-5 22M34 36c0 8 0 14 1 22M44 34c2 8 4 14 7 22" stroke="#94a3b8" stroke-width="1.8" fill="none"/><ellipse cx="21" cy="24" rx="11" ry="13" fill="#f43f5e"/><ellipse cx="43" cy="24" rx="11" ry="13" fill="#8b5cf6"/><ellipse cx="32" cy="17" rx="11" ry="13" fill="#fbbf24"/><path d="M18 36l3 4 3-4zM40 36l3 4 3-4zM29 29l3 4 3-4z" fill="#64748b"/><ellipse cx="17.5" cy="19" rx="3" ry="4.5" fill="#fff" fill-opacity=".45"/><ellipse cx="28.5" cy="12" rx="3" ry="4.5" fill="#fff" fill-opacity=".45"/>`,
cake:`<ellipse cx="32" cy="57" rx="24" ry="3.5" fill="#94a3b8"/><rect x="12" y="38" width="40" height="17" rx="4" fill="#fda4af"/><rect x="12" y="38" width="40" height="6" rx="3" fill="#fff1f2"/><rect x="17" y="24" width="30" height="15" rx="4" fill="#fbbf24"/><rect x="17" y="24" width="30" height="5" rx="2.5" fill="#fef3c7"/><path d="M17 29c3 4 4-2 7 2s4-2 7 2 4-2 7 2 4-2 6 1" stroke="#fff1f2" stroke-width="2.5" fill="none"/><rect x="30.5" y="12" width="3" height="12" rx="1.5" fill="#38bdf8"/><ellipse cx="32" cy="10" rx="2.5" ry="3.5" fill="#fb923c"/><ellipse cx="32" cy="10.5" rx="1.2" ry="1.8" fill="#fde047"/>`,
box:`<rect x="12" y="26" width="40" height="28" rx="5" fill="#8b5cf6"/><rect x="12" y="26" width="40" height="28" rx="5" fill="none" stroke="#6d28d9" stroke-width="2"/><rect x="9" y="18" width="46" height="11" rx="3.5" fill="#a78bfa" stroke="#6d28d9" stroke-width="2"/><rect x="28.5" y="18" width="7" height="36" fill="#fbbf24"/><path d="M32 18c-9-11-17-3-9 1zM32 18c9-11 17-3 9 1z" fill="#fbbf24" stroke="#d97706" stroke-width="1.5"/><circle cx="20" cy="40" r="2" fill="#c4b5fd"/><circle cx="44" cy="46" r="2" fill="#c4b5fd"/>`,
firework:`<path d="M14 56L26 30" stroke="#b45309" stroke-width="4" stroke-linecap="round"/><path d="M26 30l-4-6 7 2z" fill="#ef4444"/><circle cx="40" cy="18" r="3" fill="#fbbf24"/><path d="M40 6v5M40 25v5M28 18h5M47 18h5M31.5 9.5l3.5 3.5M45 23l3.5 3.5M48.5 9.5L45 13M35 23l-3.5 3.5" stroke="#fbbf24" stroke-width="2.5" stroke-linecap="round"/><circle cx="52" cy="34" r="2.2" fill="#38bdf8"/><path d="M52 27v3M52 38v3M45 34h3M56 34h3" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/><circle cx="20" cy="14" r="2" fill="#f472b6"/><path d="M20 8v2.5M20 17.5V20M14 14h2.5M23.5 14H26" stroke="#f472b6" stroke-width="2" stroke-linecap="round"/>`,
ring:`<path d="M32 6l8 7-8 9-8-9z" fill="#7dd3fc" stroke="#0284c7" stroke-width="2" stroke-linejoin="round"/><path d="M32 6v16M24 13h16" stroke="#e0f2fe" stroke-width="1.5"/><circle cx="32" cy="38" r="17" fill="none" stroke="#fbbf24" stroke-width="6"/><circle cx="32" cy="38" r="17" fill="none" stroke="#fde68a" stroke-width="2"/><ellipse cx="25" cy="30" rx="4" ry="2.5" transform="rotate(-40 25 30)" fill="#fff" fill-opacity=".7"/>`,
ball:`<circle cx="32" cy="32" r="24" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/><path d="M32 22l9.5 7-3.6 11h-11.8L22.5 29z" fill="#1e293b"/><path d="M32 22V10M41.5 29l12-4M37.9 40l7 10M26.1 40l-7 10M22.5 29l-12-4" stroke="#334155" stroke-width="2.5"/><circle cx="32" cy="10" r="3.2" fill="#1e293b"/><circle cx="53" cy="25" r="3.2" fill="#1e293b"/><circle cx="45" cy="50" r="3.2" fill="#1e293b"/><circle cx="19" cy="50" r="3.2" fill="#1e293b"/><circle cx="11" cy="25" r="3.2" fill="#1e293b"/>`,
whistle:`<path d="M8 30h28l14-8v20a14 14 0 01-28 0z" fill="#fbbf24" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/><circle cx="36" cy="42" r="7" fill="#fff7ed" stroke="#b45309" stroke-width="2.5"/><circle cx="36" cy="42" r="2.5" fill="#b45309"/><rect x="8" y="27" width="8" height="7" rx="2" fill="#d97706"/>`,
boots:`<path d="M22 8h12v22l14 8c4 2 6 5 6 9v3H22z" fill="#fbbf24" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/><path d="M22 18h12M22 26h15" stroke="#b45309" stroke-width="2.5"/><path d="M28 50v6M36 50v6M44 50v6" stroke="#92400e" stroke-width="3" stroke-linecap="round"/><path d="M25 12h6" stroke="#fff7ed" stroke-width="2.5" stroke-linecap="round"/>`,
cup:`<path d="M16 8h32v12c0 10-7 18-16 18S16 30 16 20z" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/><path d="M16 12H6c0 10 4 16 12 18M48 12h10c0 10-4 16-12 18" fill="none" stroke="#f59e0b" stroke-width="4.5"/><rect x="26" y="38" width="12" height="9" fill="#f59e0b"/><rect x="17" y="47" width="30" height="9" rx="3" fill="#b45309"/><circle cx="32" cy="20" r="5" fill="#fde68a"/><path d="M32 16.5l1 2.2 2.4.2-1.8 1.6.6 2.3-2.2-1.3-2.2 1.3.6-2.3-1.8-1.6 2.4-.2z" fill="#b45309"/>`,
stadium:`<ellipse cx="32" cy="30" rx="27" ry="16" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/><ellipse cx="32" cy="30" rx="17" ry="9.5" fill="#22c55e" stroke="#f8fafc" stroke-width="2"/><path d="M15 30h34M32 20.5v19" stroke="#f8fafc" stroke-width="2"/><circle cx="32" cy="30" r="3.5" fill="none" stroke="#f8fafc" stroke-width="2"/><path d="M5 30c0 12 12 22 27 22s27-10 27-22" fill="#334155" stroke="#1e293b" stroke-width="2.5"/><path d="M12 44l4-3M24 49l3-4M40 49l-3-4M52 44l-4-3" stroke="#475569" stroke-width="2.5"/>`,
c_eg:`<rect x="8" y="12" width="48" height="40" rx="6" fill="#fff" stroke="#475569" stroke-width="2"/><path d="M8 18a6 6 0 016-6h36a6 6 0 016 6v7.3H8z" fill="#ce1126"/><path d="M8 38.7h48V46a6 6 0 01-6 6H14a6 6 0 01-6-6z" fill="#000"/><rect x="8" y="25.3" width="48" height="13.4" fill="#fff"/><circle cx="32" cy="32" r="4.5" fill="#c09300"/>`,
c_ae:`<rect x="8" y="12" width="48" height="40" rx="6" fill="#fff" stroke="#475569" stroke-width="2"/><path d="M14 12h8v40h-8a6 6 0 01-6-6V18a6 6 0 016-6z" fill="#ce1126"/><path d="M22 12h28a6 6 0 016 6v7.3H22z" fill="#006c35"/><path d="M22 25.3h34v13.4H22z" fill="#fff"/><path d="M22 38.7h34V46a6 6 0 01-6 6H22z" fill="#000"/>`,
c_ma:`<rect x="8" y="12" width="48" height="40" rx="6" fill="#c1272d" stroke="#7f1d1d" stroke-width="2"/><path d="M32 22l3.5 10.5h11L41.5 39l2.5 8-12-7.5L20 47l2.5-8-5-6.5h11z" fill="none" stroke="#006233" stroke-width="2.5" stroke-linejoin="round"/>`,
c_jo:`<rect x="8" y="12" width="48" height="40" rx="6" fill="#fff" stroke="#475569" stroke-width="2"/><path d="M8 18a6 6 0 016-6h36a6 6 0 016 6v7.3H8z" fill="#000"/><path d="M8 38.7h48V46a6 6 0 01-6 6H14a6 6 0 01-6-6z" fill="#006c35"/><path d="M8 12l18 20L8 52z" fill="#ce1126"/><path d="M11.5 28.5l1.2 2.6 2.8.2-2.1 1.9.7 2.7-2.6-1.5-2.5 1.5.7-2.7-2.1-1.9 2.8-.2z" fill="#fff"/>`,
clover:`<path d="M32 34c0 8-2 14-6 20" stroke="#14532d" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="24" cy="26" r="9" fill="#22c55e" stroke="#14532d" stroke-width="2"/><circle cx="40" cy="26" r="9" fill="#22c55e" stroke="#14532d" stroke-width="2"/><circle cx="24" cy="38" r="9" fill="#16a34a" stroke="#14532d" stroke-width="2"/><circle cx="40" cy="38" r="9" fill="#16a34a" stroke="#14532d" stroke-width="2"/><circle cx="32" cy="20" r="2.5" fill="#a7f3d0"/>`,
lstar:`<path d="M32 6l7.5 16 17.5 2-13 11.5 3.5 17L32 43l-15.5 9.5 3.5-17L7 24l17.5-2z" fill="#fbbf24" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/><path d="M32 14l4.5 10 11 1.5-8 7.5 2 10.5-9.5-5.5-9.5 5.5 2-10.5-8-7.5 11-1.5z" fill="#fde68a"/><path d="M12 8l1.5 3.5L17 13l-3.5 1.5L12 18l-1.5-3.5L7 13l3.5-1.5zM53 44l1.2 2.8 2.8 1.2-2.8 1.2L53 52l-1.2-2.8L49 48l2.8-1.2z" fill="#fde68a"/>`,
v_jet:`<path d="M6 40l20-4 26-20c3-2 7 0 6 4l-4 8 8 2-6 6-4 14c-1 3-5 3-6 0l-6-12-14 8-4 8-4-2 2-10z" fill="#e2e8f0" stroke="#64748b" stroke-width="2" stroke-linejoin="round"/><path d="M26 36l14-16" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/><circle cx="44" cy="24" r="3" fill="#38bdf8"/>`,
v_yacht:`<path d="M6 44h52c-2 7-8 12-16 12H22c-8 0-14-5-16-12z" fill="#f8fafc" stroke="#64748b" stroke-width="2.5" stroke-linejoin="round"/><path d="M14 44v-8h28v8" fill="#bae6fd" stroke="#64748b" stroke-width="2.5"/><rect x="24" y="24" width="16" height="12" rx="2" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/><path d="M32 24v-10l10 6" fill="none" stroke="#64748b" stroke-width="2.5"/><circle cx="20" cy="40" r="2" fill="#0ea5e9"/><circle cx="30" cy="40" r="2" fill="#0ea5e9"/><circle cx="40" cy="40" r="2" fill="#0ea5e9"/><path d="M4 58c6-3 10 3 16 0s10 3 16 0 10 3 16 0" stroke="#38bdf8" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
v_dragon:`<path d="M12 50c-2-14 6-22 14-24l-2-6 6 3 3-7 3 7 7-3-2 7c8 4 11 12 9 22l-6 4-4-6-4 8-4-8-4 8-4-8-6 6z" fill="#7c3aed" stroke="#4c1d95" stroke-width="2.5" stroke-linejoin="round"/><circle cx="26" cy="30" r="3" fill="#fde047"/><circle cx="40" cy="30" r="3" fill="#fde047"/><circle cx="26" cy="30" r="1.2" fill="#1e1b4b"/><circle cx="40" cy="30" r="1.2" fill="#1e1b4b"/><path d="M28 42l4 3 4-3" fill="none" stroke="#fde047" stroke-width="2.5" stroke-linecap="round"/><path d="M12 50l-4 4M52 50l4 4" stroke="#4c1d95" stroke-width="3" stroke-linecap="round"/>`,
v_planet:`<circle cx="32" cy="32" r="17" fill="#8b5cf6" stroke="#6d28d9" stroke-width="2.5"/><path d="M19 26c4 3 9 5 13 5s9-2 13-5" stroke="#c4b5fd" stroke-width="2.5" fill="none"/><ellipse cx="32" cy="32" rx="27" ry="7" transform="rotate(-18 32 32)" fill="none" stroke="#fbbf24" stroke-width="3.5"/><circle cx="52" cy="16" r="4" fill="#fbbf24"/><circle cx="14" cy="48" r="2.5" fill="#38bdf8"/>`,
custom:`<path d="M32 54C12 41 7 27 15 18c6-6 14-3 17 3 3-6 11-9 17-3 8 9 3 23-17 36z" fill="#f472b6" stroke="#be185d" stroke-width="2.5"/><path d="M32 20v34" stroke="#fde68a" stroke-width="4"/><path d="M32 20c-8-9-14-2-7 1zM32 20c8-9 14-2 7 1z" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/><ellipse cx="22" cy="24" rx="4" ry="2.5" transform="rotate(-35 22 24)" fill="#fff" fill-opacity=".6"/>`,
fb_lucky:`<circle cx="32" cy="30" r="20" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/><path d="M32 20l8 6-3 9h-10l-3-9z" fill="#fff7ed"/><path d="M32 20v-6M40 26l6-3M37 35l6 5M27 35l-6 5M24 26l-6-3" stroke="#b45309" stroke-width="2"/><path d="M32 4v4M14 10l2.5 2.5M50 10l-2.5 2.5M6 30h5M53 30h5" stroke="#fde047" stroke-width="3" stroke-linecap="round"/><path d="M14 52c10 6 26 6 36 0" stroke="#22c55e" stroke-width="4" stroke-linecap="round"/>`};
const gsvg=(id,cls='gs')=>GART[id]?`<svg class="${cls}" viewBox="0 0 64 64">${GART[id]}</svg>`:'';
const GIFTIMG={v_whale:1,v_lion:1,rose:1,car:1,rocket:1,castle:1,crown:1,lion:1,heart:1,coffee:1,clover:1,lstar:1,balloon:1,cake:1,box:1,firework:1,ring:1,ball:1,whistle:1,boots:1,cup:1,stadium:1,c_eg:1,c_ae:1,c_ma:1,c_jo:1,c_sa:1,c_kw:1,c_qa:1,c_dz:1,c_ps:1,c_sd:1,c_tn:1,c_lb:1,c_ye:1,c_om:1,c_bh:1,c_ly:1,c_iq:1,bqt:1,teddy:1,shoe:1,prfm:1,watch:1,falcon:1,lntr:1,trsr:1,gcoin:1,carpet:1,v_jet:1,v_yacht:1,v_dragon:1,v_planet:1,v_throne:1,v_phoenix:1,v_jewels:1,v_goldrain:1};
const GIFTMEGA={car:1,lion:1,rocket:1,castle:1,crown:1};
const LKG=g=>g==='lion'||g==='falcon'||g==='car';const giftMedia=id=>{try{const g=(typeof CFG!=='undefined'&&CFG&&CFG.gifts||[]).find(x=>x.id===id);return g||{}}catch(e){return{}}};const giftArt=(id,cls='gs')=>{const g=giftMedia(id),v=g.thv?'?v='+encodeURIComponent(g.thv):'';return g.th?`<img class="${cls} giftimg" src="/gmedia/${id}/th.webp${v}" alt="" decoding="async" onerror="this.outerHTML=gsvg('${id}','${cls}')">`:GIFTIMG[id]?`<img class="${cls} giftimg" src="https://farag22.github.io/zaat-live-assets/art/gifts/th/${id}.webp" alt="" decoding="async" onerror="this.outerHTML=gsvg('${id}','${cls}')">`:gsvg(id,cls)};
const giftFull=(id,cls='ga')=>GIFTIMG[id]?`<img class="${cls} giftimg" src="https://farag22.github.io/zaat-live-assets/art/gifts/${id}.webp" alt="" decoding="async">`:gsvg(id,cls);
const ANIMGIF={castle:1,lion:1,rocket:1,car:1,v_throne:1,v_dragon:1,v_jet:1,v_yacht:1,v_planet:1,v_phoenix:1,v_jewels:1,v_goldrain:1,v_whale:1,v_lion:1,rose:1,heart:1,coffee:1,crown:1,balloon:1,cake:1,box:1,firework:1,ring:1,ball:1,whistle:1,boots:1,cup:1,stadium:1,clover:1,lstar:1,c_eg:1,c_ae:1,c_ma:1,c_jo:1,c_sa:1,c_kw:1,c_qa:1,c_dz:1,c_ps:1,c_sd:1,c_tn:1,c_lb:1,c_ye:1,c_om:1,c_bh:1,c_ly:1,c_iq:1,bqt:1,teddy:1,shoe:1,prfm:1,watch:1,falcon:1,lntr:1,trsr:1,gcoin:1,carpet:1};const VWEBM=(()=>{try{const v=document.createElement('video');return !!(v.canPlayType&&v.canPlayType('video/webm; codecs="vp9"'))}catch(e){return false}})();const giftAnimEl=id=>{const gm=giftMedia(id);return gm.wm&&VWEBM&&!document.body.classList.contains('lowgfx')?`<video class="ga giftimg" src="/gmedia/${id}.webm" autoplay muted playsinline></video>`:gm.anim?`<img class="ga giftimg" src="/gmedia/${id}.webp" alt="" decoding="async">`:null};
const giftAnim=(id,cls='ga')=>giftMedia(id).anim?`<img class="${cls} giftimg" src="/gmedia/${id}.webp" alt="" decoding="async">`:ANIMGIF[id]?`<img class="${cls} giftimg" src="https://farag22.github.io/zaat-live-assets/art/gifts/anim/${id}.webp" alt="" decoding="async">`:null;
const ROOMART=['<path d="M8 28a4 4 0 014-4h2l4-6h12l4 6h2a4 4 0 014 4v14a4 4 0 01-4 4H12a4 4 0 01-4-4z" fill="none"/><rect x="21" y="8" width="14" height="24" rx="7" fill="#fff" fill-opacity=".9"/><path d="M12 28a16 16 0 0032 0M28 44v8" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'];
const FLAGISO={'مصر':'eg','السعودية':'sa','الإمارات':'ae','الكويت':'kw','العراق':'iq','الأردن':'jo','سوريا':'sy','لبنان':'lb','فلسطين':'ps','المغرب':'ma','الجزائر':'dz','تونس':'tn','ليبيا':'ly','السودان':'sd','اليمن':'ye','عمان':'om','قطر':'qa','البحرين':'bh','تركيا':'tr','باكستان':'pk','الهند':'in','إندونيسيا':'id'};
const flagImg=c=>FLAGISO[c]?`<i class="flgic" style="background-image:url(https://farag22.github.io/zaat-live-assets/flags/${FLAGISO[c]}.svg)" title="${esc(c)}"></i>`:'';
const RGRAD=['linear-gradient(135deg,#7c3aed,#db2777)','linear-gradient(135deg,#0ea5e9,#6366f1)','linear-gradient(135deg,#f59e0b,#ef4444)','linear-gradient(135deg,#10b981,#0ea5e9)','linear-gradient(135deg,#a855f7,#3b82f6)','linear-gradient(135deg,#ec4899,#f97316)'];
const THG={night:'linear-gradient(135deg,#1e1b4b,#4c1d95)',sunset:'linear-gradient(135deg,#be185d,#f59e0b)',ocean:'linear-gradient(135deg,#0369a1,#22d3ee)',forest:'linear-gradient(135deg,#0f5132,#65a30d)',royal:'linear-gradient(135deg,#5b21b6,#d4a017)',rose:'linear-gradient(135deg,#be185d,#fb7185)'};
const nf=n=>Number(n).toLocaleString('en');const abbrN=n=>{n=+n||0;if(n>=1e6)return(n>=1e8?Math.round(n/1e6):Math.round(n/1e5)/10)+'M';if(n>=1e3)return(n>=1e5?Math.round(n/1e3):Math.round(n/100)/10)+'K';return''+n};
// ---------- shell ----------
let navEl=null;
const NAVIMG={home:1,heart:1,trophy:1,wallet:1,user:1,mail:1};const navIc=id=>NAVIMG[id]?`<img class="navic" src="https://farag22.github.io/zaat-live-assets/art/icons/${id}.webp" alt="" onerror="this.outerHTML=ic('${id}')">`:ic(id);
function setNav(active){document.querySelectorAll('.sheet').forEach(x=>x.remove());if(!active){if(navEl){navEl.remove();navEl=null}document.querySelectorAll('.fab').forEach(e=>e.remove());app.classList.remove('inroom');return}
 app.classList.remove('inroom');if(window.chestHide)chestHide();if(!navEl){navEl=document.createElement('nav');navEl.id='nav';document.body.appendChild(navEl)}
 const T=[['home','الرئيسية','home',()=>home()],['mom','اللحظات','heart',()=>momentsScreen()],['news','الرسائل','mail',()=>newsScreen()],['wallet','المحفظة','wallet',()=>wallet()],['me','حسابي','user',()=>profile(false)]];
 navEl.innerHTML=T.map(t=>`<button data-n="${t[0]}" class="${t[0]===active?'on':''}">${navIc(t[2])}<span>${t[1]}</span></button>`).join('');
 navEl.querySelectorAll('button').forEach((b,i)=>b.onclick=T[i][3]);document.querySelectorAll('.fab').forEach(e=>e.remove())}
function navBadges(rs){if(!navEl)return;try{const nb=JSON.parse(localStorage.zlHdr||'{}').nb||0;const nw=navEl.querySelector('[data-n="news"]');if(nw&&nb&&!nw.querySelector('.nbdg'))nw.insertAdjacentHTML('beforeend','<em class="nbdg">'+(nb>99?'99+':nb)+'</em>')}catch(e){}const n=(me&&me.notifs)||0;const pk=(rs||[]).some(r=>r.pk);
 const mb=navEl.querySelector('[data-n="me"]');if(mb){mb.innerHTML=`${navIc('user')}<span>حسابي</span>${n?`<em class="nbdg">${n>99?'99+':n}</em>`:''}`}
 const hb=navEl.querySelector('[data-n="home"]');if(hb){hb.innerHTML=`${navIc('home')}<span>الرئيسية</span>${pk?'<em class="ndot"></em>':''}`}}
function meAv(sz){const fr=me.eq&&me.eq.frame;const vm=/^fr_vip([1-6])$/.exec(fr||'');if(vm)return gfwH(me.id,sz,+vm[1],{anim:true,banner:'top'});if(isCrownFrame(fr))return uav(me.id,sz,{fr,profile:true,vip:me.vip,anim:true});return uav(me.id,fr?Math.round(sz*1.25):sz,{frame:me.frame,fr})}
// ---------- auth ----------
let __gcid;const zlGisLoad=()=>new Promise((res,rej)=>{if(window.google&&google.accounts&&google.accounts.id)return res();const sc=document.createElement('script');sc.src='https://accounts.google.com/gsi/client';sc.async=1;sc.onload=res;sc.onerror=()=>rej(new Error('gis'));document.head.appendChild(sc)});
async function zlGoogleIn(){try{if(__gcid===undefined){const c=await api('authcfg');__gcid=c.googleCid||''}if(!__gcid){toast('الدخول بجوجل غير مفعّل بعد');return}
 if(window.ZLNative&&typeof ZLNative.googleSignIn!=='function'){toast('نسخة الصفحة قديمة داخل التطبيق — امسح ذاكرة التخزين المؤقت');return}
 if(window.ZLNative&&typeof ZLNative.googleSignIn==='function'){window.__zlGoogleErr=m=>{try{toast('Google: '+String(m).slice(0,120))}catch(e){}};window.__zlGoogleToken=async tok=>{try{await api('auth/google',{credential:tok});window.zlSessionResetReload()}catch(e){toast(e.message)}};try{ZLNative.googleSignIn()}catch(e){toast('تعذر الدخول بجوجل')}return}
 const nonce=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():String(Math.random()).slice(2)+String(Date.now());try{sessionStorage.zlGn=nonce}catch(e){}
 const u='https://accounts.google.com/o/oauth2/v2/auth?client_id='+encodeURIComponent(__gcid)+'&redirect_uri='+encodeURIComponent(location.origin+'/')+'&response_type=id_token&response_mode=fragment&scope='+encodeURIComponent('openid email profile')+'&nonce='+encodeURIComponent(nonce);
 location.href=u}catch(e){toast('تعذر الدخول بجوجل')}}
async function zlGoogleReturn(){const h=location.hash||'';if(h.indexOf('id_token=')<0)return false;let tok=null;try{tok=new URLSearchParams(h.slice(1)).get('id_token')}catch(e){}history.replaceState(null,'',location.pathname);if(!tok)return false;
 try{const pl=JSON.parse(atob(tok.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));const n0=sessionStorage.zlGn;sessionStorage.removeItem('zlGn');if(n0&&pl.nonce!==n0){toast('تعذر الدخول بجوجل');return false}}catch(e){}
 try{await api('auth/google',{credential:tok});window.zlSessionResetReload();return'reload'}catch(e){toast(e.message||'تعذر الدخول بجوجل');return false}}
async function authView(mode){setNav(null);if(mode==='register')return authForm(true);if(mode==='form')return authForm(false);
 app.innerHTML=`<div style="position:fixed;inset:0;z-index:0;background:#0a0525"><video autoplay muted loop playsinline preload="auto" poster="https://farag22.github.io/zaat-live-assets/login.jpg" src="https://farag22.github.io/zaat-live-assets/login.mp4" style="width:100%;height:100%;object-fit:cover"></video><div style="position:absolute;inset:0;background:linear-gradient(180deg,#15084559 0%,#15084526 35%,#0a0524e0 76%,#0a0524fa 100%)"></div></div>
 <div style="position:fixed;inset:0;z-index:1;display:flex;flex-direction:column;align-items:center;padding:calc(46px + env(safe-area-inset-top)) 24px calc(24px + env(safe-area-inset-bottom));box-sizing:border-box;text-align:center">
 <img src="https://farag22.github.io/zaat-live-assets/logo-app.webp" alt="Zaat Live" style="width:96px;height:96px;border-radius:26px;box-shadow:0 12px 40px #ec489944">
 <div class="logo" style="margin:14px 0 2px;text-shadow:0 2px 18px #000c">Zaat Live</div>
 <div style="color:#e9e2ff;font-size:14px;text-shadow:0 1px 10px #000c">غرف صوتية، هدايا، ولعب مع أصحابك</div>
 <div style="flex:1"></div>
 <div style="color:#cfc6f2;font-size:12.5px;margin-bottom:14px;text-shadow:0 1px 8px #000c">سجّل دخولك بسرعة</div>
 <div style="display:flex;gap:38px;justify-content:center">
 <div id="zlg" style="display:flex;flex-direction:column;align-items:center;gap:7px;cursor:pointer"><b style="width:54px;height:54px;border-radius:50%;background:#24135cd9;border:1.5px solid #4c2f96;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px #000a;backdrop-filter:blur(6px)"><svg viewBox="0 0 24 24" width="26" height="26"><path fill="#EA4335" d="M12 5.04c1.7 0 3.2.59 4.4 1.74l3.28-3.28C17.7 1.7 15.05.6 12 .6 7.7.6 3.99 3.07 2.18 6.66l3.82 2.97C6.93 7.02 9.24 5.04 12 5.04z"/><path fill="#4285F4" d="M23.4 12.27c0-.92-.08-1.6-.26-2.31H12v4.19h6.44c-.13 1.08-.83 2.7-2.39 3.79l3.63 2.81c2.17-2.01 3.72-4.96 3.72-8.48z"/><path fill="#FBBC05" d="M6.01 14.36a6.9 6.9 0 0 1 0-4.72L2.19 6.66a11.4 11.4 0 0 0 0 10.68l3.82-2.98z"/><path fill="#34A853" d="M12 23.4c3.05 0 5.61-1 7.48-2.74l-3.63-2.81c-.97.67-2.27 1.14-3.85 1.14-2.76 0-5.07-1.98-6-4.63l-3.82 2.98C3.99 20.93 7.7 23.4 12 23.4z"/></svg></b><span style="font-size:11px;color:#cfc6f2;text-shadow:0 1px 8px #000c">Google</span></div>
 <div id="zlp" style="display:flex;flex-direction:column;align-items:center;gap:7px;cursor:pointer;opacity:.55"><b style="width:54px;height:54px;border-radius:50%;background:#24135cd9;border:1.5px solid #33206e;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px #000a;backdrop-filter:blur(6px)"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#22d3ee" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/></svg></b><span style="font-size:11px;color:#cfc6f2;text-shadow:0 1px 8px #000c">رقم الجوال</span></div>
 <div id="zla" style="display:flex;flex-direction:column;align-items:center;gap:7px;cursor:pointer"><b style="width:54px;height:54px;border-radius:50%;background:#24135cd9;border:1.5px solid #33206e;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 18px #000a;backdrop-filter:blur(6px)"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fbbf24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/></svg></b><span style="font-size:11px;color:#cfc6f2;text-shadow:0 1px 8px #000c">حساب</span></div>
 </div></div>`;
 $('#zlg').onclick=zlGoogleIn;$('#zlp').onclick=()=>{if(window.zlPhone)window.zlPhone();else toast('الدخول برقم الجوال قريباً')};if(window.zlPhoneGate)window.zlPhoneGate($('#zlp'));$('#zla').onclick=()=>authForm(false);if(window.zlAuthTerms)window.zlAuthTerms()}
async function authForm(reg){setNav(null);let ctry=[];if(reg)ctry=await fetch('/api/countries').then(r=>r.json()).catch(()=>[]);
 app.innerHTML=`<div class="hero"><img class="mark" src="https://farag22.github.io/zaat-live-assets/logo-app.webp" alt="Zaat Live" style="object-fit:cover;background:none;box-shadow:0 12px 40px #ec489944"><h1>Zaat Live</h1><p>غرف صوتية، هدايا، ولعب مع أصحابك</p></div>
 <div class="card" style="display:block;padding:18px">${reg?'<input id="n" placeholder="الاسم">':''}<input id="u" placeholder="اسم المستخدم (إنجليزي) أو رقم الجوال" autocapitalize="none"><input id="p" type="password" placeholder="كلمة المرور">
 ${reg?`<select id="csel" style="width:100%;background:#120a33;border:1.5px solid #33206e;border-radius:12px;color:#fff;padding:12px;font-family:inherit;margin:6px 0"><option value="">🌍 بلدك (اختياري)</option>${ctry.map(c=>`<option value="${c.cc}">${c.flag} ${c.n}</option>`).join('')}</select>`:''}
 ${reg?`<label style="display:flex;align-items:center;gap:10px;margin:8px 0;font-size:14px;color:#c4b5fd;cursor:pointer"><input type="checkbox" id="ag18" style="width:20px;height:20px;accent-color:#7c3aed;flex-shrink:0"> أؤكد أن عمري 18 عامًا أو أكثر — التطبيق للبالغين فقط</label>`:''}
 <div class="err" id="e"></div><button class="btn" id="go">${reg?'إنشاء حساب':'دخول'}</button><button class="btn g" id="sw">${reg?'عندي حساب':'حساب جديد'}</button><button class="btn g" id="bk">رجوع</button></div>`;
 $('#sw').onclick=()=>authForm(!reg);$('#bk').onclick=()=>authView('login');if(window.zlAuthTerms)window.zlAuthTerms();
 $('#go').onclick=async()=>{if(reg&&!$('#ag18').checked){$('#e').textContent='أكد أن عمرك 18 عامًا أو أكثر أولًا';return}try{await api(reg?'register':'login',{username:$('#u').value.trim(),name:reg&&$('#n').value.trim(),password:$('#p').value,...(reg&&$('#csel')&&$('#csel').value?{country:$('#csel').value}:{}),...(reg&&+localStorage.getItem('zinv')?{inv:+localStorage.getItem('zinv')}:{})});me=await api('me');if(!me.terms_ok&&window.zlTermsOk){if(await window.zlTermsOk())me=await api('me')}if(!me.terms_ok){$('#e').textContent='وافق على الشروط والأحكام أولًا للمتابعة';return}if(reg||!me.gender)profile(true);else{home();if(!me.birthdate&&!sessionStorage.bdlater)setTimeout(agePrompt,900)}}catch(e){$('#e').textContent=e.message}}}
// ---------- home ----------
let bannT=null;
async function home(){if(window.home3)return home3();leaveRoom();setNav('home');me=await api('me');const rs=await api('rooms');
 const B=[['هدية الترحيب','١٠٠ عملة وإطار ذهبي ومدخل مميز لمدة ٧ أيام','linear-gradient(135deg,#7c3aed,#ec4899)',gsvg('crown','bg')],['لودو مع الأصدقاء','افتح غرفة والعب لودو من أيقونة الألعاب','linear-gradient(135deg,#0ea5e9,#6366f1)',gsvg('rocket','bg')],['تصدّر الترتيب الأسبوعي','أرسل واستقبل الهدايا وارتفع في القائمة','linear-gradient(135deg,#f59e0b,#ef4444)',gsvg('castle','bg')]];
 app.innerHTML=`<div class="hbar"><span class="lg">Zaat Live</span><button class="cchip" id="cc" style="font-family:inherit">${COIN}<span>${nf(me.coins)}</span></button></div>
 <div class="bann">${B.map((b,i)=>`<div class="bs ${i?'':'on'}" style="background:${b[2]}">${b[3]}<b>${b[0]}</b><span>${b[1]}</span></div>`).join('')}<div class="dots">${B.map((b,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div></div>
 <div class="sec"><h3>الغرف المباشرة</h3><span class="muted">${rs.length} غرفة</span></div>
 ${rs.length?rs.map(r=>`<button class="rcard" data-r="${r.id}" style="background:${RGRAD[r.id%RGRAD.length]}"><div class="cv">${(r.users&&r.users.length)?av(r.users[0],68).replace('width:68px','width:100%').replace('height:68px','height:100%'):`<svg viewBox="0 0 56 56">${ROOMART[0]}</svg>`}</div><div class="inf"><div class="tt">${esc(r.title)}</div><div class="mt">${ic('user')} ${esc(r.owner)} · ID ${r.id+1000}</div><div class="stack">${(r.users||[]).slice(0,4).map(u=>av(u,24)).join('')}</div></div><div class="live"><i></i>${r.online}</div></button>`).join(''):`<div class="empty"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#24135c"/><rect x="25" y="14" width="14" height="24" rx="7" fill="#8b5cf6"/><path d="M18 32a14 14 0 0028 0M32 46v6" fill="none" stroke="#c4b5fd" stroke-width="4" stroke-linecap="round"/></svg><p>لا توجد غرف الآن. ابدأ أول غرفة وادعُ أصدقاءك.</p></div>`}
 <button class="fab" id="fab" aria-label="إنشاء غرفة">${ic('plus')}</button>`;
 const bs=app.querySelectorAll('.bs'),dt=app.querySelectorAll('.dots i');let bi=0;clearInterval(bannT);bannT=setInterval(()=>{if(!document.body.contains(bs[0])){clearInterval(bannT);return}bs[bi].classList.remove('on');dt[bi].classList.remove('on');bi=(bi+1)%bs.length;bs[bi].classList.add('on');dt[bi].classList.add('on')},3500);
 $('#cc').onclick=wallet;
 $('#fab').onclick=()=>{const sh=document.createElement('div');sh.className='sheet';sh.innerHTML=`<div class="sbox"><b style="font-size:18px">غرفة جديدة</b><input id="t" placeholder="اسم الغرفة" maxlength="40"><div class="err" id="e"></div><button class="btn" id="mk">إنشاء الغرفة</button></div>`;document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};
  sh.querySelector('#mk').onclick=async()=>{try{const r=await api('rooms',{title:sh.querySelector('#t').value});sh.remove();enter(r.id)}catch(e){sh.querySelector('#e').textContent=e.message}}};
 app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>enter(+b.dataset.r))}
// ---------- profile ----------
const PRESETS={'pre:1':'linear-gradient(160deg,#f59e0b,#ef4444 55%,#7c3aed)','pre:2':'linear-gradient(160deg,#22d3ee,#2563eb 60%,#1e1b4b)','pre:3':'linear-gradient(160deg,#f9a8d4,#e11d48 60%,#4c0519)','pre:4':'linear-gradient(160deg,#4ade80,#059669 60%,#022c22)','pre:5':'linear-gradient(160deg,#c084fc,#7c3aed 60%,#2e1065)','pre:6':'radial-gradient(circle at 20% 25%,#33415588,transparent 50%),radial-gradient(circle at 80% 70%,#1e293b,transparent 55%),linear-gradient(160deg,#020617,#0f172a)','pre:7':'linear-gradient(160deg,#fde68a,#b45309 65%,#451a03)','pre:8':'linear-gradient(160deg,#f0abfc,#818cf8 55%,#38bdf8)'};
function coverStyle(u,id){id=id||(u&&u.id);const cv=u&&u.cover;
 if(cv==='up')return{cls:'cvbg',style:`background-image:url(/api/cover/${id});background-size:cover;background-position:center`,art:''};
 if(cv&&PRESETS[cv])return{cls:'cvbg',style:`background:${PRESETS[cv]}`,art:''};
 const bg=u&&u.eq&&u.eq.bg;if(bg)return{cls:'cvbg'+(bg==='bg_flames'?' cvfl':bg==='bg_diamondcv'?' cvdi':''),style:`background:${bgCss(bg)}`,art:BGART[bg]||''};
 return{cls:'',style:'',art:''}}
function coverSheet(){const sh=document.createElement('div');sh.className='sheet';sh.innerHTML=`<div class="sbox"><div class="top"><b>غلاف الملف الشخصي</b><button class="btn s g" id="x">إغلاق</button></div>
 <label class="btn" style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%">${ic('camera')} رفع صورة غلاف من جهازك<input type="file" id="cvph" accept="image/*" hidden></label>
 <div class="sec" style="text-align:right;margin-top:12px"><h3>أغلفة جاهزة</h3></div><div class="cvgrid">${Object.keys(PRESETS).map(k=>`<button class="cvcell ${me.cover===k?'on':''}" data-cv="${k}" style="background:${PRESETS[k]}" aria-label="غلاف جاهز"></button>`).join('')}</div>
 <button class="btn g" id="cvstore" style="width:100%;margin-top:10px;display:flex;align-items:center;justify-content:center;gap:8px">${ic('store')} أغلفة مميزة وVIP من المتجر</button>
 ${me.cover?'<button class="btn g" id="cvdef" style="width:100%;margin-top:8px">إزالة الغلاف والعودة للافتراضي</button>':''}</div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 sh.querySelector('#cvstore').onclick=()=>{sh.remove();window.__stab='bg';storeScreen('bg')};
 sh.querySelectorAll('[data-cv]').forEach(b=>b.onclick=async()=>{try{await api('profile',{cover:b.dataset.cv});me=await api('me');toast('تم حفظ الغلاف بنجاح');sh.remove();profile()}catch(e){toast(e.message)}});
 const df=sh.querySelector('#cvdef');if(df)df.onclick=async()=>{try{await api('profile',{cover:''});me=await api('me');toast('تمت إزالة الغلاف');sh.remove();profile()}catch(e){toast(e.message)}};
 sh.querySelector('#cvph').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=await cropEditor(f,{ratio:2.33,outW:840,outH:360,title:'ضبط صورة الغلاف'});if(!d)return;await api('profile',{cover:d});me=await api('me');toast('تم حفظ الغلاف بنجاح');sh.remove();profile()}catch(e2){toast('تعذر حفظ الغلاف: '+(e2.message||''))}}}
// Profile information stays in the form until the user explicitly saves.
let profileEditorOpening=false;
async function editSheet(){
 if(profileEditorOpening||document.querySelector('.zpe-sheet'))return;
 const opener=document.getElementById('pen');profileEditorOpening=true;
 let account,countries;
 try{[account,countries]=await Promise.all([api('me'),api('countries').catch(()=>[])])}
 catch(e){toast(e.message||'تعذر فتح التعديل');return}
 finally{profileEditorOpening=false}
 if(!opener?.isConnected||!account||account.id!==me?.id)return;
 if(!Array.isArray(countries))countries=[];
 me=account;
 const initial={name:account.name||'',gender:account.gender||'',birthdate:String(account.birthdate||'').slice(0,10),country:account.country||''};
 const L=account.left||{},nameLocked=L.name!=null&&Number(L.name)<=0;
 const genderLocked=!!initial.gender&&!L.gender,countryLocked=!!initial.country&&!L.country;
 const options=new Map(countries.filter(Boolean).map(c=>Array.isArray(c)?c:[c.cc,c.n]).filter(([code,label])=>code&&label));
 if(initial.country&&!options.has(initial.country))options.set(initial.country,initial.country);
 const sh=document.createElement('div');sh.className='sheet zpe-sheet';
 sh.innerHTML=`<form class="sbox zpe-panel" dir="rtl" role="dialog" aria-modal="true" aria-labelledby="zpe-title" novalidate>
  <header class="zpe-head"><span class="zpe-edit-art" aria-hidden="true">${ic('edit')}</span><div><h2 id="zpe-title">تعديل الملف الشخصي</h2><p>غيّر بياناتك، وبعدها اضغط حفظ.</p></div><button type="button" class="zpe-close" id="x" aria-label="إلغاء التعديل"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></header>
  <div class="zpe-body">
   <div class="zpe-field"><label for="enm">الاسم</label><input id="enm" maxlength="30" dir="auto" value="${esc(initial.name)}" ${nameLocked?'disabled':''}><small>${L.name==null?'حتى ٣ تغييرات في اليوم':`التغييرات المتبقية اليوم: ${Number(L.name).toLocaleString('ar-EG')} من ٣`}</small></div>
   <fieldset class="zpe-field"><legend>الجنس</legend><div class="zpe-choices">${[['male','ذكر'],['female','أنثى']].map(([v,label])=>`<label><input type="radio" name="zpe-gender" value="${v}" ${initial.gender===v?'checked':''} ${genderLocked?'disabled':''}><span>${label}</span></label>`).join('')}</div>${initial.gender?`<small>${genderLocked?'تم استخدام التغيير المسموح':'يمكن تغييره مرة واحدة'}</small>`:''}</fieldset>
   <fieldset class="zpe-field"><legend>تاريخ الميلاد</legend>${bdHtml('ed')}<small>لعمر ١٨ سنة فأكثر</small></fieldset>
   <div class="zpe-field"><label for="ecc">البلد</label><select id="ecc" ${countryLocked||!countries.length?'disabled':''}><option value="">اختر بلدك</option>${[...options].map(([code,label])=>`<option value="${esc(code)}" ${initial.country===code?'selected':''}>${esc(label)}</option>`).join('')}</select>${!countries.length?'<small>تعذر تحميل قائمة البلدان</small>':initial.country?`<small>${countryLocked?'تم استخدام التغيير المسموح':'يمكن تغييره مرة واحدة'}</small>`:''}</div>
  </div>
  <footer class="zpe-foot"><p id="eer" role="alert" hidden></p><button type="submit" class="zpe-save" disabled>حفظ التعديلات</button><button type="button" class="zpe-cancel">إلغاء</button></footer>
 </form>`;
 document.body.appendChild(sh);
 const $e=s=>sh.querySelector(s),f=$e('form'),nm=$e('#enm'),cc=$e('#ecc'),err=$e('#eer'),save=$e('.zpe-save');
 const date=['Y','M','D'].map((k,i)=>{const el=$e('#ed'+k);el.setAttribute('aria-label',['السنة','الشهر','اليوم'][i]);return el});
 const origDate=initial.birthdate?initial.birthdate.split('-').map(n=>String(+n)):['','',''];
 date.forEach((el,i)=>{if(!origDate[i])return;if(!Array.from(el.options).some(o=>o.value===origDate[i]))el.add(new Option(origDate[i],origDate[i]));el.value=origDate[i]});
 let saving=false;
 const read=()=>({name:nm.value.trim(),gender:$e('input[name="zpe-gender"]:checked')?.value||'',country:cc.value});
 const changes=()=>{const v=read();return Object.keys(v).some(k=>v[k]!==initial[k])||date.some((el,i)=>el.value!==origDate[i])};
 const feedback=msg=>{err.textContent=msg;err.hidden=!msg};
 const sync=()=>{save.disabled=saving||!changes()};
 const done=()=>{
  observer.disconnect();window.visualViewport?.removeEventListener('resize',resize);window.visualViewport?.removeEventListener('scroll',resize);
  if(window.zlRoomBack===ownBack)window.zlRoomBack=priorBack;
  sh.remove();if(opener.isConnected)opener.focus({preventScroll:true});
 };
 const cancel=()=>{if(!saving)done()};
 // Native Back calls zlRoomBack; browser Back already routes this sheet through #x.
 const priorBack=window.zlRoomBack;
 let ownBack;
 if(typeof priorBack==='function')window.zlRoomBack=ownBack=function profileEditorBack(...args){
  if(!sh.isConnected){if(window.zlRoomBack===profileEditorBack)window.zlRoomBack=priorBack;return priorBack.apply(this,args)}
  if(Array.from(document.querySelectorAll('.sheet')).at(-1)!==sh)return priorBack.apply(this,args);
  if(f.contains(document.activeElement)&&document.activeElement===nm){nm.blur();return true}
  cancel();return true;
 };
 const resize=()=>{const view=window.visualViewport;
  if(view&&view.scale===1&&view.height<window.innerHeight-50){sh.style.setProperty('--zpe-visible-height',view.height+'px');sh.style.bottom=Math.max(0,window.innerHeight-view.height-view.offsetTop)+'px'}
  else{sh.style.removeProperty('--zpe-visible-height');sh.style.removeProperty('bottom')}
 };
 window.visualViewport?.addEventListener('resize',resize);
 window.visualViewport?.addEventListener('scroll',resize);resize();
 const observer=new MutationObserver(()=>{if(!sh.isConnected)done()});observer.observe(document.body,{childList:true});
 $e('.zpe-cancel').onclick=$e('#x').onclick=cancel;
 sh.onclick=e=>{if(e.target===sh)cancel()};
 sh.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();cancel();return}if(e.key!=='Tab')return;
  const t=[...sh.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled)')].filter(el=>el.offsetWidth>0);
  if(!t.length)return;if(e.shiftKey&&document.activeElement===t[0]){e.preventDefault();t.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===t.at(-1)){e.preventDefault();t[0].focus()}};
 f.addEventListener('input',()=>{feedback('');sync()});f.addEventListener('change',sync);
 f.onsubmit=async e=>{
  e.preventDefault();if(saving||!changes())return;
  if(!sh.isConnected||me.id!==account.id)return;
  const v=read(),payload={};
  if(v.name!==initial.name){if(!v.name){feedback('اكتب اسمك قبل الحفظ.');nm.focus();return}payload.name=v.name}
  if(v.gender&&v.gender!==initial.gender&&!genderLocked)payload.gender=v.gender;
  if(v.country!==initial.country&&!countryLocked){if(!v.country){feedback('اختر بلدك قبل الحفظ.');cc.focus();return}payload.country=v.country}
  if(date.some((el,i)=>el.value!==origDate[i])){
   if(date.some(el=>!el.value)){feedback('اختر تاريخ ميلادك كاملًا.');date.find(el=>!el.value).focus();return}
   const [y,m,d]=date.map(el=>+el.value),birth=new Date(y,m-1,d),now=new Date();
   if(birth.getFullYear()!==y||birth.getMonth()!==m-1||birth.getDate()!==d){feedback('تاريخ الميلاد غير صحيح.');date[2].focus();return}
   if(birth>new Date(now.getFullYear()-18,now.getMonth(),now.getDate())){feedback('لازم يكون عمرك ١٨ سنة أو أكثر.');return}
   payload.birthdate=`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
  }
  if(!Object.keys(payload).length)return;
  const limited=[payload.gender&&initial.gender?'الجنس':'',payload.country&&initial.country?'البلد':''].filter(Boolean);
  if(limited.length&&!confirm(`تغيير ${limited.join(' وال')} متاح مرة واحدة. هل تريد حفظ التعديلات؟`))return;
  saving=true;feedback('');sync();save.textContent='جاري الحفظ…';f.setAttribute('aria-busy','true');
  const controls=[...f.querySelectorAll('input:not(:disabled),select:not(:disabled),button:not(:disabled)')];controls.forEach(el=>el.disabled=true);
  try{await api('profile',payload)}
  catch(e2){if(sh.isConnected){saving=false;controls.forEach(el=>el.disabled=false);save.textContent='حفظ التعديلات';f.removeAttribute('aria-busy');feedback(e2.message||'تعذر الحفظ. حاول مرة ثانية.');sync()}return}
  const onProfile=sh.isConnected&&opener.isConnected&&me.id===account.id;
  done();if(!onProfile)return;
  toast('تم حفظ التعديلات');
  try{await profile(false);document.getElementById('pen')?.focus({preventScroll:true})}catch{toast('تم الحفظ. افتح الملف الشخصي لعرض آخر التعديلات.')}
 };
 $e('#x').focus({preventScroll:true});
}
window.__avv=window.__avv||{};
window.avBump=(id,ts)=>{__avv[id]=ts||Date.now();document.querySelectorAll('img[src^="/api/avatar/'+id+'?"],img[src$="/api/avatar/'+id+'"]').forEach(im=>{im.src='/api/avatar/'+id+'?v='+__avv[id]})};
let __CTYMAP=null,__CTYP=null;
function ctyLoad(){if(__CTYMAP)return Promise.resolve(__CTYMAP);if(!__CTYP)__CTYP=api('countries').then(r=>{const m=new Map();(r||[]).forEach(c=>{const cc=String((c&&(c.cc||c[0]))||'').toUpperCase();if(cc)m.set(cc,{n:String((c&&(c.n||c[1]))||''),flag:String((c&&c.flag)||'')})});__CTYMAP=m;return m}).catch(()=>{__CTYMAP=new Map();return __CTYMAP});return __CTYP}
function ctyName(cc){const k=String(cc||'').toUpperCase();const m=__CTYMAP&&__CTYMAP.get(k);return esc((m&&m.n)||k)}
async function profile(first){me=await api('me');await ctyLoad();setNav(first?null:'me');let pic=null;let w=null;if(!first)try{w=await api('wallet')}catch{}
 try{const saved=Number(localStorage.getItem('zlOwnAvatarVersion:'+me.id));if(Number.isFinite(saved)&&saved>(__avv[me.id]||0))__avv[me.id]=saved}catch{}
 const CV=coverStyle(me);
 app.innerHTML=(first?`<div class="hero" style="padding:20px 0 6px"><h1 style="font-size:22px">أكمل ملفك الشخصي</h1></div>`:'')+`<div class="cover ${CV.cls}" style="${CV.style}">${CV.art}<div class="pav" id="pv">${meAv(96)}</div><label class="camb" for="ph">${ic("camera")}</label>${first?'':`<button type="button" class="pencb zpe-trigger" id="pen" aria-label="تعديل الملف الشخصي" aria-haspopup="dialog">${ic('edit')}<span>تعديل</span></button>`}${first?'':`<button class="cvb" id="cvb">${ic('camera')} الغلاف</button>`}</div>
 <div class="hdr2"><div class="pname ${vipNc(me.vip)}">${esc(me.name)}</div><div class="chline"><span class="chid">ID: ${spidH(me.sp,me.spk,me.vip,me.pid)}</span><span class="chsep">|</span><span class="chk">كاريرما</span></div><div class="ctyline">${me.country?'<span class="ctyname">'+ctyName(me.country)+'</span><span class="ctysep">·</span>':''}<span class="ctyfans">${nf(me.fans||0)} المعجبون</span></div><div class="pbadges pbart">${ageChip(me.birthdate,me.gender)||gdB(me.gender)}${zlBadgeStrip(me.vip,me.lvl||1,me.clvl||1)}</div></div>
 ${first?'':`<div class="stats fs"><div class="stat" data-fl="fans" style="cursor:pointer"><b>${nf(me.fans||0)}</b><span>معجبون</span></div><div class="stat" data-fl="fol" style="cursor:pointer"><b>${nf(me.fol||0)}</b><span>تابع</span></div><div class="stat" data-fl="friends" style="cursor:pointer"><b>${nf(me.friends||0)}</b><span>أصدقاء</span></div></div>`}
  ${first?'':`<div class="dcards"><button data-m="dia" class="dc d"><img class="coin" src="/art/icons/diamond_card_blackgold.png" width="36" height="36" alt="" decoding="async"><div><b>${nf(me.diamonds||0)}</b><span>الألماس</span></div></button><button data-m="topup" class="dc c">${COIN}<div><b>${nf(me.coins)}</b><span>العملات</span></div></button></div><div class="fgrid"><button data-m="store">${ic('store')}<span>المتجر</span></button><button data-m="bag">${ic('bag')}<span>الحقيبة</span></button><button data-m="wallet">${ic('wallet')}<span>المحفظة</span></button><button data-m="top">${ic('trophy')}<span>الترتيب</span></button></div><div class="prows"><button data-m="invite"><span class="pi">${ic('send')}</span><b>دعوة الأصدقاء</b>${ic('back')}</button><button data-m="myroom"><span class="pi">${ic('home')}</span><b>غرفتي</b>${ic('back')}</button><button data-m="settings"><span class="pi">${ic('gear')}</span><b>الاعدادات</b>${ic('back')}</button></div>`}
 ${first?`<div class="card" style="display:block"><label class="btn s g" style="display:inline-flex;align-items:center;gap:6px;margin:0 0 8px">${ic('camera')} اختيار صورة الحساب<input type="file" id="ph" accept="image/*,image/gif" hidden></label>
 <input id="nm" placeholder="الاسم" maxlength="30" value="${esc(me.name)}">
 <div class="row" style="margin:8px 0"><button class="btn s ${me.gender==='male'?'':'g'}" data-g="male" style="flex:1">ذكر</button><button class="btn s ${me.gender==='female'?'':'g'}" data-g="female" style="flex:1">أنثى</button></div>
 ${me.birthdate?`<div class="bdlok">تاريخ الميلاد: ${String(me.birthdate).slice(0,10)} · محفوظ ولا يمكن تغييره</div>`:`<div class="muted" style="margin-top:10px">تاريخ الميلاد · التطبيق للبالغين +18 · لا يمكن تغييره بعد الحفظ</div>${bdHtml('pd')}`}
 <div class="err" id="e"></div><button class="btn" id="sv">حفظ</button></div>`:`<div style="display:none"><input id="nm" value="${esc(me.name)}"><div class="err" id="e"></div></div><input type="file" id="ph" accept="image/*,image/gif" hidden>`}${first?'':`<button class="btn g" id="lo" style="display:flex;align-items:center;justify-content:center;gap:8px">${ic('out')} تسجيل الخروج</button>`}`;
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>({myroom:()=>myRoom(),settings:()=>settingsScreen(),vip:()=>vipScreen(),dia:()=>diaScreen('dia'),store:()=>storeScreen(),bag:()=>bagScreen(),wallet:()=>wallet(),topup:()=>topupScreen(),top:()=>topScreen(),invite:()=>inviteScreen()})[b.dataset.m]());
 app.querySelectorAll('[data-fl]').forEach(b=>b.onclick=()=>followSheet(b.dataset.fl));
  let g=me.gender||'';app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{g=b.dataset.g;app.querySelectorAll('[data-g]').forEach(x=>x.classList.toggle('g',x!==b))});
 let avatarBusy=false;const avatarField=$('#ph'),avatarBox=$('#pv'),avatarError=$('#e'),avatarUid=me.id;
 avatarField.onchange=async e=>{const f=e.target.files[0];if(!f||avatarBusy)return;avatarBusy=true;avatarField.disabled=true;
  const visible=()=>avatarBox.isConnected&&me.id===avatarUid;
  try{const sn=await sniffImg(f);if(sn==='video/mp4')throw new Error('هذا الملف فيديو (MP4) وليس صورة متحركة. حوّله إلى GIF أولًا أو اختر ملف GIF');
   if(!sn)throw new Error('نوع الملف غير مدعوم. اختر صورة أو ملف GIF');const animated=sn==='image/gif'||sn==='image/webp';
   if(animated&&f.size>2*1024*1024)throw new Error('الصورة المتحركة أكبر من 2 ميجابايت، صغّرها وحاول مرة أخرى');
   const d=animated?await readRaw(f,sn):await cropEditor(f,{ratio:1,outW:320,outH:320,title:'ضبط صورة الحساب',circ:1});if(!d||!visible())return;
   await api('profile',{avatar:d});pic=d;const stamp=Date.now();avBump(avatarUid,stamp);try{localStorage.setItem('zlOwnAvatarVersion:'+avatarUid,String(stamp))}catch{}
   if(visible()){avatarBox.innerHTML=meAv(96);if(avatarError)avatarError.textContent='';toast('تم حفظ صورتك بنجاح')}
  }catch(err){if(visible()){const msg=err?.message||'تعذر قراءة الصورة';if(avatarError)avatarError.textContent=msg;toast('لم تُحفظ الصورة: '+msg)}}
  finally{avatarBusy=false;avatarField.disabled=false;avatarField.value=''}};
 if($('#cvb'))$('#cvb').onclick=coverSheet;if($('#pen'))$('#pen').onclick=()=>editSheet();
 if($('#sv'))$('#sv').onclick=async()=>{if(!g){$('#e').textContent='اختر الجنس';return}let bd=null;if(!me.birthdate){bd=bdVal('pd',$('#e'));if(!bd)return}try{await api('profile',{name:$('#nm').value,gender:g,...(bd?{birthdate:bd}:{}),...(pic?{avatar:pic}:{})});me=await api('me');home()}catch(e){$('#e').textContent=e.message}};
 if($('#lo'))$('#lo').onclick=async()=>{try{await api('logout',{})}catch(e){}window.zlSessionResetReload()};const cp=$('#cpid');if(cp)cp.onclick=()=>{try{navigator.clipboard.writeText(String(me.sp||me.pid))}catch{}toast('تم نسخ الـID')}}
// ---------- wallet ----------
function offerBannerHTML(c){const o=c&&c.offer;if(!o)return '';const bits=[];if(+o.pct>0)bits.push('+'+o.pct+'% عملات هدية مع كل شحنة');if(+o.expMult>1)bits.push('×'+o.expMult+' نقاط خبرة VIP');const t=`<span class="of-item"><b>🎁 عرض الشحن المحدود</b> ${bits.join(' · ')} · ينتهي خلال <i class="of-cd" data-offer-until="${o.until}"></i></span>`;return `<div class="offer"><div class="of-track">${t}${t}</div></div>`}
function offerTick(){const els=document.querySelectorAll('[data-offer-until]');if(!els.length)return;const now=Date.now();els.forEach(el=>{if(!document.body.contains(el))return;let d=Math.max(0,((+el.dataset.offerUntil)-now)/1000|0);if(!d){const b=el.closest('.offer');if(b)b.style.display='none';return}const dd=d/86400|0;d%=86400;const hh=d/3600|0;d%=3600;const mm=d/60|0,ss=d%60|0;el.textContent=(dd?String(dd).padStart(2,'0')+':':'')+String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0')+':'+String(ss).padStart(2,'0')})}
setInterval(offerTick,1000);
const coinArt=n=>`<svg viewBox="0 0 64 48" width="64" height="48">${[...Array(Math.min(4,1+Math.floor(Math.log10(n/50))))].map((_,i)=>`<ellipse cx="${32+(i%2?8:-8)}" cy="${38-i*9}" rx="18" ry="7" fill="#f59e0b" stroke="#b45309" stroke-width="1.5"/><ellipse cx="${32+(i%2?8:-8)}" cy="${35-i*9}" rx="18" ry="7" fill="#fde68a" stroke="#b45309" stroke-width="1.5"/>`).join('')}</svg>`;
const topupPacksHTML=c=>`<div class="packs">${c.packs.map(p=>`<div class="pk"><div class="ci">${coinArt(p.coins)}</div><b>${nf(p.coins)}</b><small class="vxp">+${nf(p.coins*(c.offer&&+c.offer.expMult>1?+c.offer.expMult:1))} نقطة VIP</small><small style="color:#fbbf24;font-weight:800">$${nf(p.coins/8200)}</small><small class="muted" style="font-size:10px">${nf(p.price)} جنيه على فودافون كاش</small>${c.offer&&+c.offer.pct>0?`<span class="pktag">+${c.offer.pct}% هدية</span>`:''}<button class="btn s" style="width:100%" data-t="${p.id}">شحن</button></div>`).join('')}</div>`;
async function wallet(){setNav('wallet');const [c,w]=await Promise.all([api('config'),api('wallet')]);CFG=c;me=await api('me');window.__CE=!!w.coinEco;const ag=me.role==='agent'?await api('agent/home').catch(()=>null):null;const h=w.host;const hrs=h.mic_seconds/3600;const pct=(v,t)=>Math.min(100,Math.round(v/t*100));const pend=w.withdrawal&&w.withdrawal.status==='pending';
 const DN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];const wdDays=c.wdays||[];const todayC={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6}[new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',weekday:'short'}).format(new Date())];const wdOk=!wdDays.length||wdDays.includes(todayC);
 const canWd=h.gatesOk&&h.tier>=0&&h.avail>=h.minEgp&&!pend&&wdOk;
 const wdLabel=pend?'طلب السحب قيد المراجعة':(!h.gatesOk?'أكمل '+h.daysNeed+' يوم و'+Math.round(h.hoursNeed)+' ساعة مايك للبونص':(h.tier<0?'اجمع '+nf(h.tiers[0].coins)+' عملة هدايا للمستوى الأول':(h.avail<h.minEgp?'الحد الأدنى للسحب '+nf(h.minEgp)+' جنيه':(!wdOk?'السحب متاح يوم '+wdDays.map(d=>DN[d]).join(' و'):'اطلب سحب '+nf(h.avail)+' جنيه'))));
 app.innerHTML=`<div class="hbar"><span class="lg">المحفظة</span><span style="flex:1"></span><button class="rb" id="wrec" aria-label="السجل"><svg class="ic" viewBox="0 0 24 24"><path d="M6 3h9l4 4v14H6z"/><path d="M9 11h7M9 15h7"/></svg></button><button class="rb" id="wsup" aria-label="خدمة العملاء"><svg class="ic" viewBox="0 0 24 24"><path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.500"/><rect x="17" y="14" width="4" height="6" rx="1.500"/></svg></button></div>
 ${offerBannerHTML(c)}<div class="bal"><small>رصيدك الحالي</small><div class="n">${COIN}${nf(w.coins)}</div></div>
 ${ag?`<div class="sec" style="margin-top:16px"><h3>لوحة الوكيل</h3></div><div class="card" style="display:block"><div class="muted">الرصيد: <b style="color:#fbbf24">${nf(ag.stock)}</b> ${COIN} · شحنت اليوم ${nf(ag.today.amt)} / ${nf(ag.cfg.dailyCap)}</div><div style="display:flex;gap:8px;margin-top:8px"><input id="agid" placeholder="ID المستخدم" inputmode="numeric" style="flex:1;min-width:0"><input id="agamt" type="number" placeholder="المبلغ" style="flex:1;min-width:0"><button class="btn s" id="agsend" style="white-space:nowrap">شحن</button></div><div class="err" id="age"></div>${ag.tx.length?'<div class="muted" style="margin-top:10px">آخر الشحنات</div>'+ag.tx.map(x=>`<div class="lrow" style="margin-top:6px"><span>${esc(x.name)} · ID ${x.pid}<br><small class="muted">${x.at}</small></span><b class="vl" style="color:#4ade80">+${nf(x.amount)}</b></div>`).join(''):''}</div>`:''}
 ${(w.inAgency&&!w.coinEco)?`<div class="sec" style="margin-top:16px"><h3>راتب المضيف الأسبوعي</h3></div><div class="card" style="display:block"><div class="muted">ساعات المايك: ${hrs.toFixed(1)} / ${h.hoursNeed}${h.firstWeek?' (شهرك الأول)':''}</div><div class="bar"><i style="width:${pct(hrs,h.hoursNeed)}%"></i></div>
 <div class="muted" style="margin-top:8px">أيام النشاط: ${h.activeDays} / ${h.daysNeed}</div><div class="bar"><i style="width:${pct(h.activeDays,h.daysNeed)}%"></i></div>
 <div class="muted" style="margin-top:8px">هدايا الأسبوع: ${nf(h.gifts_in)} عملة</div>
 <div style="margin-top:10px;text-align:center"><span class="muted">الراتب المتاح: </span><b style="color:#4ade80;font-size:18px">${nf(h.avail)} جنيه</b>${h.claimed?` <span class="muted" style="font-size:11px">(طلبت ${nf(h.claimed)} من ${nf(h.salary)})</span>`:''}</div>
 <div class="muted" style="margin-top:6px;text-align:center">${wdDays.length?'تُستقبل الطلبات يوم '+wdDays.map(d=>DN[d]).join(' و')+' · ':''}الحد الأدنى ${nf(h.minEgp)} جنيه</div>
 <div class="err" id="e"></div><button class="btn" id="wd" ${canWd?'':'disabled style="opacity:.5"'}>${wdLabel}</button></div>`:''}
 <div class="rbanner"><img src="https://farag22.github.io/zaat-live-assets/art/store/coins.webp" alt="شحن الرصيد"><div><b>اشحن عبر محفظتك</b><span><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="vertical-align:-2px;margin-inline-end:5px"><circle cx="12" cy="12" r="11" fill="#E60000"/><path fill="#fff" d="M13.7 4.7c3 0 5.5 2.4 5.5 5.5 0 4.8-3.4 8.5-8.1 9.3l-.6-2.1c2.9-.7 4.8-2.6 5.1-4.6-.6.4-1.4.7-2.2.7-2.2 0-3.9-1.7-3.9-3.8 0-2.6 1.8-5 4.2-5z"/></svg>فودافون كاش · اتصالات كاش · أورانج كاش · WE Pay — يُضاف الرصيد بعد مراجعة الإدارة</span></div></div>
 <div class="vipstrip"><img src="https://farag22.github.io/zaat-live-assets/art/store/crown.webp" alt="VIP">${(me.vip||0)>0&&typeof vipB==='function'?vipB(me.vip):'<b>VIP '+(me.vip||0)+'</b>'}<span>كل باقة تضيف نقاط VIP وترفع مستواك</span></div>
 <div class="sec"><h3>شحن الرصيد</h3></div>${topupPacksHTML(c)}
 ${c.gplay&&c.gplay.show?`<div class="acc" style="margin-top:12px"><div class="acch" id="gpch" onclick="var B=document.getElementById('gpcb');if(B){B.style.display=B.style.display==='none'?'':'none';this.classList.toggle('on',B.style.display!=='none')}"><span class="act1"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="vertical-align:-2px;margin-inline-end:5px"><path fill="#00C3FF" d="M3.6 2.3 14 12 3.6 21.7c-.3-.2-.5-.6-.5-1.1V3.4c0-.5.2-.9.5-1.1z"/><path fill="#FFCE00" d="M14 12l3.3-3.3 3.6 2c.9.5.9 1.9 0 2.5l-3.6 2z"/><path fill="#FF3A44" d="M14 12l3.3 3.3-12 6.9c-.5.3-1 .3-1.4 0z"/><path fill="#00E676" d="M14 12 3.9 1.8c.4-.3.9-.3 1.4 0l12 6.9z"/></svg>Google Play</span><span class="achsoon">قريبًا</span><i class="arw">▾</i></div><div class="accb" id="gpcb" style="display:none"><div class="packs">${c.gplay.packs.map(p=>`<div class="pk dis"><div class="ci">${coinArt(p.coins)}</div><b>${nf(p.coins)}</b><small class="vxp">+${nf(p.coins)} نقطة VIP</small><small style="color:#fbbf24;font-weight:800">$${nf(p.coins/8200)}</small><small class="muted" style="font-size:10px">${nf(p.price)} جنيه على فودافون كاش</small><button class="btn s" style="width:100%" disabled>قريبًا</button></div>`).join('')}</div><div class="muted" style="text-align:center;padding:2px 0 10px">الشحن عبر Google Play هيتاح بعد النشر على المتجر</div></div></div>`:''}
 ${w.topups.length?'<div class="sec" style="margin-top:16px"><h3 id="tqH" style="cursor:pointer;display:flex;align-items:center;gap:6px;user-select:none">طلبات الشحن <svg class="ic" id="tqA" viewBox="0 0 24 24" style="width:15px;height:15px;transform:rotate(90deg);transition:transform .15s"><path d="M6 9l6 6 6-6"/></svg></h3></div><div id="tqB" style="display:none">'+w.topups.map(t=>`<div class="lrow"><span>${nf(t.coins)} عملة${t.order_no?'<br><small class="muted" dir="ltr">'+esc(t.order_no)+'</small>':''}${t.reason?'<br><small class="muted">السبب: '+esc(t.reason)+'</small>':''}</span><span class="vl" style="color:${t.status==='approved'?'#4ade80':t.status==='rejected'?'#fb7185':'var(--mut)'}">${{pending:'قيد المراجعة',approved:'تم الشحن',rejected:'مرفوض'}[t.status]}</span>${t.status!=='pending'?`<button class="cb" data-tdel="${t.id}" aria-label="حذف من السجل" style="width:30px;height:30px;margin-inline-start:8px;opacity:.7">${ic('trash')}</button>`:''}</div>`).join('')+'</div>':''}
 <div class="sec" style="margin-top:16px"><h3 id="lgH" style="cursor:pointer;display:flex;align-items:center;gap:6px;user-select:none"><span>السجل</span> <svg class="ic" id="lgA" viewBox="0 0 24 24" style="width:15px;height:15px;transform:rotate(90deg);transition:transform .15s"><path d="M6 9l6 6 6-6"/></svg></h3></div><div id="lgB" style="display:none">${w.ledger.map(l=>`<div class="lrow"><span>${esc(l.reason)}</span><b class="vl" style="color:${l.delta>0?'#4ade80':'#fb7185'}">${l.delta>0?'+':''}${nf(l.delta)}</b></div>`).join('')||'<p class="muted">لا توجد حركات</p>'}</div>`;
 $('#wrec').onclick=()=>{const h=[...document.querySelectorAll('.sec h3')].find(x=>x.textContent.trim()==='السجل');if(h){const B=$('#lgB');if(B&&B.style.display==='none')h.click();h.scrollIntoView({behavior:'smooth'})}};$('#wsup').onclick=()=>supportOpen();
 app.querySelectorAll('[data-tdel]').forEach(b=>b.onclick=async()=>{if(!confirm('حذف طلب الشحن من سجلك؟ يبقى محفوظًا لدى الإدارة'))return;try{await api('topups/hide',{id:+b.dataset.tdel});toast('تم الحذف من سجلك');wallet()}catch(e){toast(e.message)}});
 const tgl=(h,b,a)=>{const H=$(h),B=$(b);if(!H||!B)return;H.onclick=()=>{const o=B.style.display==='none';B.style.display=o?'':'none';const A=$(a);if(A)A.style.transform=o?'':'rotate(90deg)'}};tgl('#tqH','#tqB','#tqA');tgl('#lgH','#lgB','#lgA');
if(ag)$('#agsend').onclick=async()=>{try{$('#age').textContent='';const r=await api('cw/recharge',{pid:+$('#agid').value,coins:+$('#agamt').value});toast('تم الشحن — الرصيد '+nf(r.balance));wallet()}catch(e){$('#age').textContent=e.message}};
{const wdb=$('#wd');if(wdb)wdb.onclick=async()=>{try{const r=await api('withdraw',{});window.open(r.wa,'_blank');wallet()}catch(e){$('#e').textContent=e.message}}}
 /* host-agent wallet (phase 1: balance + latest credits, view only) */
 (async()=>{if(window.__CE)return;const w=await api('ha/wallet').catch(()=>null);if(!w||!w.show)return;const fm=n=>Number(n).toLocaleString('en-US');
  const box=document.createElement('div');box.className='card';box.id='haw';box.style.cssText='margin-top:12px;display:block';
  box.innerHTML='<div style="font-weight:800;font-size:15px;margin-bottom:4px;text-align:center">محفظة وكيل المضيف</div><div style="text-align:center;font-size:26px;font-weight:900;color:#a7f3d0;margin:6px 0">'+fm(w.balance)+' <span style="font-size:13px;font-weight:700">ألماس</span></div>'+(w.list.length?w.list.map(x=>'<div class="lrow" style="margin-top:4px"><span>'+esc(x.name||'مضيف')+'</span><b class="vl" style="color:#a7f3d0">+'+fm(x.amount)+'</b></div>').join(''):'');
  const rt=w.rates||{coinDiv:2,sellRate:1};const hb=window.__haB=()=>Number(box.dataset.bal||0);box.dataset.bal=w.balance;
  box.insertAdjacentHTML('beforeend','<div style="margin-top:12px;border-top:1px solid #33206e;padding-top:10px"><div style="display:flex;justify-content:space-between;font-weight:800"><span dir="ltr">'+fm(rt.coinDiv*500)+' = '+fm(500)+' '+COIN+'</span><span dir="ltr">1 = '+fm(rt.sellRate)+'</span></div>'
   +'<div style="display:flex;gap:6px;margin-top:8px"><input id="hcv" inputmode="numeric" placeholder="0" style="flex:1;min-width:0"><b id="hcc" style="align-self:center;min-width:70px;text-align:center;color:#fbbf24">0</b><button class="btn s" id="hcb">'+COIN+'</button></div>'
   +'<div style="display:flex;gap:6px;margin-top:8px"><input id="hsid" inputmode="numeric" placeholder="ID" style="flex:1;min-width:0"><input id="hsa" inputmode="numeric" placeholder="0" style="flex:1;min-width:0"><button class="btn s" id="hsb">→</button></div><div class="err" id="hse"></div></div>');
  const nz=v=>Math.max(0,Math.trunc(+String(v).replace(/[^0-9]/g,''))||0);
  box.querySelector('#hcv').oninput=e=>{box.querySelector('#hcc').textContent=fm(Math.floor(nz(e.target.value)/rt.coinDiv))};
  const sheet=(rows,go)=>{const sh=document.createElement('div');sh.className='sheet';sh.innerHTML='<div class="sbox">'+rows.map(r=>'<div class="lrow"><span>'+r[0]+'</span><b class="vl">'+r[1]+'</b></div>').join('')+'<div class="err" id="e3"></div><div class="row"><button class="btn" id="ok">OK</button><button class="btn g" id="no">X</button></div></div>';document.body.appendChild(sh);sh.querySelector('#no').onclick=()=>sh.remove();sh.querySelector('#ok').onclick=async()=>{sh.querySelector('#ok').disabled=true;try{await go();sh.remove();wallet()}catch(e){sh.querySelector('#e3').textContent=e.message;sh.querySelector('#ok').disabled=false}}};
  box.querySelector('#hcb').onclick=()=>{const d=nz(box.querySelector('#hcv').value);if(d<rt.coinDiv)return;const ref=crypto.randomUUID();sheet([['ألماس',fm(d-d%rt.coinDiv)],[COIN,fm(Math.floor(d/rt.coinDiv))]],()=>api('ha/to-coins',{diamonds:d,ref}))};
  box.querySelector('#hsb').onclick=async()=>{const pid=nz(box.querySelector('#hsid').value),d=nz(box.querySelector('#hsa').value);const e=box.querySelector('#hse');e.textContent='';if(!pid||!d)return;try{const pv=await api('ha/sell-preview',{pid});const ref=crypto.randomUUID();sheet([['ID',pv.agent.pid],[esc(pv.agent.name),''],['ألماس',fm(d)],['=',fm(d*rt.sellRate)]],()=>api('ha/sell',{pid,diamonds:d,ref,confirm:true}))}catch(x){e.textContent=x.message}};
  const wb=$('#hsc')||$('#wd');if(wb){(wb.closest('.card')||wb).insertAdjacentElement('afterend',box)}else app.appendChild(box)})();
/* coin wallet: monthly salary in coins, host -> agent sales, agent recharge */
(async()=>{let d=null;try{d=await api('cw/home')}catch(x){return}if(!d)return;
 const fm=n=>Number(n||0).toLocaleString('en-US');
 const box=document.createElement('div');box.className='card';box.id='cww';box.style.cssText='margin-top:12px;display:block';
 let h='<div style="font-weight:800;font-size:15px;margin-bottom:4px;text-align:center">محفظة الكوينز</div>'
  +'<div style="text-align:center;font-size:26px;font-weight:900;color:#a7f3d0;margin:6px 0">'+fm(d.balance)+' <span style="font-size:13px;font-weight:700">عملة</span></div>'
  +'<div class="muted" style="text-align:center;font-size:11px">8,200 عملة = $1 · أقل تحويل '+fm(d.minTransfer)+' عملة · الحد اليومي '+fm(d.dailyCap)+'</div>';
 if(d.inAgency){
  if(d.pend&&d.pend.length){const p=d.pend[0];
   h+='<div style="margin-top:10px;border-top:1px solid #33206e;padding-top:8px"><div class="muted">طلب بيع '+(p.status==='partial'?'بانتظار تأكيدك':'مفتوح')+': <b>'+fm(p.amount)+'</b> عملة</div><div style="display:flex;gap:6px;margin-top:6px">'
    +(p.status==='partial'?'<button class="btn s" id="cwok" style="flex:1">أكّد البيع الجزئي</button>':'')
    +'<button class="btn g s" id="cwcancel" style="flex:1">إلغاء الطلب</button></div></div>'}
  else h+='<div style="margin-top:10px;border-top:1px solid #33206e;padding-top:8px"><div class="muted">بيع كوينز لوكيل وكالتك</div><div style="display:flex;gap:6px;margin-top:6px"><input id="cwamt" inputmode="numeric" placeholder="'+fm(d.minTransfer)+'" style="flex:1;min-width:0"><button class="btn s" id="cwsell">اطلب بيع</button></div></div>'}
 if(d.isAgent){
  h+='<div style="margin-top:10px;border-top:1px solid #33206e;padding-top:8px"><div class="muted">طلبات البيع في وكالتك</div>';
  h+=((d.reqs||[]).length?(d.reqs.map(r=>'<div style="margin-top:6px"><div class="lrow"><span>'+esc(r.host)+'</span><b class="vl">'+fm(r.amount)+'</b></div><div style="display:flex;gap:6px;margin-top:4px"><input id="cwq'+r.id+'" inputmode="numeric" placeholder="جزئي" style="flex:1;min-width:0"><button class="btn s" data-cwacc="'+r.id+'">قبول كامل</button><button class="btn g s" data-cwpart="'+r.id+'">جزئي</button></div></div>').join('')):'<div class="muted" style="margin-top:4px">لا يوجد</div>');
  h+='<div class="muted" style="margin-top:10px">شحن مستخدم من محفظتك</div><div style="display:flex;gap:6px;margin-top:6px"><input id="cwpid" inputmode="numeric" placeholder="ID" style="flex:1;min-width:0"><input id="cwcoins" inputmode="numeric" placeholder="عملات" style="flex:1;min-width:0"><button class="btn s" id="cwrec">شحن</button></div></div>'}
 if((d.tx||[]).length){const KN={salary:'راتب شهري',host_sale:'بيع/شراء كوينز',recharge:'شحن مستخدم',admin_adj:'إضافة/خصم إدارة',migrate:'ترحيل مخزون',host_wd:'تحويل مضيف',agent_bonus:'مكافأة تحويل',ha_sell:'بيع ألماس'};
  h+='<div class="muted" style="margin-top:10px">آخر الحركات</div>'+d.tx.slice(0,5).map(x=>'<div class="lrow" style="margin-top:4px"><span>'+esc(KN[x.kind]||x.kind)+'</span><b class="vl">'+fm(x.amount)+'</b></div>').join('')}
 h+='<div class="err" id="cwe"></div>';
 box.innerHTML=h;
 const host=document.querySelector('#app');if(!host)return;const bal=host.querySelector('.bal');if(bal)bal.insertAdjacentElement('afterend',box);else host.appendChild(box);
 const e=box.querySelector('#cwe');
 const run=async f=>{try{e.textContent='';await f();wallet()}catch(x){e.textContent=x.message}};
 const q=s=>box.querySelector(s);
 if(q('#cwsell'))q('#cwsell').onclick=()=>run(async()=>{const a=Math.trunc(+q('#cwamt').value);if(!a)throw new Error('اكتب المبلغ');await api('cw/sell',{amount:a});toast('تم إرسال طلب البيع للوكيل')});
 if(q('#cwcancel'))q('#cwcancel').onclick=()=>run(async()=>{await api('cw/cancel',{id:d.pend[0].id});toast('تم إلغاء الطلب')});
 if(q('#cwok'))q('#cwok').onclick=()=>run(async()=>{await api('cw/confirm',{id:d.pend[0].id});toast('تم تحويل الكوينز')});
 box.querySelectorAll('[data-cwacc]').forEach(b=>b.onclick=()=>run(async()=>{await api('cw/accept',{id:+b.dataset.cwacc});toast('تم القبول وتحويل الكوينز')}));
 box.querySelectorAll('[data-cwpart]').forEach(b=>b.onclick=()=>run(async()=>{const id=+b.dataset.cwpart;const v=Math.trunc(+q('#cwq'+id).value);if(!v)throw new Error('اكتب المبلغ الجزئي');await api('cw/accept',{id,amount:v});toast('بانتظار تأكيد المضيف')}));
 if(q('#cwrec'))q('#cwrec').onclick=()=>run(async()=>{const pid=Math.trunc(+q('#cwpid').value),coins=Math.trunc(+q('#cwcoins').value);if(!pid||!coins)throw new Error('اكتب الـID وعدد العملات');await api('cw/recharge',{pid,coins});toast('تم شحن المستخدم')});
})();
 /* host settlement -> charging agent (HIDDEN TEST BUILD) */
 (async()=>{if(window.__CE)return;const hs=await api('host/settle').catch(()=>null);if(!hs||!(hs.avail>0))return;const wb=$('#wd');if(!wb)return;const fm=n=>Number(n).toLocaleString('en-US');
  const box=document.createElement('div');box.className='card';box.id='hsc';box.style.cssText='margin-top:12px;text-align:center;display:block';
  box.innerHTML='<div style="font-weight:800;font-size:15px;margin-bottom:4px">رصيد التسوية المتاح</div><div id="hsv" style="font-size:26px;font-weight:900;color:#fbbf24;margin:6px 0">'+fm(hs.avail)+'</div><div class="m" style="margin-bottom:10px">يُسحب بالكامل مرة واحدة في اليوم</div><button class="btn" id="hst">تحويل إلى وكيل</button>';
  const host=wb.closest('.card')||wb.parentNode;host.insertAdjacentElement('afterend',box);
  const sheet=h=>{const sh=document.createElement('div');sh.className='sheet';sh.innerHTML='<div class="sbox" style="text-align:center">'+h+'</div>';document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};return sh};
  $('#hst').onclick=()=>{const sh=sheet('<b style="font-size:18px">تحويل إلى وكيل</b><p class="m" style="margin:8px 0">أدخل ID الوكيل المعتمد</p><input class="inp" id="hsid" inputmode="numeric" placeholder="ID الوكيل" style="text-align:center"><div class="err" id="hse"></div><button class="btn" id="hsn" style="margin-top:8px">متابعة</button><button class="btn g" id="hsx" style="margin-top:8px">إلغاء</button>');
   sh.querySelector('#hsx').onclick=()=>sh.remove();
   sh.querySelector('#hsn').onclick=async()=>{const pid=+sh.querySelector('#hsid').value;try{const pv=await api('host/transfer-preview',{pid});sh.remove();
    const s2=sheet('<b style="font-size:18px">تأكيد التحويل</b><div class="card" style="margin:10px 0;display:block;padding:4px 14px"><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.08)"><span class="m">الوكيل</span><b style="text-align:left">'+esc(pv.agent.name)+'</b></div><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.08)"><span class="m">ID الوكيل</span><b style="text-align:left">'+pv.agent.pid+'</b></div><div style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.08)"><span class="m">المبلغ</span><b style="text-align:left"><span style="color:#fbbf24;font-size:20px;font-weight:900">'+fm(pv.amount)+'</span></b></div><div class="m" style="font-size:12px;padding:6px 0 4px">يشمل كامل الرصيد المتاح</div></div><div style="background:#7f1d1d33;border:1px solid #ef4444;border-radius:12px;padding:10px;font-size:13px;margin-bottom:10px">تنبيه: التحويل نهائي ولا يمكن التراجع عنه أو استرداده. تأكد من ID الوكيل.</div><div class="err" id="hse2"></div><button class="btn" id="hsc2">تأكيد التحويل نهائيا</button><button class="btn g" id="hsc3" style="margin-top:8px">رجوع</button>');
    s2.querySelector('#hsc3').onclick=()=>s2.remove();
    s2.querySelector('#hsc2').onclick=async()=>{const b=s2.querySelector('#hsc2');b.disabled=true;try{const ref=(window.crypto&&crypto.randomUUID?crypto.randomUUID():String(Date.now())+Math.random());const r=await api('host/transfer-agent',{pid,amount:pv.amount,expect:pv.amount,confirm:true,ref});s2.remove();
     const s3=sheet('<svg viewBox="0 0 64 64" width="64" height="64" style="display:block;margin:4px auto 8px"><circle cx="32" cy="32" r="29" fill="#10b981" opacity=".18"/><circle cx="32" cy="32" r="26" fill="none" stroke="#34d399" stroke-width="4"/><path d="M20 33l9 9 16-18" fill="none" stroke="#34d399" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg><b style="font-size:18px">تم التحويل</b><p style="margin:8px 0 14px;font-size:16px;font-weight:800;color:#fbbf24">'+fm(r.amount)+' بنجاح</p><button class="btn" id="hsd">تم</button>');s3.querySelector('#hsd').onclick=()=>{s3.remove();wallet()}}catch(e){b.disabled=false;s2.querySelector('#hse2').textContent=e.message}}}catch(e){sh.querySelector('#hse').textContent=e.message}}}})();
 
app.querySelectorAll('[data-t]').forEach(b=>b.onclick=async()=>{try{const lk=await api('pay/link',{});const u=lk&&lk.url;if(u){if(window.ZLNative&&ZLNative.open)ZLNative.open(u);else window.open(u,'_blank','noopener');return}}catch(e){}paySheet(c.packs.find(x=>x.id===b.dataset.t),c)})}
async function topupScreen(){setNav('me');const c=await api('config');CFG=c;
 app.innerHTML=`<div class="hbar"><span class="lg">شحن الرصيد</span><span style="flex:1"></span><button class="rb" id="tbk" aria-label="رجوع">${ic('back')}</button></div>${topupPacksHTML(c)}`;
 $('#tbk').onclick=()=>profile(false);
 app.querySelectorAll('[data-t]').forEach(b=>b.onclick=async()=>{try{const lk=await api('pay/link',{});const u=lk&&lk.url;if(u){if(window.ZLNative&&ZLNative.open)ZLNative.open(u);else window.open(u,'_blank','noopener');return}}catch(e){}paySheet(c.packs.find(x=>x.id===b.dataset.t),c)})}

function paySheet(p,c){if(!p)return;const sh=document.createElement('div');sh.className='sheet';
  sh.innerHTML=`<div class="sbox"><div class="top"><b>شحن ${nf(p.coins)} ${COIN}</b><button class="btn s g" id="no">إغلاق</button></div>
   <div class="payamt">${nf(p.price)} جنيه</div><div class="paynum" dir="ltr">${c.payNumber}</div>
   <div class="row" style="gap:8px;margin-top:8px"><button class="btn g" id="cpn">نسخ الرقم</button></div>
   <div class="steps"><div class="stp"><i>1</i><span>افتح محفظتك: <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" style="vertical-align:-2px;margin-inline-end:5px"><circle cx="12" cy="12" r="11" fill="#E60000"/><path fill="#fff" d="M13.7 4.7c3 0 5.5 2.4 5.5 5.5 0 4.8-3.4 8.5-8.1 9.3l-.6-2.1c2.9-.7 4.8-2.6 5.1-4.6-.6.4-1.4.7-2.2.7-2.2 0-3.9-1.7-3.9-3.8 0-2.6 1.8-5 4.2-5z"/></svg>فودافون كاش أو اتصالات كاش أو أورانج كاش أو WE Pay</span></div><div class="stp"><i>2</i><span>حوّل <b>${nf(p.price)} جنيه</b> على الرقم اللي فوق</span></div><div class="stp"><i>3</i><span>صوّر إشعار التحويل وارفعه تحت، وبعدها ابعت الطلب</span></div></div>
   <div id="ofl"></div>
   <label class="up" id="up" style="display:block;border:1.5px dashed #7c3aed;border-radius:14px;padding:16px 12px;text-align:center;color:#c4b5fd;font-weight:800;cursor:pointer;margin:10px 0;background:rgba(124,58,237,.08)"><input type="file" accept="image/*" id="ph" hidden><span id="upt" style="display:block"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#c4b5fd" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:block;margin:0 auto 6px"><path d="M12 16V4"/><path d="M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3"/></svg>ارفع صورة التحويل<span style="display:block;font-weight:600;font-size:11px;opacity:.8;margin-top:4px">صورة إشعار التحويل</span></span></label>
   <div id="prevw" style="position:relative;display:none;width:120px;margin:8px auto"><img id="prev" class="prev" style="display:block;width:120px;height:120px;object-fit:cover;border-radius:12px" alt=""><button type="button" id="prevx" style="position:absolute;top:-8px;inset-inline-end:-8px;width:26px;height:26px;border-radius:50%;border:0;background:#ef4444;color:#fff;font-weight:900;font-size:14px;line-height:1;cursor:pointer">✕</button></div>
   <input id="rf" placeholder="رقم العملية (اختياري)" maxlength="60"><div class="err" id="e2"></div>
   <button class="btn" id="ok" disabled style="opacity:.5">إرسال الطلب</button></div>`;
  document.body.appendChild(sh);
  const o=c.offer||{};const ol=sh.querySelector('#ofl');const bits=[];
  if(+o.pct>0)bits.push('هدية العرض: +'+nf(Math.round(p.coins*o.pct/100))+' عملة إضافية');
  if(+o.expMult>1)bits.push('+'+nf(p.coins*(+o.expMult))+' نقطة خبرة VIP بمضاعف ×'+o.expMult);
  ol.innerHTML=bits.map(t=>'<p style="color:#fde68a;font-weight:800;font-size:13px">'+t+'</p>').join('');
  let photo='';const okb=sh.querySelector('#ok');
  sh.querySelector('#no').onclick=()=>sh.remove();
  sh.querySelector('#cpn').onclick=async()=>{try{await navigator.clipboard.writeText(c.payNumber);toast('تم نسخ الرقم')}catch(e){toast(c.payNumber)}};
  sh.querySelector('#ph').onchange=async e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const t=sh.querySelector('#upt');t.textContent='جاري تجهيز الصورة…';try{photo=await shrinkImg(f,1000);const im=sh.querySelector('#prev');im.src=photo;im.style.display='block';const pw=sh.querySelector('#prevw');if(pw)pw.style.display='block';t.innerHTML='تم اختيار الصورة';okb.disabled=false;okb.style.opacity=1}catch(err){t.innerHTML='ارفع صورة التحويل';sh.querySelector('#e2').textContent=err.message}};
  const pvx=sh.querySelector('#prevx');if(pvx)pvx.onclick=ev=>{ev.preventDefault();ev.stopPropagation();photo='';const im2=sh.querySelector('#prev');if(im2)im2.src='';const pw2=sh.querySelector('#prevw');if(pw2)pw2.style.display='none';sh.querySelector('#upt').textContent='ارفع صورة التحويل';const rf2=sh.querySelector('#rf');if(!(rf2&&rf2.value.trim().length>=4)){okb.disabled=true;okb.style.opacity=.5}};okb.onclick=async()=>{okb.disabled=true;okb.textContent='جاري الإرسال…';try{const r=await api('topup',{pack:p.id,ref:sh.querySelector('#rf').value.trim(),photo});sh.remove();doneSheet(r.order,p)}catch(e){okb.disabled=false;okb.textContent='إرسال الطلب';sh.querySelector('#e2').textContent=e.message}};
}
function doneSheet(order,p){const sh=document.createElement('div');sh.className='sheet';sh.innerHTML=`<div class="sbox" style="text-align:center"><div class="okc">✓</div><b style="font-size:18px">تم إرسال طلب الشحن</b><div class="muted" style="margin:6px 0 10px">${nf(p.coins)} عملة · ${nf(p.price)} جنيه</div><div class="ord">رقم الطلب <b dir="ltr">${esc(order||'')}</b></div><div class="muted" style="margin:10px 0 14px;line-height:1.7">هنراجع التحويل ونضيف الرصيد ونقاط الخبرة. تابع الحالة من «طلبات الشحن».</div><button class="btn" id="dn">تمام</button></div>`;document.body.appendChild(sh);sh.querySelector('#dn').onclick=()=>{sh.remove();wallet()}}
function shrinkImg(file,maxW){return new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{try{let w=im.width,h=im.height;if(!w||!h)throw new Error('صورة غير صالحة');if(w>maxW){h=Math.round(h*maxW/w);w=maxW}const cv=document.createElement('canvas');cv.width=w;cv.height=h;cv.getContext('2d').drawImage(im,0,0,w,h);res(cv.toDataURL('image/jpeg',.72))}catch(e){rej(e)}};im.onerror=()=>rej(new Error('صورة غير صالحة'));im.src=r.result};r.onerror=()=>rej(new Error('تعذر قراءة الصورة'));r.readAsDataURL(file)})}
 offerTick();
// ---------- top (premium leaderboards) ----------
const COIN_T='عملات';
const TBOARDS=[['xteam','الفرق'],['billion','الملياردير'],['wealth','الثروة'],['charm','الجاذبية'],['broom','غرفة البث'],['proom','غرفة الحفلة'],['player','لاعب'],['rel','العلاقة']];
const TBUNIT={xteam:'هدية',billion:COIN_T,wealth:COIN_T,charm:'جاذبية',broom:COIN_T,proom:'داعم',player:COIN_T,rel:'محبة'};
const TBTHEME={xteam:'linear-gradient(180deg,#3b2a06,#1a0b2e 42%,#0a0524 100%)',billion:'linear-gradient(180deg,#052e2b,#0b1026 42%,#0a0524 100%)',wealth:'linear-gradient(180deg,#3b2a06,#160a24 42%,#0a0524 100%)',charm:'linear-gradient(180deg,#3a0a2a,#160a24 42%,#0a0524 100%)',broom:'linear-gradient(180deg,#0a1e3a,#160a24 42%,#0a0524 100%)',proom:'linear-gradient(180deg,#2a0a3a,#160a24 42%,#0a0524 100%)',player:'linear-gradient(180deg,#0a2e1e,#0b1026 42%,#0a0524 100%)',rel:'linear-gradient(180deg,#3a0a14,#160a24 42%,#0a0524 100%)'};
async function topScreen(bd,per){setNav('top');bd=bd||'wealth';per=per||'week';
 document.querySelectorAll('.tpmine').forEach(x=>x.remove());
 const fixed=bd==='rel';const d=await api('top2?b='+bd+'&p='+per).catch(()=>({kind:'user',rows:[],mine:null}));
 const rows=d.rows||[];const kind=d.kind||'user';const unit=TBUNIT[bd]||COIN_T;
 const shImg=(k,s)=>`<img class="tpsh-img" src="https://farag22.github.io/zaat-live-assets/art/shield_${k}.webp" alt="" width="${s}" height="${s}" loading="lazy">`;
 const pod=[rows[1],rows[0],rows[2]];const pk=['silver','gold','bronze'];const pc=['p2','p1','p3'];const sz=[86,104,80];
 const cell=(u,i)=>{if(!u)return `<div class="tpcell ${pc[i]}" style="visibility:hidden"></div>`;
  const avt=kind==='user'?(u.masked?`<span class="tprav">🎭</span>`:av(u.id,i===1?58:46)):(kind==='room'?`<span class="tprav">${ic('home')}</span>`:(kind==='team'?`<span class="tprav">${ic('group')}</span>`:`<span class="tprav">${ic('heart')}</span>`));
  return `<div class="tpcell ${pc[i]}"><div class="tpsh ${i===1?'winner':''}">${shImg(pk[i],sz[i])}<span class="tpav">${avt}</span></div><b class="tpnm">${esc(u.name)}</b>${kind==='user'&&!u.masked?vipB(u.vip||0):''}${u.owner?`<span class="tpow">بقيادة ${esc(u.owner)}</span>`:''}<span class="tpvl">${u.masked?'****':nf(u.v)} <small>${unit}</small></span></div>`};
 app.innerHTML=`<div class="tpwrap" style="background:${TBTHEME[bd]}"><div class="tpsparks">${'<i></i>'.repeat(14)}</div>
 <div class="hbar" style="background:transparent;border:0"><span class="lg">${ic('trophy')} الترتيب</span></div>
 <div class="tpboards">${TBOARDS.map(x=>`<button data-b="${x[0]}" class="${x[0]===bd?'on':''}">${x[1]}</button>`).join('')}</div>
 ${fixed?`<div class="tpper-fixed">موسم هذا الشهر</div>`:`<div class="tabs2 ptab tpper">${[['hour','بالساعة'],['day','يومي'],['week','شهري'],['month','شهري'],['all','الكلي']].map(x=>`<button data-p="${x[0]}" class="${x[0]===per?'on':''}">${x[1]}</button>`).join('')}</div>`}
 ${bd==='xteam'?`<div class="tphero"><img src="https://farag22.github.io/zaat-live-assets/art/trophy.webp" alt="كأس الفرق" width="150" height="150"><div><b>تحدي الفرق ${{hour:'بالساعة',day:'اليومي',week:'الأسبوعي',month:'الشهري',all:'الكلي'}[per]}</b><p class="muted">الفريق الذي يجمع أكثر هدايا من أعضائه في هذه الفترة يتصدّر</p></div></div>`:''}
 ${rows.length?`<div class="tppod ${bd==='xteam'?'':''}">${pod.map((u,i)=>cell(u,i)).join('')}</div>
 <div class="tprows">${rows.slice(3).map((u,i)=>`<div class="lrow tprow"><span class="rk">${i+4}</span>${kind==='user'?(u.masked?`<span class="tprav sm">🎭</span>`:av(u.id,34)):(kind==='room'?`<span class="tprav sm">${ic('home')}</span>`:(kind==='team'?`<span class="tprav sm">${ic('group')}</span>`:`<span class="tprav sm">${ic('heart')}</span>`))}<b>${esc(u.name)}</b>${kind==='user'&&!u.masked?vipB(u.vip||0):''}${u.owner?`<span class="muted" style="font-size:11px">${esc(u.owner)}</span>`:''}<span class="vl">${u.masked?'****':nf(u.v)} ${unit}</span></div>`).join('')}</div>`
 :`<div class="empty"><img src="https://farag22.github.io/zaat-live-assets/art/trophy.webp" alt="" width="110" height="110" style="opacity:.85"><p>لا توجد بيانات في هذا الترتيب بعد.<br>كن أول المتصدّرين.</p></div>`}
 ${(()=>{const gh=Math.max(0,8-rows.length);if(!gh)return '';let h='<div class="tprows">';for(let k=0;k<gh;k++)h+=`<div class="lrow tprow ghost"><span class="rk">${rows.length+k+1}</span><span class="ghav">؟</span><b>مكانك هنا · شارك وادخل الترتيب</b><span class="vl">—</span></div>`;return h+'</div>'})()}
 <div style="height:132px"></div></div>
 ${d.mine?`<div class="tpmine"><span>مركزي</span><b>${d.mine.rank?'#'+nf(d.mine.rank):'غير مصنّف'}</b><span class="tpvl">${nf(d.mine.v)} ${unit}</span></div>`:`<div class="tpmine"><span>مركزي</span><b>غير مصنّف</b><span class="tpvl">شارك لتدخل الترتيب</span></div>`}`;
 const _on=app.querySelector('.tpboards .on');if(_on)setTimeout(()=>_on.scrollIntoView({inline:'center',block:'nearest'}),60);
 app.querySelectorAll('[data-b]').forEach(b2=>b2.onclick=()=>topScreen(b2.dataset.b,per));
 app.querySelectorAll('[data-p]').forEach(b2=>b2.onclick=()=>topScreen(bd,b2.dataset.p))}
async function tasksScreen(){const d=await api('tasks');const sh=document.createElement('div');sh.className='sheet';
 sh.innerHTML=`<div class="sbox"><div class="gtop"><b style="font-size:17px">${ic('trophy')} مهام اليوم</b><span class="muted">تتجدد يوميًا</span></div>${d.tasks.map(t=>`<div class="lrow" style="display:block;padding:10px 0"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><b>${esc(t.t)}</b><span class="rwrd">${COIN}+${t.r}</span></div><div class="pbar"><i style="width:${Math.min(100,Math.round(100*(t.id==='mic10'?t.haveRaw:t.have)/t.need))}%"></i></div><div style="display:flex;justify-content:space-between;align-items:center"><small class="muted">${t.id==='mic10'?Math.floor(t.haveRaw/60)+' / 10 دقيقة':t.have+' / '+t.need}</small>${t.claimed?'<span class="muted">تم الاستلام ✓</span>':t.can?`<button class="btn s" data-c="${t.id}" style="margin:0;padding:6px 18px">استلم ${COIN}${t.r}</button>`:'<small class="muted">أكمل المهمة للاستلام</small>'}</div></div>`).join('')}<button class="btn g" id="tkx" style="width:100%;margin-top:6px">إغلاق</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#tkx').onclick=()=>sh.remove();
 sh.querySelectorAll('[data-c]').forEach(b=>b.onclick=async()=>{try{const r=await api('tasks/claim',{id:b.dataset.c});syncCoins(r.coins);sh.remove();toast('مبروك! +'+r.reward+' عملة من مهام اليوم')}catch(e){toast(e.message);sh.remove();tasksScreen()}})}
// ---------- gifts ----------
async function giftSheet(getSt,sock,pre){const c=await cfg();const st=getSt();const others=((st&&st.users)||[]).filter(u=>u.id!==me.id);
 if(!others.length){toast('لا يوجد أحد آخر في الغرفة لإهدائه');return}let to=(others.find(x=>x.id===pre)||others[0]).id,sel=c.gifts[0].id;
 const sh=document.createElement('div');sh.className='sheet gsheet';
 const render=()=>{sh.innerHTML=`<div class="sbox"><div class="gtop"><b style="font-size:17px">إرسال هدية</b><span class="cchip">${COIN}<span id="bal">${nf(me.coins)}</span></span></div>
 <div class="muted">إلى:</div><div class="chips">${others.map(u=>`<button class="chip ${u.id===to?'on':''}" data-u="${u.id}" style="display:flex;align-items:center;gap:6px;padding:4px 12px 4px 4px">${av(u.id,26)}${esc(u.name)}</button>`).join('')}</div>
 <div class="ggrid">${c.gifts.map(g=>`<button class="gcell ${g.id===sel?'sel':''}" data-g="${g.id}">${giftArt(g.id)||gsvg('box')}<b>${g.name}</b><small>${COIN}${nf(g.coins)}</small></button>`).join('')}</div>
 <div class="sendbar"><button class="btn" id="sg">إرسال</button><button class="btn g" id="cg2" style="flex:0 0 90px">إغلاق</button></div></div>`;
  sh.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{to=+b.dataset.u;render()});sh.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{sel=b.dataset.g;render()});
  sh.querySelector('#cg2').onclick=()=>sh.remove();sh.querySelector('#sg').onclick=()=>{sock.send(JSON.stringify({t:'gift',gift:sel,to}));setTimeout(()=>syncCoins(me.coins),500)}};
 render();document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()}}
function confetti(n){if(document.body.classList.contains('lowgfx'))return;n=Math.min(n,30);const cols=['#fbbf24','#ec4899','#8b5cf6','#22d3ee','#22c55e','#ef4444'];const f=document.createElement('div');for(let i=0;i<n;i++){const d=document.createElement('i');d.className='cf';d.style.cssText=`left:${Math.random()*100}vw;background:${cols[i%6]};animation-duration:${2+Math.random()*2}s;animation-delay:${Math.random()*.8}s;transform:rotate(${Math.random()*360}deg)`;f.appendChild(d)}document.body.appendChild(f);setTimeout(()=>f.remove(),5200)}
// tiered gift/entrance sounds — pure WebAudio synthesis, no files
function chord(fr,d,type,g){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();fr.forEach((f,i)=>{const o=AC.createOscillator(),v=AC.createGain();o.type=type||'triangle';o.frequency.value=f;const t=AC.currentTime+i*d;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g||.15,t+.02);v.gain.exponentialRampToValueAtTime(.001,t+d*1.6);o.connect(v);v.connect(AC.destination);o.start(t);o.stop(t+d*1.7)})}catch(e){}}
function sweep(f1,f2,d,g){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),v=AC.createGain();o.type='sine';const t=AC.currentTime;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g||.12,t+.05);v.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(v);v.connect(AC.destination);o.start(t);o.stop(t+d+.05)}catch(e){}}
const GSIG={
 rose(){chord([523,659,784],.12,'triangle',.12);setTimeout(()=>chord([1568],.06,'sine',.07),120)},
 bqt(){chord([523,659,784,1047],.14,'triangle',.13);setTimeout(()=>chord([1568,2093],.09,'sine',.08),130)},
 teddy(){chord([392,523,659],.16,'sine',.14);setTimeout(()=>chord([784,1047],.1,'triangle',.09),150)},
 shoe(){chord([659,830,988],.1,'triangle',.12);setTimeout(()=>chord([1319,1760],.12,'sine',.1),110)},
 prfm(){chord([523,659,784],.12,'sine',.12);setTimeout(()=>chord([1047,1319,1568],.14,'triangle',.1),120);setTimeout(()=>chord([2093],.16,'sine',.06),260)},
 watch(){chord([440,554,659],.1,'triangle',.12);setTimeout(()=>chord([880,1109],.08,'sine',.1),100);setTimeout(()=>chord([1760,2217],.12,'sine',.08),210)},
 falcon(){chord([392,494,587],.1,'triangle',.13);setTimeout(()=>chord([784,988,1175],.12,'sawtooth',.05),110);setTimeout(()=>chord([1568,1976],.14,'sine',.09),230)},
 lntr(){chord([523,659,784],.12,'sine',.12);setTimeout(()=>chord([1047,1319,1568],.14,'sine',.08),150);setTimeout(()=>chord([2093],.18,'sine',.05),320)},
 trsr(){chord([659,784,988],.1,'triangle',.12);setTimeout(()=>chord([1319,1568,1976],.13,'triangle',.08),120);setTimeout(()=>chord([2637,3136],.16,'sine',.06),260)},
 gcoin(){chord([784,988,1175],.09,'triangle',.12);setTimeout(()=>chord([1568,1976,2349],.11,'triangle',.08),100);setTimeout(()=>chord([3136,3520],.14,'sine',.06),220);setTimeout(()=>chord([4186],.16,'sine',.04),340)},
 carpet(){chord([523,622,740],.14,'sine',.1);setTimeout(()=>chord([740,880,1047],.16,'sine',.08),160);setTimeout(()=>chord([1047,1245,1568],.2,'sine',.06),340)},
 heart(){chord([440,554,659],.14,'sine',.14);const t0=sac().currentTime+.02;_beep('sine',95,60,t0,.12,.3);_beep('sine',95,60,t0+.22,.14,.3)},
 coffee(){chord([392,494],.1,'triangle',.12);const t0=sac().currentTime+.02;_beep('square',1800,2400,t0,.05,.05)},
 crown(){chord([262,330,392],.12,'triangle',.16);setTimeout(()=>chord([392,523,659],.14,'triangle',.16),160);setTimeout(()=>chord([523,659,784],.2,'triangle',.16),330)},
 car(){sweep(120,900,.8,.12)},
 rocket(){const t0=sac().currentTime+.02;_noise(t0,.9,400,.8,.1);sweep(200,3000,1.1,.07)},
 castle(){chord([131,165,196],.4,'sine',.2);const t0=sac().currentTime+.02;_beep('sine',1568,1568,t0+.3,.4,.09)},
 lion(){const t0=sac().currentTime+.02;_noise(t0,.7,220,1.5,.22);sweep(300,80,.7,.13)},
 clover(){[1047,1319,1568,2093].forEach((f,i)=>setTimeout(()=>chord([f],.07,'triangle',.1),i*70))},
 lstar(){[880,1109,1319,1760,2093].forEach((f,i)=>setTimeout(()=>chord([f],.06,'triangle',.09),i*60))},
 ball(){const t0=sac().currentTime+.02;_beep('square',2200,2200,t0,.15,.08);_noise(t0+.15,.5,900,1,.06)},
 cup(){const t0=sac().currentTime+.02;_beep('square',2200,2200,t0,.2,.08);_noise(t0+.2,.8,700,1,.1);setTimeout(()=>chord([523,659,784],.15,'triangle',.13),300)},
 firework(){const t0=sac().currentTime+.02;_noise(t0,.15,1800,1,.18);for(let i=0;i<4;i++)_noise(t0+.2+i*.12,.06,2500+Math.random()*1500,2,.05)},
 ring(){const t0=sac().currentTime+.02;_beep('sine',1568,1568,t0,.5,.1);_beep('sine',2093,2093,t0+.15,.5,.07)},
 cake(){[523,659,784,1047].forEach((f,i)=>setTimeout(()=>chord([f,f*1.25],.09,'triangle',.12),i*90))},
 balloon(){const t0=sac().currentTime+.02;_noise(t0,.08,1200,1,.1);sweep(500,1400,.5,.05)},
 box(){chord([330,415],.09,'triangle',.11)},
 v_whale(){sndFile('waves',0,.7);const t0=sac().currentTime+.02;const t1=t0+1.6;try{const AC2=sac(),o=AC2.createOscillator(),v=AC2.createGain(),l=AC2.createOscillator(),lg=AC2.createGain();o.type='sine';o.frequency.setValueAtTime(220,t1);o.frequency.exponentialRampToValueAtTime(95,t1+1.8);l.frequency.value=5.5;lg.gain.value=14;l.connect(lg);lg.connect(o.frequency);v.gain.setValueAtTime(0,t1);v.gain.linearRampToValueAtTime(.22,t1+.3);v.gain.exponentialRampToValueAtTime(.001,t1+2.1);o.connect(v);v.connect(AC2.destination);o.start(t1);o.stop(t1+2.2);l.start(t1);l.stop(t1+2.2)}catch(e){}},
 v_lion(){setTimeout(()=>sndFile('lion'),1500);const t0=sac().currentTime+.02;const t1=t0+1.5;try{_noise(t1,.9,180,2,.3);_noise(t1+.1,1.1,320,1.2,.18);const AC2=sac(),o=AC2.createOscillator(),v=AC2.createGain(),l=AC2.createOscillator(),lg=AC2.createGain();o.type='sawtooth';o.frequency.setValueAtTime(130,t1);o.frequency.exponentialRampToValueAtTime(65,t1+1.1);l.frequency.value=28;lg.gain.value=30;l.connect(lg);lg.connect(o.frequency);v.gain.setValueAtTime(0,t1);v.gain.linearRampToValueAtTime(.2,t1+.08);v.gain.exponentialRampToValueAtTime(.001,t1+1.2);o.connect(v);v.connect(AC2.destination);o.start(t1);o.stop(t1+1.3);l.start(t1);l.stop(t1+1.3)}catch(e){}_noise(t0,.3,500,1,.1)},
 whistle(){const t0=sac().currentTime+.02;try{const A=sac(),o=A.createOscillator(),g=A.createGain(),l=A.createOscillator(),lg=A.createGain();o.type='square';o.frequency.value=2350;l.frequency.value=38;lg.gain.value=90;l.connect(lg);lg.connect(o.frequency);g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.11,t0+.02);g.gain.setValueAtTime(.11,t0+.14);g.gain.linearRampToValueAtTime(.001,t0+.17);o.connect(g);g.connect(A.destination);o.start(t0);o.stop(t0+.2);l.start(t0);l.stop(t0+.2);const o2=A.createOscillator(),g2=A.createGain(),l2=A.createOscillator(),lg2=A.createGain();o2.type='square';o2.frequency.value=2500;l2.frequency.value=38;lg2.gain.value=90;l2.connect(lg2);lg2.connect(o2.frequency);g2.gain.setValueAtTime(0,t0+.24);g2.gain.linearRampToValueAtTime(.13,t0+.26);g2.gain.setValueAtTime(.13,t0+.62);g2.gain.exponentialRampToValueAtTime(.001,t0+.75);o2.connect(g2);g2.connect(A.destination);o2.start(t0+.24);o2.stop(t0+.78);l2.start(t0+.24);l2.stop(t0+.78)}catch(e){}},
 boots(){const t0=sac().currentTime+.02;_beep('sine',120,55,t0,.13,.32);_beep('sine',120,55,t0+.28,.13,.3);_beep('sine',110,50,t0+.56,.16,.34);sweep(500,1600,.45,.05);_noise(t0+.56,.08,3000,2,.05)},
 stadium(){const t0=sac().currentTime+.02;_noise(t0,1.7,750,.6,.2);_noise(t0+.45,1.5,1250,.8,.15);chord([466,622],.28,'sawtooth',.09);setTimeout(()=>chord([466,622],.3,'sawtooth',.07),900)},
 c_eg(){flagFan()},
 c_jo(){const t0=sac().currentTime+.02;_noise(t0,1.3,500,.5,.07);_noise(t0+.25,1.0,900,.5,.05);setTimeout(()=>chord([392,494,587],.16,'triangle',.1),300);setTimeout(()=>chord([587,740],.14,'triangle',.08),520)},c_ae(){flagFan()},c_ma(){flagFan()},c_jo(){flagFan()},
 v_throne(){const t0=sac().currentTime+.02;chord([98,147,196],.45,'sawtooth',.13);setTimeout(()=>chord([523,659,784,1047],.15,'square',.09),350);_beep('sine',1568,1568,t0+1,.5,.07)},
 v_jet(){sndFile('jet')},
 v_phoenix(){const t0=sac().currentTime+.02;_noise(t0,.85,1700,.8,.13);_noise(t0+.12,.16,420,1.2,.12);_noise(t0+.42,.16,420,1.2,.11);sweep(600,2500,1.3,.07);_beep('sine',1350,2300,t0+.3,.5,.07);setTimeout(()=>chord([1319,1568,2093],.09,'triangle',.1),900)},
 v_yacht(){sndFile('waves',0,.9)},
 v_jewels(){const t0=sac().currentTime+.02;[2093,2637,3136,3520,4186].forEach((f,i)=>_beep('sine',f,f,t0+i*.08,.4,.09));chord([1568,2093],.3,'sine',.06)},
 v_dragon(){const t0=sac().currentTime+.02;try{const A=sac(),o=A.createOscillator(),v=A.createGain(),l=A.createOscillator(),lg=A.createGain();o.type='sawtooth';o.frequency.setValueAtTime(95,t0);o.frequency.exponentialRampToValueAtTime(55,t0+1.3);l.frequency.value=22;lg.gain.value=26;l.connect(lg);lg.connect(o.frequency);v.gain.setValueAtTime(0,t0);v.gain.linearRampToValueAtTime(.22,t0+.12);v.gain.exponentialRampToValueAtTime(.001,t0+1.4);o.connect(v);v.connect(A.destination);o.start(t0);o.stop(t0+1.5);l.start(t0);l.stop(t0+1.5)}catch(e){}_noise(t0+.45,1.2,850,.7,.17);_noise(t0+.45,1,300,.9,.1);sweep(1800,500,1.2,.05)},
 v_goldrain(){const t0=sac().currentTime+.02;for(let i=0;i<11;i++){const f=3400-i*210+Math.random()*160;_beep('triangle',f,f,t0+i*.11,.35,.07)}sweep(900,2400,1,.05);setTimeout(()=>chord([2093,2637],.14,'triangle',.08),1250)},
 v_planet(){sndFile('planet')}
};
function flagFan(){chord([392,523,659],.12,'triangle',.16);setTimeout(()=>chord([523,659,784],.16,'triangle',.16),220);setTimeout(()=>chord([659,784,1047],.22,'triangle',.15),480);const t0=sac().currentTime+.02;_noise(t0,.06,3500,2,.05);_noise(t0+.22,.06,3500,2,.05);_noise(t0+.48,.06,3500,2,.05)}
let FXSND=[];
function fxFade(a){try{if(!a||a.paused)return;const v0=a.volume;let i=0;const iv=setInterval(()=>{i++;try{a.volume=Math.max(0,v0*(1-i/7))}catch(e){}if(i>=7){clearInterval(iv);try{a.pause();a.currentTime=0;a.volume=v0}catch(e){}}},40)}catch(e){}}
function fxTrack(a){if(!a)return;const until=window.__fxUntil||(Date.now()+2500);FXSND.push({a,until});if(FXSND.length>12)FXSND=FXSND.slice(-12);setTimeout(()=>fxFade(a),Math.max(0,until-Date.now()-280))}
const SNDC={};function sndFile(n,at,vol){try{let a=SNDC[n];if(!a){a=new Audio('https://farag22.github.io/zaat-live-assets/snd/'+n+'.m4a');a.preload='auto';SNDC[n]=a}a.pause();a.currentTime=at||0;a.volume=vol==null?1:vol;const p=a.play();if(p&&p.catch)p.catch(()=>{});fxTrack(a);return a}catch(e){return null}}
function shipHorn(){try{const AC2=sac(),t0=AC2.currentTime+.02;[98,123].forEach(f=>{const o=AC2.createOscillator(),v=AC2.createGain();o.type='sawtooth';o.frequency.value=f;v.gain.setValueAtTime(0,t0);v.gain.linearRampToValueAtTime(.14,t0+.25);v.gain.setValueAtTime(.14,t0+1.4);v.gain.exponentialRampToValueAtTime(.001,t0+2.2);o.connect(v);v.connect(AC2.destination);o.start(t0);o.stop(t0+2.3)})}catch(e){}}
function vhSportSnd(){try{const A=sac(),t=A.currentTime+.03;const osc=(type,f0,f1,t0,d,g0,g1)=>{const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f0,t0);o.frequency.exponentialRampToValueAtTime(f1,t0+d);g.gain.setValueAtTime(0.0001,t0);g.gain.linearRampToValueAtTime(g0,t0+Math.min(.08,d/3));g.gain.exponentialRampToValueAtTime(g1,t0+d);o.connect(g);g.connect(A.destination);o.start(t0);o.stop(t0+d+.05)};
osc('sawtooth',48,80,t,.7,.3,.02);_noise(t,.5,160,1.2,.25);
_noise(t+.15,.9,900,.8,.25);
osc('sawtooth',80,300,t+.55,.75,.3,.02);osc('square',160,520,t+.55,.7,.08,.01);
osc('sine',2000,1300,t+1.1,.55,.1,.005);_noise(t+1.1,.6,2800,6,.2);
osc('sine',140,38,t+1.6,.6,.8,.01);_noise(t+1.6,.4,90,1,.4)}catch(e){}}
function _step(t0,f0,f1,dur,g0,nf,ng){try{_beep('sine',f0,f1,t0,dur,g0);if(nf)_noise(t0,dur*.6,nf,2,ng)}catch(e){}}
function wolfRun(){try{const t=sac().currentTime+.03;[0,.27,.54,.81].forEach((d,i)=>_step(t+d,150-i*8,68,.075,.26,700,.05));const A=sac(),o=A.createOscillator(),g=A.createGain(),l=A.createOscillator(),lg=A.createGain();o.type='sine';o.frequency.setValueAtTime(340,t+1.05);o.frequency.linearRampToValueAtTime(590,t+1.45);o.frequency.linearRampToValueAtTime(505,t+2.1);l.frequency.value=5.2;lg.gain.value=9;l.connect(lg);lg.connect(o.frequency);g.gain.setValueAtTime(0,t+1.05);g.gain.linearRampToValueAtTime(.16,t+1.2);g.gain.linearRampToValueAtTime(.13,t+1.8);g.gain.exponentialRampToValueAtTime(.001,t+2.2);o.connect(g);g.connect(A.destination);o.start(t+1.05);o.stop(t+2.25);l.start(t+1.05);l.stop(t+2.25)}catch(e){}}
function pantherRun(){try{const t=sac().currentTime+.03;[0,.4,.8].forEach(d=>_step(t+d,88,52,.1,.1,380,.03));const A=sac(),o=A.createOscillator(),g=A.createGain(),l=A.createOscillator(),lg=A.createGain(),f=A.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(72,t+1.0);o.frequency.linearRampToValueAtTime(58,t+2.0);f.type='lowpass';f.frequency.value=240;l.frequency.value=9;lg.gain.value=.5;l.connect(lg);lg.connect(g.gain);g.gain.setValueAtTime(0,t+1.0);g.gain.linearRampToValueAtTime(.11,t+1.15);g.gain.linearRampToValueAtTime(.09,t+1.7);g.gain.exponentialRampToValueAtTime(.001,t+2.05);o.connect(f);f.connect(g);g.connect(A.destination);o.start(t+1.0);o.stop(t+2.1);l.start(t+1.0);l.stop(t+2.1)}catch(e){}}
function horseRun(){try{const t=sac().currentTime+.03;const gal=(b)=>{_step(t+b,215,105,.05,.3,1200,.09);_step(t+b+.11,180,88,.05,.28,1000,.08);_step(t+b+.22,245,120,.055,.32,1400,.1)};gal(0);gal(.48);gal(.96);const A=sac(),o=A.createOscillator(),g=A.createGain(),l=A.createOscillator(),lg=A.createGain();o.type='sawtooth';o.frequency.setValueAtTime(880,t+1.3);o.frequency.exponentialRampToValueAtTime(390,t+2.05);l.frequency.value=12;lg.gain.value=42;l.connect(lg);lg.connect(o.frequency);g.gain.setValueAtTime(0,t+1.3);g.gain.linearRampToValueAtTime(.1,t+1.4);g.gain.exponentialRampToValueAtTime(.001,t+2.1);const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=1400;o.connect(f);f.connect(g);g.connect(A.destination);o.start(t+1.3);o.stop(t+2.15);l.start(t+1.3);l.stop(t+2.15)}catch(e){}}
function vehSound(veh){try{if(veh==='vh_wolf'){wolfRun();return}if(veh==='vh_panther'){pantherRun();return}if(veh==='vh_horse'){horseRun();return}if(veh==='vh_sport'){sndFile('sport');return}if(veh==='vh_car')sndFile('car');else if(veh==='vh_jet')sndFile('jet');else if(veh==='vh_dragon')sndFile('dragon');else if(veh==='vh_falcon')sndFile('eagle');else if(veh==='vh_lion')sndFile('lion');else if(veh==='vh_wolf')sndFile('lion');else if(veh==='vh_horse')sndFile('chariot');else if(veh==='vh_supercar')sndFile('sport');else if(veh==='vh_bike')sndFile('car');else if(veh==='vh_phoenix')sndFile('dragon');else if(veh==='vh_panther')sndFile('planet')}catch(e){}}
function giftSound(coins,combo,id){if(id&&giftMedia(id).snd){try{const a=new Audio('/gmedia/'+id+'/snd');a.play().catch(()=>{})}catch(e){}return}
 if(id&&GSIG[id])GSIG[id]();
 else if(coins>=500){chord([131,98],.35,'sine',.22);setTimeout(()=>chord([392,523,659,784],.09,'triangle',.18),60);setTimeout(()=>chord([1047,1319,1568],.07,'triangle',.14),450);sweep(300,2400,1.1,.06)}
 else if(coins>=100){chord([330,415,494,659],.08,'triangle',.16);sweep(600,1600,.5,.05)}
 else chord([659,880],.1,'triangle',.13);
 if(combo>1){const base=700+Math.min(combo,10)*120;setTimeout(()=>chord([base,base*1.25],.06,'square',.07),500)}}
function enterSound(lv){
 if(lv>=3){chord([98,147],.5,'sine',.22);setTimeout(()=>chord([294,370,440,587],.12,'triangle',.16),200);sweep(200,1800,1.4,.07)}
 else if(lv===2){chord([147,220],.35,'sine',.18);setTimeout(()=>chord([440,554,659],.1,'triangle',.14),150)}
 else chord([262,330,392],.1,'triangle',.14)}
function playGift(m){try{if(document.hidden)return;m.__rt=Date.now();{const k=m.gift+'|'+(m.fromId||m.from)+'|'+(m.toId||m.to),g=window.__gcn=window.__gcn||{},e=g[k];m.__n=(e&&m.__rt-e.t<10000?e.n:0)+(m.qty||1);g[k]={n:m.__n,t:m.__rt}}window.__gq=window.__gq||[];window.__gq.push(m);giftNext()}catch(e){}}
function giftLineHtml(m){const n=m.__n||m.qty||1;const gi=(typeof giftArt==='function'&&giftArt(m.gift,'gs'))||(typeof gsvg==='function'&&(gsvg(m.gift)||'<span style="font-size:12px">'+esc(m.icon||'🎁')+'</span>'))||'';
 return `${m.fromId&&typeof uav==='function'?'<span class="gn-av">'+uav(m.fromId,16)+'</span>':''}<span class="gn-n gn-a">${esc(m.from)}</span>${(m.vip>0&&typeof vipB==='function')?'<span class="mch pbart gn-bd">'+vipB(m.vip)+'</span>':''}<em>أرسل</em>${m.toId&&typeof uav==='function'?'<span class="gn-av gn-rv" title="'+esc(m.to)+'">'+uav(m.toId,16)+'</span>':'<span class="gn-n gn-a gn-rn">'+esc(m.to)+'</span>'}<i class="gn-i">${gi}</i><span class="gn-q">×${n}</span>`}
// Visual-only final beat for explicitly marked single-recipient gift events.
function giftAvatarLanding(m, fx, scene, finish, centerRose=false, onAbort){
 if(m.avatarFlight!==true||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return false;
 const id=Number(m.toId);if(!Number.isSafeInteger(id)||id<1)return false;
 const avatarPoint=()=>{
  const avatar=document.querySelector(`#app.inroom #seats .seat.on[data-uid="${id}"] .av`);
  if(!avatar||!avatar.isConnected||!avatar.getClientRects().length||getComputedStyle(avatar).visibility!=='visible')return null;
  const r=avatar.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
  return r.width>0&&r.height>0&&x>=0&&x<=innerWidth&&y>=0&&y<=innerHeight?{x,y,size:Math.min(r.width,r.height)}:null;
 };
 const first=avatarPoint();if(!first||!fx.isConnected)return false;
 const art=giftArt(m.gift,'gs')||gsvg('box','gs');if(!art)return false;
 const landing=document.createElement('div');landing.className='gift-avatar-landing';landing.setAttribute('aria-hidden','true');landing.innerHTML=art;
 Object.assign(landing.style,{position:'fixed',left:'0',top:'0',width:'84px',height:'84px',pointerEvents:'none',transformOrigin:'50% 50%',zIndex:'9'});
 const thumbnail=landing.firstElementChild;
 if(!thumbnail)return false;
 Object.assign(thumbnail.style,{display:'block',width:'100%',height:'100%',objectFit:'contain',animation:'none'});
 // Keep the normal cinematic media intact; the landing beat carries its thumbnail, not a duplicate video.
 const prior=scene?.querySelector('.glionimg img,.glionimg video,.gcanim img,.gfimg img,.gfimg svg');
 const r=prior?.getBoundingClientRect();
 const start=(centerRose&&{x:innerWidth/2,y:innerHeight/2})|| (r&&r.width&&r.height&&r.left+r.width/2>=0&&r.left+r.width/2<=innerWidth&&r.top+r.height/2>=0&&r.top+r.height/2<=innerHeight
  ?{x:r.left+r.width/2,y:r.top+r.height/2}: {x:innerWidth/2,y:innerHeight*.78});
 fx.appendChild(landing);
 const burstMs=centerRose?220:0, lifetime=640;const began=performance.now();
 if(burstMs){
  const glint=document.createElement('div');glint.style.cssText='position:absolute;inset:-14px;pointer-events:none'; landing.appendChild(glint);
  const glow=document.createElement('i'); glow.style.cssText='position:absolute;inset:8%;border-radius:50%;background:radial-gradient(ellipse,#ffdbc09c 0%,#ff90b14d 33%,transparent 68%);';glint.appendChild(glow);
  for(const [left,top,size] of [[14,27,14],[77,14,22],[88,64,13],[25,84,12]]){
   const star=document.createElement('i');Object.assign(star.style,{position:'absolute',left:left+'%',top:top+'%',width:size+'px',height:size+'px',background:'#fff1c9',clipPath:'polygon(50% 0,57% 42%,100% 50%,57% 58%,50% 100%,43% 58%,0 50%,43% 42%)'});glint.appendChild(star);
  }
  glint.animate([{opacity:0,transform:'scale(.8)'},{opacity:1,offset:.34},{opacity:0,transform:'scale(1.21)'}],{duration:300,fill:'both'});
 }
 const paint=(x,y,scale,opacity)=>{landing.style.transform=`translate3d(${x-42}px,${y-42}px,0) scale(${scale})`;landing.style.opacity=String(opacity);};
 paint(start.x,start.y,1,1);
 const draw=now=>{
  if(!landing.isConnected){if(onAbort)onAbort();return;} // Cleanup removed the effect; release any side element we own.
  if(document.hidden){landing.remove();finish();return;}
  const target=avatarPoint();if(!target){landing.remove();finish();return;}
  const elapsed=now-began;if(elapsed<burstMs){const k=Math.max(0,elapsed)/burstMs;paint(start.x,start.y,1.04+.17*Math.sin(k*Math.PI/2),Math.min(1,.55+k*5));requestAnimationFrame(draw);return;}
  const u=Math.max(0,Math.min(1,(elapsed-burstMs)/lifetime)),p=Math.min(1,u/.86),ease=p*p*(3-2*p);
  const x=start.x+(target.x-start.x)*ease;
  const y=start.y+(target.y-start.y)*ease-32*Math.sin(Math.PI*p);
  const inside=Math.min(.42,target.size/84*.8),scale=u<.86?(burstMs?1.21:1)-((burstMs?1.21:1)-inside)*ease:inside*(1-(u-.86)/.14);
  paint(x,y,Math.max(0,scale),u<.86?1:1-(u-.86)/.14);
  if(u<1)requestAnimationFrame(draw);else{landing.remove();finish();}
 };
 window.__gfxUntil=Math.max(window.__gfxUntil||0,Date.now()+lifetime+burstMs);
 requestAnimationFrame(draw);return true;
}

// Combo stream (C3): a press-and-repeat combo pours the gifts out of the combo button instead of
// stacking full-room scenes. Approved C3 shape: one 140x140 sprite per gift, 160 ms apart, each
// alive 900 ms, rising with flyUp3 and faded to 0 at 52% of the path. The 52% point is anchored to
// the lowest seat in this room (k scales the same keyframes when the room has more seat rows than
// the fixture did), so no sprite ever covers a seat. Single gifts keep the existing scene untouched.
const ZLS_GAP=160,ZLS_LIFE=900,ZLS_MAX=13;
let zlsQ=[],zlsT=0,zlsLive=0;
function zlsCss(){if(document.getElementById('zl-gfs-css'))return;const st=document.createElement('style');st.id='zl-gfs-css';st.textContent='@keyframes zlFlyUp3{0%{transform:translateY(0);opacity:0}8%{transform:translateY(calc(-40px * var(--zlk,1)));opacity:1}38%{transform:translateY(calc(-170px * var(--zlk,1)));opacity:1}52%{transform:translateY(calc(-255px * var(--zlk,1)));opacity:0}100%{transform:translateY(calc(-470px * var(--zlk,1)));opacity:0}}';document.head.appendChild(st)}
function zlsTop(){let top=Math.round((window.innerHeight||803)*0.741);try{const g=document.querySelector('#micComboStrip .zlcv-go')||document.querySelector('#micComboStrip');if(g){const r=g.getBoundingClientRect();if(r&&r.height>0&&r.top>0)top=Math.round(r.top)}}catch(e){}return top}
function zlsSeatBottom(){let b=0;try{document.querySelectorAll('#seats .seat').forEach(s=>{const r=s.getBoundingClientRect();if(r.height>0&&r.bottom>b)b=r.bottom})}catch(e){}return Math.round(b)}
function zlsSpawn(it){const fx=$('#fx');if(!fx)return;zlsCss();zlsLive++;
 const top=zlsTop(),seatB=zlsSeatBottom();
 let avail=top-seatB-6; if(!(avail>0))avail=120; if(avail>255)avail=255;
 const k=Math.round((avail/255)*1000)/1000;
 const d=document.createElement('div');d.className='gfa';d.dataset.zls='1';d.style.paddingTop=top+'px';d.style.setProperty('--zlk',String(k));
 d.innerHTML='<div class="gfimg">'+(it.art||gsvg('box','ga'))+'</div>';
 const im=d.querySelector('.gfimg');if(im){im.style.transition='none';im.style.animation='zlFlyUp3 '+ZLS_LIFE+'ms cubic-bezier(.3,.7,.4,1) both'}
 fx.appendChild(d);requestAnimationFrame(()=>d.classList.add('on'));
 setTimeout(()=>{zlsLive=Math.max(0,zlsLive-1);try{d.remove()}catch(e){}},ZLS_LIFE+80);
 window.__gfxUntil=Math.max(window.__gfxUntil||0,Date.now()+ZLS_LIFE)}
function zlsDrain(){zlsT=0;const it=zlsQ.shift();if(!it)return;zlsSpawn(it);if(zlsQ.length)zlsT=setTimeout(zlsDrain,ZLS_GAP)}
function zlStream(m,n){try{
 // No cap on queued gifts: the drain is one sprite every ZLS_GAP ms and live sprites are already bounded
 // by ZLS_LIFE, so a long combo only plays out later. Before this, the 14th and every later gift in the
 // same window returned true without a sprite and without its chat line - a silent drop.
 const art=giftAnim(m.gift)||giftFull(m.gift)||gsvg('box','ga');
 zlsQ.push({art});if(!zlsT)zlsDrain();
 if(window.chatNote){if(zlNormalGift(m)){zlGiftNote(m)}
  else{const isV2=m.gift&&m.gift.startsWith('v_');const gk=m.gift+'|'+(m.fromId||m.from)+'|'+(m.toId||m.to),L=window.__lgn,now2=Date.now();
  if(L&&L.k===gk&&L.el&&L.el.isConnected&&now2-L.t<10000){const q=L.el.querySelector('.gn-q');if(q){q.textContent='×'+(m.__n||n);q.classList.remove('pop');void q.offsetWidth;q.classList.add('pop')}L.t=now2}
  else{const el=chatNote('<div class="gnote g2'+((m.coins||0)>=1000?'':' sm')+'">'+(isV2?'<span class="vbc">'+CROWN+'</span>':'')+giftLineHtml(m)+'</div>');window.__lgn={k:gk,el,t:now2}}}}
 return true}catch(e){return false}}


/* --- gift chat notification (normal gifts only). Isolated scope: display path only. --- */
function zlNormalGift(m){try{
 if(!m||typeof m.gift!=='string'||!m.gift)return false;
 if(m.gift==='fb_lucky'||m.gift==='custom')return false;         /* football + custom: untouched */
 const cat=window.__zlGiftCat;if(!cat)return false;               /* catalog not loaded -> never guess */
 const g=cat[m.gift];if(!g)return false;
 return !g.lucky&&g.cat!=='luck'&&g.cat!=='football';
}catch(e){return false}}
(function(){var tries=0;var t=setInterval(function(){
 try{if(++tries>240){clearInterval(t);return}
  if(typeof cfg!=='function')return;
  cfg().then(function(c){var map={};((c&&c.gifts)||[]).forEach(function(g){map[g.id]=g});window.__zlGiftCat=map}).catch(function(){});
  clearInterval(t)}catch(e){}},250)})();
(function(){var st=document.createElement('style');st.id='zlg2css';
 st.textContent='#app.inroom #chat .msg .mw.zlg2{flex:1 1 auto!important;width:auto!important;max-width:100%!important;align-self:stretch!important;min-width:0!important}'
 +'.zlg2 .zlg2b{display:block!important;width:100%!important;max-width:none!important;background:transparent!important;background-image:none!important;border:0!important;box-shadow:none!important;padding:0!important}'
 +'.zlg2 .mtx{display:flex;align-items:center;gap:6px;flex-wrap:nowrap;width:auto;max-width:none}'
 +'.zlg2 .zlg2a{position:relative;display:inline-block;width:26px;height:26px;flex:none;vertical-align:middle}'
 +'.zlg2 .zlg2a img,.zlg2 .zlg2a svg{width:26px;height:26px;display:block}'
 +'.zlg2 .zlg2n{position:absolute;left:-16px;top:-10px;color:#fbbf24;font-size:12px;line-height:1;opacity:.85;text-shadow:0 1px 2px #000;font-weight:700}'+ '@media (max-width:340px){.zlg2 .zlg2n{left:-8px;top:-9px}}'
 +'.zlg2 .zlg2t{color:#eef2f8;flex:0 0 auto!important;white-space:nowrap!important;min-width:0}.zlg2 .zlg2t b{display:inline!important;font-weight:700}.zlg2 .mtx{flex-direction:row!important}';
 (document.head||document.documentElement).appendChild(st)})();
function zlGiftNote(m){try{
 const n=+m.qty;if(!Number.isInteger(n)||n<1)return null;        /* executed count only, never __n */
 const art=(typeof giftArt==='function'&&giftArt(m.gift,'gs'))||(typeof gsvg==='function'&&gsvg(m.gift))||'';
 const fr=m.fr||'';const sz=(/^fr_vip/.test(fr)||(typeof isCrownFrame==='function'&&isCrownFrame(fr)))?30:(fr?46:34);
 const bd=(typeof zlBadgeStrip==='function')?zlBadgeStrip(m.vip||0,m.lvl||0,m.clvl||0):'';
 const av=(typeof uav==='function'&&m.fromId)?uav(m.fromId,sz,{fr:fr,banner:'top',chat:1}):'';
 if(typeof chatNote!=='function')return null;
 return chatNote(av+'<div class="mw zlg2"><div class="mhd"><div class="mn"><span class="mname"><b>'+esc(m.from||'')+'</b></span></div><div class="mch pbart">'+bd+'</div></div><div class="bb zlg2b"><div class="mtx"><span class="zlg2t">أرسل هدية إلى <b>'+esc(m.to||'')+'</b> '+esc(m.name||'')+'</span><span class="zlg2a">'+art+'<b class="zlg2n">×'+n+'</b></span></div></div></div>');
}catch(e){return null}}

function giftNext(){const q=window.__gq;if(!q.length){window.__gqp=0;return}
 const m=q.shift();setTimeout(()=>{try{if(window.__gq&&window.__gq.length)giftNext()}catch(e){}},0);if((m.__rt||0)<(window.__resumeAt||0)){giftNext();return}const fx=$('#fx');if(!fx){giftNext();return}const gen=window.__gEpoch=(window.__gEpoch||0)+1;const own=()=>gen===window.__gEpoch;
 const LOW=document.body.classList.contains('lowgfx');
 const now=Date.now();const key=m.gift+'|'+m.from+'|'+m.to;const cb=window.__combo||{};let n=1;
 if(cb.key===key&&now-cb.t<5000){n=cb.n+1}window.__combo={key,n,t:now};
 if(n>1&&!LOW){if(zlStream(m,n))return}
 const gm0=giftMedia(m.gift);const isCin=LKG(m.gift)||m.gift==='falcon'||!!gm0.cinema;const isFlag=/^c_/.test(m.gift||'');const dur=m.gift==='v_whale'?6000:m.gift==='v_lion'?4500:gm0.anim?(isCin?(LKG(m.gift)?7400:(gm0.dur||7400)):(LOW?Math.min(gm0.dur||4000,3000):(gm0.dur||4000))):isFlag?(LOW?2800:3400):(m.coins||0)>=1000?(LOW?2600:3200):(m.coins||0)>=100?2400:1800;
 window.__fxUntil=Date.now()+dur;if(!isCin)giftSound(m.coins||0,n,m.gift);
 const art=giftAnim(m.gift)||giftFull(m.gift)||gsvg('box','ga');
 const combo=n>1?`<div class="gcombo">×${n}</div>`:'';
 const txt=`<div class="gtxt">${esc(m.from)} أهدى ${esc(m.to)} ${esc(m.name)}${m.qty>1?' ×'+m.qty:''}</div>`;
 const c=m.coins||0;
 let d=document.createElement('div');
 if(m.gift==='v_whale'||m.gift==='v_lion'){
  d.className='gcin g-'+m.gift;
  const pts=m.gift==='v_whale'?'<div class="gcp bub">'+('<i></i>'.repeat(12))+'</div>':'<div class="gcp spk">'+('<i></i>'.repeat(12))+'</div>';
  d.innerHTML=m.gift==='v_whale'?`<div class="gcanim wl"><img class="wl-t" src="https://farag22.github.io/zaat-live-assets/art/gifts/anim/whale_tail.webp" alt="" decoding="async"><img class="wl-b" src="https://farag22.github.io/zaat-live-assets/art/gifts/anim/whale_body.webp" alt="" decoding="async"><img class="wl-f" src="https://farag22.github.io/zaat-live-assets/art/gifts/anim/whale_fin.webp" alt="" decoding="async"></div>${LOW?'':pts}${combo}`:m.gift==='v_lion'?`<div class="gcanim ln"><img class="ln-fh" src="https://farag22.github.io/zaat-live-assets/art/gifts/anim/lion_fh.webp" alt="" decoding="async"><img class="ln-ff" src="https://farag22.github.io/zaat-live-assets/art/gifts/anim/lion_ff.webp" alt="" decoding="async"><img class="ln-b" src="https://farag22.github.io/zaat-live-assets/art/gifts/anim/lion_body.webp" alt="" decoding="async"><img class="ln-nh" src="https://farag22.github.io/zaat-live-assets/art/gifts/anim/lion_nh.webp" alt="" decoding="async"><img class="ln-nf" src="https://farag22.github.io/zaat-live-assets/art/gifts/anim/lion_nf.webp" alt="" decoding="async"></div>${LOW?'':pts}${combo}`:`<div class="gcanim"><img src="https://farag22.github.io/zaat-live-assets/art/gifts/anim/${m.gift}.webp" alt="" decoding="async"></div>${LOW?'':pts}${combo}`;
  if(m.gift==='v_lion')setTimeout(()=>{const ap=document.getElementById('app');if(ap){ap.classList.add('gshake');setTimeout(()=>ap.classList.remove('gshake'),450)}},1500);
 }else if(gm0.anim){const gm=gm0;d.className='gcin g-'+m.gift;
  const lfix=isCin;
  if(lfix){d.classList.add('g-lionshow');
   const vid=gm0.wm&&VWEBM&&!LOW;
   d.innerHTML=`<div class="glionnote gl2">${giftLineHtml(m)}</div><div class="glionstage"><div class="glionimg">${vid?`<video src="/gmedia/${m.gift}.webm" muted playsinline preload="auto"></video>`:`<img alt="">`}</div></div>`;
  }else d.innerHTML=`<div class="gcanim" style="animation:gcrossG ${dur}ms linear forwards">${giftAnimEl(m.gift)||''}</div>${LOW?'':`<div class="gcp spk">${'<i></i>'.repeat(10)}</div>`}${combo}`;
 }else if(c>=1000||isFlag){const isV=m.gift&&m.gift.startsWith('v_');d.className='gfc g-'+m.gift+(isV?' vipg':'');
  d.innerHTML=`<div class="gfglow"></div><div class="gfimg">${art}</div>${LOW?'':'<div class="gfpt">'+('<i></i>'.repeat(8))+'</div>'}${combo}`;
 }else if(c>=100){d.className='gfb';
  d.innerHTML=`<div class="gfimg">${art}${LOW?'':'<span class="gfshim"></span>'}</div>${LOW?'':'<div class="gfpt">'+('<i></i>'.repeat(6))+'</div>'}${txt}${combo}`;
 }else{d.className='gfa';
  d.innerHTML=`<div class="gfimg">${art}</div>${txt}${combo}`;
 }
 if(window.chatNote){if(zlNormalGift(m)){zlGiftNote(m)}else{const isV2=m.gift&&m.gift.startsWith('v_');const gk=m.gift+'|'+(m.fromId||m.from)+'|'+(m.toId||m.to),L=window.__lgn;if(L&&L.k===gk&&L.el&&L.el.isConnected&&now-L.t<10000){const q=L.el.querySelector('.gn-q');if(q){q.textContent='×'+(m.__n||1);q.classList.remove('pop');void q.offsetWidth;q.classList.add('pop')}L.t=now}else{const el=chatNote(`<div class="gnote g2${c>=1000?'':' sm'}">${isV2?'<span class="vbc">'+CROWN+'</span>':''}${giftLineHtml(m)}</div>`);window.__lgn={k:gk,el,t:now}}}}
 // Keep the common chat item, gift tone and repeat count; keep the approved scene and let the landing ride on it.
 if(m.gift==='rose'){
  const badge=combo?d.querySelector('.gcombo'):null;
  let done=false,fb=0;
  // One advance per gift. The landing's finish, its abort callback and the fallback timer are the
  // same step: whoever gets there first advances the queue once, and the others find done set.
  const land=()=>{
   if(done)return;done=true;
   clearTimeout(fb);
   try{badge?.remove()}catch(e){}
   try{d.remove()}catch(e){}
   if(own())giftNext();
  };
  if(giftAvatarLanding(m,fx,d,land,true,land)){
   fx.appendChild(d);
   // Burst: a rapid repeat of the same gift to the same person starts the next one early (350ms)
   // instead of waiting for this landing to finish. The landing keeps running and removes itself;
   // the epoch guard stops it from advancing the queue a second time.
   // no pacing: every gift starts the moment it arrives, so the animation rate equals the press rate
   if(badge)fx.appendChild(badge);
   // Queue guard: the rose advances only from the landing callbacks, so a paused or hidden page must not freeze it.
   fb=setTimeout(land,1200);
   window.__gfxUntil=Math.max(window.__gfxUntil||0,Date.now()+dur+450);
   d.classList.add('out');
   return;
  }
 }
 fx.appendChild(d);
 const finishScene=()=>{if(!d.isConnected)return;const end=()=>{d.remove();giftNext()};
  // Start the final landing only after the standard gift playback phase.
  if(giftAvatarLanding(m,fx,d,end)){d.classList.add('out');return;}
  d.classList.add('out');setTimeout(()=>{if(d.isConnected)end()},420);
 };
 if(isCin){const img=d.querySelector('.glionimg'),med=img&&img.querySelector('img,video');let au=null;const teddy=m.gift==='c_mxl5610c';let teddyWait=false,teddyDone=false,teddyTimer=0,teddyProgress=0;
  const teddyStage=teddy&&d.querySelector('.glionstage');if(teddyStage)teddyStage.style.visibility='hidden';
  const showTeddy=()=>{if(teddyStage&&!teddyDone&&d.isConnected)teddyStage.style.visibility='';};try{if(gm0.snd){au=new Audio('/gmedia/'+m.gift+'/snd');au.preload='auto'}}catch(e){}
  if(m.gift==='rocket'&&med&&med.tagName==='VIDEO'){med.addEventListener('playing',()=>{const a=document.getElementById('app');if(!a)return;a.classList.remove('zlshake');void a.offsetWidth;a.classList.add('zlshake');setTimeout(()=>a.classList.remove('zlshake'),1300)},{once:true})}
  let medBlob=null;
  const medOk=new Promise(r=>{if(!med)return r();if(med.tagName==='VIDEO'){if(med.readyState>=2)return r();med.addEventListener('loadeddata',()=>r(),{once:true});med.addEventListener('error',()=>r(),{once:true})}else{fetch('/gmedia/'+m.gift+'.webp').then(x=>x.ok?x.blob():null).then(b=>{medBlob=b;r()}).catch(()=>r())}});
  const auOk=new Promise(r=>{if(!au)return r();if(au.readyState>=3)return r();au.addEventListener('canplaythrough',()=>r(),{once:true});au.addEventListener('error',()=>r(),{once:true})});
  const SH=m.gift==='shaabi';const ended={v:!teddy&&!(med&&med.tagName==='VIDEO'),a:!au,lion:LKG(m.gift)};if(SH)setTimeout(()=>{ended.a=true;ended.v=true;try{au&&au.pause()}catch(e){}fin()},(gm0.dur||11000)+1500);if(LKG(m.gift)&&med&&med.tagName==='VIDEO'&&!document.body.classList.contains('lowgfx')){const cv=document.createElement('canvas');cv.width=48;cv.height=28;cv.className='gbgc';d.insertBefore(cv,d.firstChild);{const W=innerWidth,H=innerHeight,sc=Math.max(W/48,H/28)*1.08;cv.style.cssText='left:'+((W-48*sc)/2)+'px;top:'+((H-28*sc)/2)+'px;transform:scale('+sc+')'}const cx=cv.getContext('2d');const tk=()=>{if(!d.isConnected)return;try{cx.drawImage(med,0,0,48,28)}catch(e){}setTimeout(tk,160)};tk()}const fin=()=>{if(ended.lion||!ended.v||!ended.a||teddyWait)return;if(d.dataset.fin)return;d.dataset.fin=1;if(teddy){teddyDone=true;clearTimeout(teddyTimer);clearInterval(teddyProgress);try{au?.pause()}catch(e){}}setTimeout(()=>{finishScene()},120)};const visualDone=()=>{ended.v=true;fin();if(teddy&&!ended.a)setTimeout(()=>{ended.a=true;fin()},250);};if(med&&med.tagName==='VIDEO'){med.addEventListener('ended',visualDone);med.addEventListener('timeupdate',()=>{try{const D=med.duration;if(D&&isFinite(D)&&D>0&&med.currentTime>=D-0.05)visualDone()}catch(e){}});med.addEventListener('error',()=>{ended.v=true;ended.a=true;fin()},{once:true});const armEnd=()=>{const D=(isFinite(med.duration)&&med.duration>0)?med.duration*1000:(gm0.dur||4000);setTimeout(visualDone,D+2000)};if(med.readyState<1)med.addEventListener('loadedmetadata',armEnd,{once:true});else armEnd();}if(au){au.addEventListener('ended',()=>{ended.a=true;fin()});au.addEventListener('error',()=>{ended.a=true;fin()},{once:true})}const teddyStill=node=>{if(!teddy)return;teddyWait=true;ended.v=false;
   const fail=()=>{if(teddyDone||!d.isConnected)return;teddyWait=false;ended.v=true;ended.a=true;fin()};
   if(!node){fail();return;}
   node.addEventListener('error',fail,{once:true});
   node.addEventListener('load',()=>{if(teddyDone||!d.isConnected)return;showTeddy();window.__gfxUntil=Math.max(window.__gfxUntil||0,Date.now()+7900);teddyTimer=setTimeout(()=>{teddyWait=false;visualDone()},7000)},{once:true});
  };if(teddy&&med?.tagName==='VIDEO'){med.addEventListener('playing',showTeddy,{once:true});med.addEventListener('error',()=>{if(img.classList.contains('go'))swapWebp()},{once:true});}const swapWebp=()=>{try{if(!img||!img.isConnected||img.querySelector('img'))return;if(teddy){if(teddyDone)return;clearInterval(teddyProgress);teddyStage.style.visibility='hidden';}img.innerHTML='';const ni=new Image();ni.alt='';if(teddy)teddyStill(ni);ni.src='/gmedia/'+m.gift+'.webp';img.appendChild(ni);if(!teddy){ended.v=true;fin()}}catch(e){}};const tryPlay=(v,again)=>{try{const pr=v.play();if(pr&&pr.catch)pr.catch(()=>{if(again)setTimeout(()=>tryPlay(v,false),600);else swapWebp()})}catch(e){if(again)setTimeout(()=>tryPlay(v,false),600);else swapWebp()}};const go=()=>{if(!d.isConnected||teddyDone)return;if(teddy&&med?.tagName==='IMG'){teddyStill(medBlob?med:null);if(teddyDone)return;}if(med&&med.tagName==='IMG'&&medBlob&&!med.src){try{med.src=URL.createObjectURL(medBlob)}catch(e){med.src='/gmedia/'+m.gift+'.webp'}}if(img)img.classList.add('go');if(med&&med.tagName==='VIDEO'){try{med.currentTime=0}catch(e){}if(teddy&&med.error)swapWebp();else tryPlay(med,true);if(teddy&&med.isConnected){let last=med.currentTime,lastChange=performance.now();teddyProgress=setInterval(()=>{
   if(teddyDone||!d.isConnected||!med.isConnected||med.ended){clearInterval(teddyProgress);return;}
   const now=performance.now();if(document.hidden||med.seeking||med.currentTime>last+.01){last=med.currentTime;lastChange=now;return;}
   if(now-lastChange>=1800)swapWebp();
  },200);}setTimeout(()=>{try{if(med.isConnected&&med.paused)swapWebp()}catch(e){}},2600)}if(au){try{au.currentTime=0;au.play().catch(()=>{ended.a=true;fin()})}catch(e){ended.a=true;fin()}}};
  Promise.race([Promise.all([medOk,auOk]),new Promise(r=>setTimeout(r,4000))]).then(()=>requestAnimationFrame(()=>{go();if(!LKG(m.gift)){window.__gfxUntil=Math.max(window.__gfxUntil||0,Date.now()+Math.max(dur,6000)+450);if(ended.v&&ended.a)fin();if(teddy||!ended.v||!ended.a)setTimeout(()=>{teddyWait=false;ended.v=ended.a=true;fin()},((med&&med.tagName==='VIDEO'&&isFinite(med.duration)&&med.duration>0?med.duration*1000:(gm0.dur||4000))+2000))}}));}
 requestAnimationFrame(()=>d.classList.add('on'));
 window.__gfxUntil=Math.max(window.__gfxUntil||0,Date.now()+dur+450);
 if(!isCin||LKG(m.gift))setTimeout(finishScene,dur)}
// ---------- room ----------
let lastSp=[];function applySpeak(){document.querySelectorAll('.seat[data-uid]').forEach(e=>{const on=lastSp.includes(e.dataset.uid);if(e.classList.contains('speak')===on)return;e.classList.toggle('speak',on);if(on)ringFit(e)})}
function ringFit(e){try{const r=e.querySelector('.spk2'),a=e.querySelector('.av');if(!r||!a)return;const sr=e.getBoundingClientRect(),ar=a.getBoundingClientRect();if(!ar.width)return;const D=Math.round(ar.width+12),L=Math.round(ar.left+ar.width/2-sr.left-D/2),T=Math.round(ar.top+ar.height/2-sr.top-D/2),k=D+'/'+L+'/'+T;if(r.dataset.k===k)return;r.dataset.k=k;r.style.cssText='inset:auto;box-sizing:border-box;width:'+D+'px;height:'+D+'px;left:'+L+'px;top:'+T+'px'}catch(x){}}
addEventListener('resize',()=>{try{document.querySelectorAll('.seat.speak').forEach(ringFit)}catch(e){}});
IC.wave='<path d="M8 12.5V6a1.5 1.5 0 013 0v5.5m0-6a1.5 1.5 0 013 0V11m0-4.5a1.5 1.5 0 013 0V11m0-3a1.5 1.5 0 013 0v5.5c0 4-2.5 6.5-6.5 6.5s-5.5-1.5-6.5-5L5.5 12c-.5-1.4 1.5-2.4 2.4-1l1.1 1.5"/>';
function waveSheet(gs,ws){const st=gs();if(!st)return;if(!(me.cards>0)){toast('لا تملك بطاقات تحية. اشترِ من المتجر');return}
 const sh=document.createElement('div');sh.className='sheet';const others=st.users.filter(u=>u.id!==me.id);
 sh.innerHTML=`<div class="sbox"><div class="gtop"><b style="font-size:17px">ألقِ التحية على</b><span class="muted">${me.cards} بطاقة</span></div>${others.length?others.map(u=>`<button class="lrow" data-u="${u.id}" style="width:100%;color:#fff;font-family:inherit;text-align:right">${uav(u.id,/^fr_vip/.test(u.fr||'')?36:(u.fr?46:36),u)}<b>${esc(u.name)}</b>${vipB(u.vip)}</button>`).join(''):'<p class="muted">لا يوجد أحد آخر في الغرفة بعد</p>'}<button class="btn g" id="x">إلغاء</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 sh.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{sh.remove();ws.send(JSON.stringify({t:'hi',to:+b.dataset.u}))})}
function moreSheet(){const st=window.__st||null;const own=st&&(st.owner===me.id||me.role==='admin');const rmod=st&&(me.role==='mod'||(st.mods||[]).includes(me.id));
 const cell=(a,col,icn,t,sub)=>`<button class="gcell" data-a="${a}" style="padding:14px 2px!important"><span style="color:${col}">${ic(icn)}</span><b>${t}</b>${sub?`<small class="mgs">${sub}</small>`:''}</button>`;
 const runA=async(a,sh)=>{if(a==='cls'){if(!confirm('إغلاق الغرفة نهائيًا؟'))return;sh.remove();try{await api('rooms/'+rid+'/close',{})}catch(e){toast(e.message)}return}if(a==='clrchat'){if(!confirm('مسح كل رسائل الدردشة للجميع؟'))return;sh.remove();if(ws&&ws.readyState===1)ws.send(JSON.stringify({t:'clear_chat'}));return}
  if(a==='g_play'||a==='g_set'){sh.remove();const L=a==='g_play'?[['gm','#c4b5fd','game','الألعاب'],['fxopt','#fcd34d','gift','التأثيرات','إخفاء تأثيرات الهدايا والمركبات (لك فقط)'],['snd','#7dd3fc','spk','مؤثرات','أصوات الغرفة']]:[['ttl','#7dd3fc','edit','العنوان'],['tpc','#86efac','topic','الموضوع'],['stc','#c4b5fd','users','عدد المقاعد'],['rpw','#fbbf24','lock','كلمة المرور'],['ban','#fca5a5','clock','مدة الحظر'],['cov','#6ee7b7','img','غلاف الكرت'],['rinfo','#7dd3fc','topic','معلومات الغرفة']];return subSheet(a==='g_play'?'الألعاب والمؤثرات':'إعدادات الغرفة',L.map(x=>cell(x[0],x[1],x[2],x[3],x[4])).join(''))}
  sh.remove();if(a==='roomreport'){const id=window.__roomId||rid;if(id&&window.zlReport)window.zlReport('room',+id,document.querySelector('.rt b')?.textContent||'');return}if(a==='fxopt')return fxOptSheet();if(a==='micmode')return micModeSheet();if(a==='snd')return sndSheet(ws);if(a==='music')return musicSheet();if(a==='invite'){ws.send(JSON.stringify({t:'invite'}));toast('تم نشر الدعوة في المحادثة');return}if(a==='ttl')return roomTitleSheet();if(a==='cov')return roomCoverSheet();if(a==='tpc')return roomTopicSheet();if(a==='ann')return roomAnnSheet();if(a==='ban')return banMinSheet();if(a==='stc')return seatCountSheet();if(a==='rpw')return roomPassSetSheet();if(a==='gcn')return gcSheet();$('#'+a).click()};
 const wire=sh=>{document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();sh.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>runA(b.dataset.a,sh))};
 window.subSheet=(t,h)=>{const sh=document.createElement('div');sh.className='sheet';sh.innerHTML=`<div class="sbox"><div class="gtop"><b style="font-size:17px">${t}</b></div><div class="ggrid" style="grid-template-columns:repeat(3,1fr)">${h}</div><button class="btn g" id="x">إغلاق</button></div>`;wire(sh)};
 const sh=document.createElement('div');sh.className='sheet';
 sh.innerHTML=`<div class="sbox"><div class="ggrid" style="grid-template-columns:repeat(3,1fr)">${cell('music','#f9a8d4','note','موسيقى')}${(own||rmod)?cell('micmode','#86efac','mic','وضع المايك'):''}${own?cell('th','#f9a8d4','palette','الخلفية'):''}${cell('invite','#86efac','send','دعوة')}${window.zlReport?cell('roomreport','#fca5a5','flag','الإبلاغ عن الغرفة'):''}${own?cell('gcn','#fde68a','gift','عداد الهدايا'):''}${(own||rmod)?cell('ann','#fbbf24','mega','الإعلان'):''}${cell('g_play','#c4b5fd','game','الألعاب والمؤثرات')}${own?cell('g_set','#7dd3fc','edit','إعدادات الغرفة'):cell('rinfo','#7dd3fc','topic','معلومات الغرفة')}</div><div class="mdang">${own?'<button class="gcell dg" data-a="cls"><span>'+ic('x')+'</span><b>إغلاق الغرفة</b></button>':''}${(own||rmod)?'<button class="gcell dg" data-a="clrchat"><span>'+ic('trash')+'</span><b>مسح الدردشة</b></button>':''}<button class="gcell dg" data-a="bk"><span>${ic('out')}</span><b>خروج</b></button></div><button class="btn g" id="x">إغلاق</button></div>`;
 wire(sh)}
function banMinSheet(){const sh=document.createElement('div');sh.className='sheet';const cur=(window.__room&&window.__room.ban_min)||10;
 sh.innerHTML=`<div class="sbox"><b>مدة حظر المطرود من الغرفة</b><p class="muted" style="margin:8px 0">عند طرد شخص من الغرفة لا يستطيع دخولها قبل انتهاء هذه المدة</p><div class="chips cs" style="justify-content:center">${[5,10,30,60].map(n=>`<button class="chip ${n===cur?'on':''}" data-bm="${n}">${n} دقيقة</button>`).join('')}</div><button class="btn g" id="x" style="margin-top:12px">إغلاق</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 sh.querySelectorAll('[data-bm]').forEach(b=>b.onclick=()=>{ws.send(JSON.stringify({t:'banmin',min:+b.dataset.bm}));window.__room=Object.assign(window.__room||{},{ban_min:+b.dataset.bm});sh.querySelectorAll('[data-bm]').forEach(x=>x.classList.toggle('on',x===b));toast('مدة الحظر: '+b.dataset.bm+' دقيقة')})}
function roomCoverSheet(){const cur=(window.__room&&window.__room.cover)||'';
 const sh=document.createElement('div');sh.className='sheet';
 sh.innerHTML=`<div class="sbox"><b style="font-size:17px">غلاف كرت الغرفة</b><p class="muted" style="margin:6px 0">يظهر على كرت غرفتك في الرئيسية. اختر من المعرض أو ارفع صورة من هاتفك</p>
 <div class="cvgal">${COVN.map((n,i)=>`<button class="cvt ${cur==='gal:'+(i+1)?'on':''}" data-cv="gal:${i+1}"><img src="https://farag22.github.io/zaat-live-assets/art/covers/${n}.webp" alt="" loading="lazy"></button>`).join('')}<button class="cvt up ${cur==='up'?'on':''}" id="cvup2">رفع<br>صورة</button></div><input type="file" id="cvf2" accept="image/*" hidden>
 <div class="err" id="cve"></div><button class="btn g" id="x">إغلاق</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 const save=async body=>{const key=rid;try{await api('rooms/'+key+'/cover',body);if(rid===key&&window.__room){window.__room.cover=body.img?'up':(body.cover||'');roomHeaderCover(window.__room,!!body.img);rcSave(key,window.__room)}sh.remove();toast('تم حفظ غلاف الكرت')}catch(e){sh.querySelector('#cve').textContent=e.message}};
 sh.querySelectorAll('[data-cv]').forEach(b=>b.onclick=()=>save({cover:b.dataset.cv}));
 sh.querySelector('#cvup2').onclick=()=>sh.querySelector('#cvf2').click();
 sh.querySelector('#cvf2').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=await cropEditor(f);if(d)save({img:d})}catch(e2){sh.querySelector('#cve').textContent='تعذر قراءة الصورة'}}}
function roomTitleSheet(){const sh=document.createElement('div');sh.className='sheet';const cur=(document.querySelector('.rt b')||{}).textContent||'';
 sh.innerHTML=`<div class="sbox"><b>عنوان الغرفة</b><input id="rt1" maxlength="40" value="${esc(cur)}" style="width:100%;margin-top:10px"><div class="err" id="e"></div><button class="btn" id="go">حفظ</button><button class="btn g" id="x">إلغاء</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 sh.querySelector('#go').onclick=async()=>{try{await api('rooms/'+rid+'/title',{title:sh.querySelector('#rt1').value});sh.remove();toast('تم تغيير العنوان')}catch(e){sh.querySelector('#e').textContent=e.message}}}
function roomTopicSheet(){const sh=document.createElement('div');sh.className='sheet';const cur=(document.querySelector('#rtp')||{}).textContent||'';
 sh.innerHTML=`<div class="sbox"><b>موضوع الغرفة</b><div class="muted" style="margin:4px 0 8px">يظهر تحت اسم الغرفة وفي بطاقتها بالرئيسية (حتى 80 حرفاً)</div><input id="rtp1" maxlength="80" value="${esc(cur)}" placeholder="مثال: سهرة طرب ومواويل" style="width:100%"><div class="err" id="e"></div><button class="btn" id="go">حفظ الموضوع</button><button class="btn g" id="x">إلغاء</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 sh.querySelector('#go').onclick=async()=>{try{await api('rooms/'+rid+'/topic',{text:sh.querySelector('#rtp1').value});sh.remove();toast('تم حفظ الموضوع')}catch(e){sh.querySelector('#e').textContent=e.message}}}
function roomAnnSheet(){const sh=document.createElement('div');sh.className='sheet';
 sh.innerHTML=`<div class="sbox"><b>إعلان الغرفة</b><div class="muted" style="margin:4px 0 8px">يظهر لكل الموجودين أعلى الغرفة</div><textarea id="ra1" rows="3" maxlength="120" placeholder="اكتب الإعلان" style="width:100%;background:#120a33;border:1.5px solid #33206e;border-radius:12px;color:#fff;padding:10px;font-family:inherit;resize:none">${esc(window.__ann||'')}</textarea><div class="err" id="e"></div><button class="btn" id="go">نشر الإعلان</button><button class="btn g" id="clr">إزالة الإعلان</button><button class="btn g" id="x">إلغاء</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 const go=async txt=>{try{await api('rooms/'+rid+'/announce',{text:txt});sh.remove();toast(txt?'تم نشر الإعلان':'تمت إزالة الإعلان')}catch(e){sh.querySelector('#e').textContent=e.message}};
 sh.querySelector('#go').onclick=()=>go(sh.querySelector('#ra1').value);sh.querySelector('#clr').onclick=()=>go('')}

const roomControlGlyph=(n)=>{const c={"gift":"#ff6b9d","mail":"#57a8ff","game":"#7ee787","emoji":"#ffd54d","mic":"#67e8f9","micoff":"#ff7b72","chat":"#c9a4ff","send":"#ffb86b","camera":"#6bd6ff","dots":"#e8e2f0"}[n]||"currentColor";return `<svg class="ic" viewBox="1.6 1.6 20.8 20.8" aria-hidden="true" style="color:${c}" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9">${({"gift":"<g transform=\"translate(-1.56 -1.56) scale(1.13)\"><g stroke=\"none\"><path fill=\"#873fa8\" d=\"M5 11h14.9v6.2l-6.3 4.1-8.6-3.1Z\"/><path fill=\"#ea6ab1\" d=\"m4.7 10.9 8.9 2.9v7.5l-8.9-3.1Z\"/><path fill=\"#ab4199\" d=\"m13.6 13.8 6.3-3.5v7l-6.3 4Z\"/><path fill=\"#ffacdc\" d=\"m3 8.7 7-3.2 11 3.4-7.4 3.8Z\"/><path fill=\"#f887c8\" d=\"M3 8.7v3.1l10.6 3.4v-2.5Z\"/><path fill=\"#cd4da3\" d=\"m13.6 12.7 7.4-3.8v3l-7.4 3.3Z\"/><path fill=\"#ffdc83\" d=\"m6.8 7 2.3-1 10.2 3.3-2.2 1.3ZM9 10.6l8-3.6 2 .7-7.7 3.8v8.9l-2.3-.8Z\"/></g><path fill=\"none\" stroke=\"#ffe5a1\" stroke-width=\"1.45\" d=\"M12.5 8.1c-2.1 0-5.6-.8-5.3-3.2.2-1.9 3.1-2.3 5.3 3.2Zm0 0c1.9-5.4 5.6-5.9 6-3.8.4 1.9-2.5 3.4-6 3.8Z\"/></g>","mail":"<path d=\"M4.2 6h15.6c.7 0 1.3.6 1.3 1.3v.5l-8 6a1.8 1.8 0 0 1-2.2 0l-8-6v-.5c0-.7.6-1.3 1.3-1.3Zm16.9 4.5v5.6c0 1.5-1.2 2.7-2.7 2.7H5.6a2.7 2.7 0 0 1-2.7-2.7v-5.6L10 16a3.3 3.3 0 0 0 4 0l7.1-5.5Z\" fill=\"currentColor\" stroke=\"none\"/>","game":"<g stroke=\"none\"><path fill=\"#253680\" d=\"M7.7 7h8.6c2.3 0 3.9 1.8 4.4 3.8l1 4.7c.5 2.6-1.9 4.4-4.1 2.9l-2.4-2H8.8l-2.4 2c-2.2 1.5-4.6-.3-4.1-2.9l1-4.7C3.8 8.8 5.4 7 7.7 7Z\"/><path fill=\"#7d82f7\" d=\"M7.7 5.3h8.6c2.3 0 3.9 1.7 4.4 3.8l1 4.5c.5 2.6-1.9 4.4-4.1 2.9l-2.4-2H8.8l-2.4 2c-2.2 1.5-4.6-.3-4.1-2.9l1-4.5C3.8 7 5.4 5.3 7.7 5.3Z\"/><path fill=\"#b2b6ff\" d=\"M4.3 9.3a3.8 3.8 0 0 1 3.4-3.1h8.6a3.8 3.8 0 0 1 3.4 3.1c-1-1.2-2-1.6-3.4-1.6H7.7c-1.4 0-2.4.4-3.4 1.6Z\"/><circle cx=\"16.4\" cy=\"9.7\" r=\"1.22\" fill=\"#ffca77\"/><circle cx=\"18.5\" cy=\"12\" r=\"1.22\" fill=\"#7fffe0\"/></g><path fill=\"none\" stroke=\"#f5f4ff\" stroke-width=\"1.55\" d=\"M7.7 9.2v4.2m-2.1-2.1h4.2\"/>","emoji":"<g stroke=\"none\"><circle cx=\"12\" cy=\"12.35\" r=\"10.05\" fill=\"#e7972d\"/><circle cx=\"12\" cy=\"11.45\" r=\"9.5\" fill=\"#ffca59\"/><path fill=\"#ffe18e\" d=\"M3.6 10.3a8.6 8.6 0 0 1 16.8 0c-2.3-2.2-5.1-3.4-8.4-3.4s-6.1 1.2-8.4 3.4Z\"/><circle cx=\"6.1\" cy=\"12.8\" r=\"1.3\" fill=\"#f29a68\"/><circle cx=\"17.9\" cy=\"12.8\" r=\"1.3\" fill=\"#f29a68\"/><ellipse cx=\"8.6\" cy=\"10\" rx=\"1.15\" ry=\"1.38\" fill=\"#522e42\"/><ellipse cx=\"15.4\" cy=\"10\" rx=\"1.15\" ry=\"1.38\" fill=\"#522e42\"/><path fill=\"#522e42\" d=\"M7.6 13a.55.55 0 0 1 .56-.62h7.68a.55.55 0 0 1 .56.62 4.45 4.45 0 0 1-8.8 0Z\"/><path fill=\"#fffcf4\" d=\"M8.15 12.48h7.7l-.45 1.15H8.6Z\"/></g>","mic":"<rect x=\"7.7\" y=\"3.3\" width=\"8.6\" height=\"11.8\" rx=\"4.3\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M10 7.4h4m-4 2.7h4\" stroke=\"#12303e\" stroke-width=\"1.35\"/><path d=\"M4.5 11.9a7.5 6 0 0 0 15 0M12 17.9v2.9m-3.4 0h6.8\"/>","micoff":"<path d=\"M7.8 7.1a4.25 4.25 0 0 1 8.4.4v4.9m-1.8 2.1a4.25 4.25 0 0 1-6.65-3.5V9.5M4.5 11.9A7.5 6 0 0 0 15 17.4m4.5-5.5a7.5 6 0 0 1-1 2.9M12 17.9v2.9m-3.4 0h6.8M3.8 3.8l16.4 16.4\" fill=\"none\"/>","chat":"<path d=\"M20.4 7a2.5 2.5 0 0 0-2.5-2.5H6.1A2.5 2.5 0 0 0 3.6 7v7.5A2.5 2.5 0 0 0 6.1 17H7v3l4.6-3h6.3a2.5 2.5 0 0 0 2.5-2.5Z\" fill=\"currentColor\" fill-opacity=\".24\"/><path d=\"M7.8 9.3h8.4m-8.4 3.2h5\"/>","send":"<path d=\"m20.5 4-5 16-3.4-7.2L4 9.5 20.5 4Z\" fill=\"currentColor\" fill-opacity=\".44\"/><path d=\"m12.1 12.8 4.4-4.4\"/>","camera":"<rect x=\"3.5\" y=\"6.5\" width=\"12\" height=\"11\" rx=\"2.5\" fill=\"currentColor\" fill-opacity=\".28\"/><path d=\"m15.5 10 4.6-2.2v8.4l-4.6-2.2\"/>","dots":"<circle cx=\"5\" cy=\"12\" r=\"1.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"1.5\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"19\" cy=\"12\" r=\"1.5\" fill=\"currentColor\" stroke=\"none\"/>"})[n]||''}</svg>`};
function micUI(s){const b=$('#mic');if(!b)return;const L={sit:['mic','اجلس',''],off:['mic','مايك','off'],live:['mic','قفل المايك','live'],self:['micoff','فتح المايك','slock'],muted:['micoff','المايك مقفل','off']}[s];
 b.className='cb mic '+L[2]+(s==='sit'?' sit michide':'')+(s==='live'?' liveon':'');b.setAttribute('aria-label',L[1]);b.title=L[1];if(s==='sit')b.setAttribute('aria-hidden','true');else b.removeAttribute('aria-hidden');b.innerHTML=roomControlGlyph(s==='live'||s==='sit'?'mic':'micoff')}
function camUI(s){const b=$('#cam');if(!b)return;const L={off:['camera','كاميرا','off'],live:['camera','إيقاف','live']}[s];
 b.className='cb cam '+L[2];b.setAttribute('aria-label',L[1]);b.title=L[1];b.innerHTML=roomControlGlyph(L[0])}
// ---------- history (system back button) ----------
let scr='home',skip=false,popping=false;
function pushed(){if(!(history.state&&history.state.z===1))history.pushState({z:1},'')}
(function(){const w=(n,s,deep)=>{const o=window[n];window[n]=function(...a){scr=s;if(s==='home')window.__zlGatePage=0;if(deep)pushed();else if(!popping&&history.state&&history.state.z===1){skip=true;history.back()}return o.apply(this,a)}};
 w('home','home',false);w('topScreen','top',true);w('wallet','wallet',true);w('profile','profile',true);w('enter','room',true);
 history.replaceState({z:0},'');
 // v606: the first-profile page is not a screen you can leave into the app. Back from it lands on the sign-in list.
 window.__zlGate=function(){if(window.__zlGatePage)return;window.__zlGatePage=1;try{const p=profile(true);if(p&&p.catch)p.catch(()=>{})}catch(e){}};
 window.__zlGateBack=function(){window.__zlGatePage=0;scr='home';try{const q=api('logout',{});if(q&&q.catch)q.catch(()=>{})}catch(e){}try{history.replaceState({z:0},'')}catch(e){}try{localStorage.zlWelcomed='1'}catch(e){}try{authView('login')}catch(e){}};
 window.addEventListener('popstate',()=>{if(skip){skip=false;return}if(window.__zlTermsPage){return}if(window.__zlGatePage){window.__zlGateBack();return}const sh=document.querySelectorAll('.sheet');
  if(sh.length){const tp=sh[sh.length-1];const xc=tp.querySelector('#rdb,#pback,#x,#gcx');if(xc)xc.click();else tp.remove();pushed();return}
  if(window.__zlNavLen&&window.__zlNavLen()){window.__zlBack();return}
  if(scr==='store'||scr==='bag'||scr==='dia'||scr==='vip'||scr==='settings'){profile(false);return}if(scr==='diastore'){diaScreen('dia');return}if(scr!=='home'){window.__zlBack?window.__zlBack():(popping=true,home(),popping=false)}})})();
// ---------- exit confirmation on Back at home (isolated) ----------
(function(){try{history.pushState({z:9},'')}catch(e){}
 window.zlExitAsk=function(){if(document.getElementById('zlexit'))return;const inRoom=typeof rid!=='undefined'&&rid;const sh=document.createElement('div');sh.className='sheet';sh.id='zlexit';
  sh.innerHTML='<div class="sbox" style="text-align:center"><b style="font-size:18px">الخروج من التطبيق؟</b><p class="muted" style="margin:8px 0 14px">'+(inRoom?'أنت داخل غرفة الآن، الخروج سيقطع اتصالك بها':'هل تريد إغلاق Zaat Live؟')+'</p><div style="display:flex;gap:10px"><button class="btn g" id="zlstay" style="flex:1">البقاء</button><button class="btn" id="zlquit" style="flex:1">خروج</button></div></div>';
  document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#zlstay').onclick=()=>sh.remove();
  sh.querySelector('#zlquit').onclick=()=>{sh.remove();try{if(window.ZLNative&&ZLNative.exit)return ZLNative.exit();if(window.ZLNative&&ZLNative.minimize)return ZLNative.minimize()}catch(e){}};};
 window.addEventListener('popstate',e=>{if(e.state&&e.state.z===0&&scr==='home'&&!window.__zlBH&&!document.querySelector('.sheet')){try{history.pushState({z:9},'')}catch(x){}window.zlExitAsk()}})})();
// gift effects never replay after the app returns from background (isolated)
(function(){const res=()=>{if(document.hidden)return;window.__resumeAt=Date.now();window.__gq=[];window.__gqp=0;window.__gEpoch=(window.__gEpoch||0)+1;window.__gfxUntil=0;window.__fxUntil=0;const fx=document.getElementById('fx');if(fx)fx.innerHTML=''};
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)res()});window.addEventListener('pageshow',e=>{if(e.persisted)res()});document.addEventListener('resume',res)})();
(async()=>{const ok=await zlGoogleReturn().catch(()=>false);if(ok==='reload')return;if(ok){await waitSplash();rmSplash();try{if(me.gender){await home();if(!me.birthdate&&!sessionStorage.bdlater)setTimeout(agePrompt,900)}else await profile(true)}catch(err){if(err&&err.status===401){try{authView('login')}catch(e){fatalBoot(err)}}else fatalBoot(err)}setTimeout(apkVerCheck,3000)}else boot()})();

function gcSheet(){const st=window.__st||{};const g=st.gcfg||{on:false,mode:'c'};const sh=document.createElement('div');sh.className='sheet';
 sh.innerHTML=`<div class="sbox"><b style="font-size:17px">عداد الهدايا على المايكات</b><p class="muted" style="margin:6px 0">يظهر أسفل اسم كل شخص على المايك مجموع قيمة الهدايا بالعملات التي استلمها في هذه الجلسة (هدية بـ 10000 عملة تضيف 10000). لا يظهر أي عداد إلا عندما تشغّله أنت، والهدايا تُحسب بصمت حتى وهو متوقف فتظهر الأرقام صحيحة كاملة لحظة التشغيل. أنت وحدك (صاحب الغرفة) تتحكم بتشغيله وإيقافه وتصفيره</p><div class="muted" style="margin-top:6px">الحالة</div><div class="chips cs"><button class="chip ${g.on?'on':''}" data-on="1">تشغيل</button><button class="chip ${g.on?'':'on'}" data-on="0">إيقاف</button></div><div class="err" id="e"></div><button class="btn g" id="rs" style="margin-top:10px">تصفير العدادات</button><button class="btn g" id="x">إغلاق</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 const send=o=>{o=Object.assign({mode:'c'},o);try{ws.send(JSON.stringify({t:'gc',...o}))}catch(e){}window.__st=Object.assign(window.__st||{},{gcfg:Object.assign({},(window.__st||{}).gcfg,o.mode?{mode:o.mode}:{},typeof o.on==='boolean'?{on:o.on}:{})})};
 sh.querySelectorAll('[data-on]').forEach(b=>b.onclick=()=>{const on=b.dataset.on==='1';send({on});sh.querySelectorAll('[data-on]').forEach(x=>x.classList.toggle('on',x===b));toast(on?'عداد الهدايا يعمل':'عداد الهدايا متوقف')});
 if(g.on&&g.mode!=='c')send({});
 sh.querySelector('#rs').onclick=()=>{send({reset:true});toast('تم تصفير عدادات الهدايا')}}
function seatCountSheet(){const r=window.__room||{};const rid=window.__roomId;const cur=r.seats||15;const sh=document.createElement('div');sh.className='sheet';
 sh.innerHTML=`<div class="sbox"><b style="font-size:17px">عدد مقاعد الغرفة</b><p class="muted" style="margin:6px 0">يُطبَّق فورًا على الموجودين، ومن يجلس على مقعد محذوف ينزل تلقائيًا</p><div class="chips cs">${([5,9,15,20].includes(cur)?[5,9,15,20]:[5,9,15,20,cur].sort((a,b)=>a-b)).map(n=>`<button class="chip ${n===cur?'on':''}" data-st="${n}">${n} مقعد</button>`).join('')}</div><div class="err" id="e"></div><button class="btn g" id="x">إغلاق</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 sh.querySelectorAll('[data-st]').forEach(b=>b.onclick=async()=>{const n=+b.dataset.st;try{await api('rooms/'+rid+'/seats',{seats:n});window.__room=Object.assign(window.__room||{},{seats:n});sh.querySelectorAll('[data-st]').forEach(x=>x.classList.toggle('on',x===b));toast('عدد المقاعد: '+n)}catch(e){sh.querySelector('#e').textContent=e.message}})}
function roomPassSetSheet(){const rid=window.__roomId;const sh=document.createElement('div');sh.className='sheet';
 sh.innerHTML=`<div class="sbox"><b style="font-size:17px">كلمة مرور الغرفة</b><p class="muted" style="margin:6px 0">من يدخل الغرفة سيُطلب منه كلمة المرور (المالك والمشرفون يدخلون مباشرة)</p><input id="pw" type="password" placeholder="كلمة المرور (4-32 حرفًا)" maxlength="32"><div class="err" id="e"></div><button class="btn" id="sv">حفظ</button><button class="btn g" id="rm">إزالة كلمة المرور</button><button class="btn g" id="x">إغلاق</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 sh.querySelector('#sv').onclick=async()=>{const p=sh.querySelector('#pw').value.trim();try{await api('rooms/'+rid+'/pass',{pass:p});window.__rp=window.__rp||{};if(p)window.__rp[rid]=p;else delete window.__rp[rid];sh.remove();toast('تم ضبط كلمة المرور، الغرفة الآن محمية')}catch(e){sh.querySelector('#e').textContent=e.message}};
 sh.querySelector('#rm').onclick=async()=>{try{await api('rooms/'+rid+'/pass',{pass:''});sh.remove();toast('أُزيلت كلمة المرور، الغرفة مفتوحة للجميع')}catch(e){sh.querySelector('#e').textContent=e.message}}}
function roomPassAsk(rid,err,info){document.querySelectorAll('.sheet.rpass').forEach(x=>x.remove());const sh=document.createElement('div');sh.className='sheet rpass';
 sh.innerHTML=`<div class="sbox"><b style="font-size:17px">غرفة محمية</b><p class="muted" style="margin:6px 0">هذه الغرفة تتطلب كلمة مرور للدخول</p><input id="pw" type="password" placeholder="كلمة المرور" maxlength="32"><div class="err" id="e">${err||''}</div><button class="btn" id="go">دخول</button><button class="btn g" id="x">إلغاء</button></div>`;
 document.body.appendChild(sh);const inp=sh.querySelector('#pw');setTimeout(()=>inp.focus(),60);
 {const eEl=sh.querySelector('#e'),goB=sh.querySelector('#go');const fmt=s=>{const p=n=>String(n).padStart(2,'0');return p(Math.floor(s/3600))+':'+p(Math.floor(s%3600/60))+':'+p(s%60)};
  if(info&&info.locked){let left=info.secs|0;inp.disabled=true;goB.disabled=true;sh.querySelector('p.muted').textContent='تم إيقاف محاولات الدخول لهذه الغرفة';const tick=()=>{if(!sh.isConnected)return;if(left<=0){eEl.textContent='';inp.disabled=false;goB.disabled=false;sh.querySelector('p.muted').textContent='هذه الغرفة تتطلب كلمة مرور للدخول';return}eEl.textContent='استنفدت المحاولات (5). المتبقي لفتح المحاولة: '+fmt(left);left--;setTimeout(tick,1000)};tick()}
  else if(info&&info.left>0&&info.left<5&&err)eEl.textContent=err+' — متبقي '+info.left+' محاولات'}
 const cancel=()=>{sh.remove();const bk=document.getElementById('bk');if(bk)bk.click();else history.back()};
 sh.onclick=e=>{if(e.target===sh)cancel()};sh.querySelector('#x').onclick=cancel;
 const go=()=>{const v=inp.value.trim();if(!v){sh.querySelector('#e').textContent='اكتب كلمة المرور';return}window.__rp=window.__rp||{};window.__rp[rid]=v;sh.remove();try{if(ws)ws.close()}catch(e){}enter(rid)};
 sh.querySelector('#go').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()}}
async function membersSheet(){const st=window.__st;if(!st)return;const rid2=window.__roomId;const seated=new Set(st.seats.map(x=>x.uid));
 const sh=document.createElement('div');sh.className='sheet';
 const nowHtml=()=>st.users.map(u=>`<button class="lrow" data-u="${u.id}" style="width:100%;color:#fff;font-family:inherit;text-align:right">${uav(u.id,/^fr_vip/.test(u.fr||'')?36:(u.fr?46:36),u)}<b class="${vipNc(u.vip)}">${esc(u.name)}</b> <span class="mch pbart">${rlB(u.rl)}${zlBadgeStrip(u.vip,u.lvl||1,u.clvl||1)}${typeof agePill==='function'?agePill(u.age,u.gender):''}</span>${u.sp?`<span class="luid">${spidH(u.sp,u.spk,u.vip,'')}</span>`:''}${st.owner===u.id?'<span class="lvl"><i class="hbd">'+ic('crown')+'</i> المالك</span>':''}${(st.mods||[]).includes(u.id)?'<span class="lvl"><i class="mbd">'+MODB+'</i> مشرف</span>':''}${(st.owner===me.id||me.role==='admin'||me.role==='mod'||(st.mods||[]).includes(me.id))&&u.id!==me.id&&u.id!==st.owner&&(me.role==='admin'||!u.rl)?`<span class="lvl" data-k="${u.id}" style="background:linear-gradient(135deg,#b91c1c,#ef4444);color:#fff;cursor:pointer">طرد</span>`:''}<span class="vl" style="color:${seated.has(u.id)?'#4ade80':'var(--mut)'}">${seated.has(u.id)?ic('mic'):''}</span></button>`).join('');
 const supHtml=async()=>{let rows=[];try{rows=await api('rooms/'+rid2+'/supporters')}catch(e){}
  return rows.length?rows.map(r=>`<div class="lrow" style="display:flex;align-items:center;gap:8px;padding:8px 0">${uav(r.id,36)}<b style="flex:1;text-align:right">${esc(r.name)}</b><span class="lvl">${COIN} ${nf(r.v)}</span></div>`).join(''):'<div class="muted" style="text-align:center;padding:14px">لا يوجد داعمون بعد، كن أول الداعمين</div>'};
 const bind=()=>{sh.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{sh.remove();userCard(+b.dataset.u)});sh.querySelectorAll('[data-k]').forEach(b=>b.onclick=e=>{e.stopPropagation();sh.remove();ws.send(JSON.stringify({t:'mod',act:'rkick',uid:+b.dataset.k}))})};
 const set=async(t)=>{sh.querySelectorAll('[data-mt]').forEach(b=>b.classList.toggle('on',b.dataset.mt===t));const list=sh.querySelector('#mmlist');if(!list)return;list.innerHTML=t==='now'?nowHtml():'<div class="muted" style="text-align:center;padding:14px">جار التحميل...</div>';if(t==='sup')list.innerHTML=await supHtml();bind()};
 sh.innerHTML=`<div class="sbox"><div class="gtop"><b style="font-size:17px">الغرفة</b>${rlvB((st&&st.xp)||0)}</div><div class="mtabs"><button data-mt="now" class="on">المتواجدون (${st.users.length})</button><button data-mt="sup">الداعمون</button></div><div id="mmlist">${nowHtml()}</div></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelectorAll('[data-mt]').forEach(b=>b.onclick=()=>set(b.dataset.mt));bind()}
async function followSheet(kind){const T={fans:'المعجبون',fol:'المتابَعون',friends:'الأصدقاء'};const t=T[kind];if(!t)return;const sh=document.createElement('div');sh.className='sheet';
 sh.innerHTML=`<div class="sbox"><div class="gtop"><b style="font-size:17px">${t}</b></div><div class="muted" style="text-align:center;padding:14px">جار التحميل...</div></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};
 let l=[];try{l=await api('follows?kind='+kind)}catch(e){}
 const sb=sh.querySelector('.sbox');if(!sb||!document.body.contains(sh))return;
 sb.innerHTML=`<div class="gtop"><b style="font-size:17px">${t}</b><span class="muted">${l.length}</span></div>${l.length?l.map(u=>`<button class="lrow" data-u="${u.id}" style="width:100%;color:#fff;font-family:inherit;text-align:right">${uav(u.id,36)}<b style="flex:1;text-align:right">${esc(u.name)}</b>${lvB(u.lvl)}</button>`).join(''):'<p class="muted" style="text-align:center;padding:14px">لا يوجد أحد هنا بعد</p>'}<button class="btn g" id="x" style="width:100%;margin-top:6px">إغلاق</button>`;
 sb.querySelector('#x').onclick=()=>sh.remove();
 sb.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{sh.remove();if(typeof pubProfile==='function')pubProfile(+b.dataset.u)})}
function vipCovH(v){return `<div class="vipc v${v}"><i class="vcgrid"></i><i class="vcglow"></i><i class="vcsweep"></i><i class="vcp1"></i><i class="vcp2"></i><i class="vcp3"></i></div>`}
function userCard(id){const st=window.__st;const u=st&&st.users.find(x=>x.id===id);if(!u)return;const self=id===me.id;const actionsOnly=!self&&!!document.querySelector('#app.inroom');const sh=document.createElement('div');sh.className=actionsOnly?'sheet ur-actions':'sheet ucard';
 sh.innerHTML=`<div class="sbox" style="text-align:center">${actionsOnly?`<header class="ur-actions-title"><b dir="auto">${esc(u.name)}</b></header>`:`<div style="display:flex;justify-content:center;margin:4px 0 8px">${uav(id,/^fr_vip/.test(u.fr||'')||u.fr==='fr_agent'?84:(u.fr?120:84),/^fr_vip/.test(u.fr||'')?Object.assign({},u,{banner:'top',anim:true}):u)}</div><div class="pname ${vipNc(u.vip)}" style="font-size:20px">${esc(u.name)} ${u.rl==='hagent'?'<i class="hagm" hidden></i>':rlB(u.rl)}</div><div class="pid">ID: ${spidH(u.sp,u.spk,u.vip,100000+id)}${st.owner===id?' · مالك الغرفة':''}${(st.mods||[]).includes(id)?' · مشرف':''}</div>`}
 ${self?'':'<button class="btn g" id="uh" style="display:flex;align-items:center;justify-content:center;gap:8px">إلقاء التحية</button><button class="btn" id="ug" style="display:flex;align-items:center;justify-content:center;gap:8px">'+ic('gift')+' إرسال هدية</button>'}${self&&st.seats.some(s=>s.uid===me.id)?'<div style="display:flex;gap:8px;align-items:stretch"><button class="btn" id="ulv" style="flex:1">النزول من المايك</button><button class="btn" id="umt" aria-label="قفل / فتح المايك" style="flex:1;white-space:nowrap;font-size:13px"></button></div>':''}<button class="btn g" id="x">إغلاق</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 if(!actionsOnly)api('user/'+(100000+id)).then(fu=>{const CV2=coverStyle(fu,fu.id);const sb=sh.querySelector('.sbox');if(!sb)return;if(CV2.style){const band=document.createElement('div');band.className='ucov '+CV2.cls;band.style.cssText=CV2.style;band.innerHTML=CV2.art||'';sb.insertBefore(band,sb.firstChild);return}const vv=Math.min(6,+(fu.vip!=null?fu.vip:(u.vip||0)));if(vv>=1&&typeof vipCovH==='function'){sb.classList.add('hasvc');sb.insertAdjacentHTML('afterbegin',vipCovH(vv))}}).catch(()=>{});
 if(!actionsOnly)api('users/'+id+'/badges').then(b=>{if(!b.earned.length)return;const r=document.createElement('div');r.className='ubadges';r.innerHTML=b.earned.slice(0,6).map(d=>`<span class="ub">${badgeArt(d.id)}${d.name}</span>`).join('');sh.querySelector('.sbox').insertBefore(r,sh.querySelector('#x'))}).catch(()=>{});
 const lv=sh.querySelector('#ulv');if(lv)lv.onclick=()=>{sh.remove();ws.send(JSON.stringify({t:'stand'}))};const umt=sh.querySelector('#umt');if(umt){const mb=()=>document.getElementById('mic');const paint=()=>{const on=!!(mb()&&mb().classList.contains('liveon'));umt.textContent=on?'قفل المايك':'فتح المايك';umt.style.border=on?'2px solid #22c55e':''};paint();umt.onclick=()=>{const b=mb();if(b)b.click();setTimeout(paint,700);setTimeout(paint,2200)}};{let at=null;const isM=(()=>{try{return typeof st!=='undefined'&&st&&typeof canModR==='function'&&!!canModR(st)}catch(e){return false}})();if(!self&&!isM){const g=sh.querySelector('#ug');if(g){const wb=document.createElement('button');wb.className='btn g';wb.id='uat';wb.style.cssText='display:flex;align-items:center;justify-content:center;gap:8px';wb.innerHTML='<b style="font-size:17px">@</b> منشن';g.insertAdjacentElement('afterend',wb);at=wb;const mv=()=>{const g2=sh.querySelector('#ug');if(g2&&wb.isConnected&&g2.nextElementSibling!==wb)g2.insertAdjacentElement('afterend',wb)};setTimeout(mv,0);setTimeout(mv,300);setTimeout(mv,900)}}else if(!self){const rw=document.createElement('div');rw.className='ucacts ucl ucv-'+(window.__icv||'c');rw.innerHTML='<button class="btn g ucb uci" id="uat" aria-label="منشن" title="منشن" style="display:flex;align-items:center;justify-content:center;margin:0;padding:10px 0"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.6"/><path d="M15.6 8.5v5a2.4 2.4 0 0 0 4.8 0V12a8.4 8.4 0 1 0-3.3 6.7"/></svg><small>منشن</small></button>';const p0=sh.querySelector('.pid');if(p0&&p0.parentNode)p0.parentNode.insertBefore(rw,p0.nextSibling);else{const x0=sh.querySelector('#x');if(x0&&x0.parentNode)x0.parentNode.insertBefore(rw,x0)}at=rw.querySelector('#uat')}if(at)at.onclick=()=>{sh.remove();const inp=document.getElementById('m');if(!inp)return;const tag='@'+String(u.name||'').trim().split(' ')[0]+' ';inp.value=tag+inp.value.replace(/^@\S+\s*/,'');inp.focus();try{inp.setSelectionRange(inp.value.length,inp.value.length)}catch(e){}}}if(!self)sh.querySelector('#uh').onclick=()=>{sh.remove();if(!(me.cards>0))toast('لا تملك بطاقات تحية. اشترِ من المتجر');else ws.send(JSON.stringify({t:'hi',to:id}))};if(!self)sh.querySelector('#ug').onclick=()=>{sh.remove();giftSheet(()=>window.__st,ws,id)}}

let SREQS=[];
function sitreqSheet(){let sh=$('#srq');if(!sh){sh=document.createElement('div');sh.id='srq';sh.className='sheet';document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh){SREQS=[];sh.remove()}}}
 sh.innerHTML=`<div class="sbox"><div class="gtop"><b style="font-size:17px">${ic('hand')} طلبات الصعود للمايك</b><span class="muted">${SREQS.length}</span></div>${SREQS.length?SREQS.map((q,i)=>`<div class="lrow" style="display:flex;align-items:center;gap:8px;padding:8px 0">${uav(q.fromId,36)}<b style="flex:1;text-align:right">${esc(q.from)}</b>${vipB(q.vip)}<button class="btn s" data-a="1" data-i="${i}" style="margin:0;padding:8px 14px">قبول</button><button class="btn s g" data-a="0" data-i="${i}" style="margin:0;padding:8px 14px">رفض</button></div>`).join(''):'<div class="muted" style="text-align:center;padding:14px">لا توجد طلبات الآن</div>'}</div>`;
 sh.querySelectorAll('button[data-a]').forEach(b=>b.onclick=()=>{const q=SREQS[+b.dataset.i];if(q){SREQS.splice(+b.dataset.i,1);ws.send(JSON.stringify({t:'sitres',uid:q.fromId,ok:b.dataset.a==='1'?1:0}))}SREQS.length?sitreqSheet():sh.remove()})}
function shareSheet(room){const link=location.origin+'/?r='+(room.id+1000);const txt='تعال إلى غرفتي "'+room.title+'" في Zaat Live، رقم الغرفة '+(room.id+1000)+'\n'+link;
 const sh=document.createElement('div');sh.className='sheet';sh.innerHTML=`<div class="sbox"><div class="gtop"><b style="font-size:17px">${ic('share')} مشاركة الغرفة</b></div><div style="text-align:center;padding:8px 0 14px"><b style="font-size:16px">${esc(room.title)}</b><div class="muted">رقم الغرفة: ${room.id+1000}</div></div><button class="btn" id="shw" style="width:100%;margin-bottom:8px">مشاركة عبر واتساب</button><button class="btn g" id="shl" style="width:100%;margin-bottom:8px">نسخ رابط الدعوة</button><button class="btn g" id="shx" style="width:100%">إغلاق</button></div>`;
 document.body.appendChild(sh);const cl=()=>sh.remove();sh.onclick=e=>{if(e.target===sh)cl()};sh.querySelector('#shx').onclick=cl;
 sh.querySelector('#shw').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent(txt),'_blank');
 sh.querySelector('#shl').onclick=async()=>{try{await navigator.clipboard.writeText(link)}catch{const t=document.createElement('textarea');t.value=link;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}toast('تم نسخ رابط الدعوة')}}

const STKART={
smile:`<circle cx="32" cy="32" r="26" fill="#fbbf24"/><circle cx="23" cy="27" r="3.5" fill="#7c2d12"/><circle cx="41" cy="27" r="3.5" fill="#7c2d12"/><path d="M20 39q12 12 24 0" fill="none" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/>`,
laugh:`<circle cx="32" cy="32" r="26" fill="#fbbf24"/><path d="M17 25l8 3-8 3M47 25l-8 3 8 3" fill="none" stroke="#7c2d12" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 36q14 20 28 0z" fill="#7c2d12"/><path d="M24 44q8 8 16 0-8-4-16 0z" fill="#f87171"/>`,
love:`<circle cx="32" cy="32" r="26" fill="#fbbf24"/><path d="M19 22c-3-4-10-1-9 4s9 8 9 8 9-4 9-8-6-8-9-4zM45 22c-3-4-10-1-9 4s9 8 9 8 9-4 9-8-6-8-9-4z" fill="#e11d48"/><path d="M22 42q10 9 20 0" fill="none" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/>`,
cry:`<circle cx="32" cy="32" r="26" fill="#fbbf24"/><path d="M18 27q4-4 9 0M37 27q4-4 9 0" fill="none" stroke="#7c2d12" stroke-width="3.5" stroke-linecap="round"/><path d="M22 45q10-8 20 0" fill="none" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/><path d="M15 32c-3 6-3 10 1 12s5-2 4-6-5-6-5-6zM49 32c-3 6-3 10 1 12s5-2 4-6-5-6-5-6z" fill="#38bdf8"/>`,
angry:`<circle cx="32" cy="32" r="26" fill="#f87171"/><path d="M17 23l11 4M47 23l-11 4" stroke="#450a0a" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="32" r="3" fill="#450a0a"/><circle cx="40" cy="32" r="3" fill="#450a0a"/><path d="M22 47q10-9 20 0" fill="none" stroke="#450a0a" stroke-width="4" stroke-linecap="round"/>`,
wow:`<circle cx="32" cy="32" r="26" fill="#fbbf24"/><circle cx="23" cy="27" r="5" fill="#fff" stroke="#7c2d12" stroke-width="2.5"/><circle cx="41" cy="27" r="5" fill="#fff" stroke="#7c2d12" stroke-width="2.5"/><circle cx="23" cy="27" r="2" fill="#7c2d12"/><circle cx="41" cy="27" r="2" fill="#7c2d12"/><ellipse cx="32" cy="43" rx="6" ry="8" fill="#7c2d12"/>`,
cool:`<circle cx="32" cy="32" r="26" fill="#fbbf24"/><path d="M12 24h40" stroke="#1f2937" stroke-width="4"/><rect x="15" y="24" width="14" height="10" rx="4" fill="#1f2937"/><rect x="35" y="24" width="14" height="10" rx="4" fill="#1f2937"/><path d="M24 44q8 6 16-2" fill="none" stroke="#7c2d12" stroke-width="4" stroke-linecap="round"/>`,
thumbs:`<path d="M18 30v22h-6a3 3 0 01-3-3V33a3 3 0 013-3z" fill="#fbbf24" stroke="#b45309" stroke-width="2.5"/><path d="M18 50c10 2 22 2 26-1s5-7 2-8 3-6 0-8 1-7-3-8-5-6-9-4-8 7-16 9z" fill="#fde68a" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/>`,
clap:`<path d="M14 34c-4-8-2-16 2-18s8 2 9 8l3 10c1 4-1 8-5 9s-7-1-9-9z" fill="#fde68a" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 34c4-8 2-16-2-18s-8 2-9 8l-3 10c-1 4 1 8 5 9s7-1 9-9z" fill="#fbbf24" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/><path d="M30 10l2 6M38 8l-1 6M24 9l3 5" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>`,
wave:`<path d="M20 52c-6-4-9-12-7-20s6-14 10-13-1 8 1 8 6-14 10-12-2 10 1 10 7-10 10-7-3 9 0 10 8-5 9-1-6 6-7 12-3 13-10 15-12-2-17-2z" fill="#fde68a" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/><path d="M47 12q6-2 9 2M44 7q8-3 12 3" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>`};
const STKLIST=['smile','laugh','love','cool','wow','cry','angry','thumbs','clap','wave'];
const EMOJIS=[['وجوه','😂 🤣 😅 😊 😍 🥰 😘 😜 🤪 😎 🥳 😇 🙂 😉 😌 😴 🤔 🤨 😐 😶 🙄 😏 😬 🤐'],['مشاعر','😭 😢 😥 😤 😡 🤯 😱 😨 🥺 😳 🤗 🤭 🫣 💔 ❤️ 🔥 ✨ ⭐ 🌟 💯 🎉 🎊 💖 💕'],['إشارات','👍 👎 👏 🙏 💪 🤙 👌 ✌️ 🫶 👋 🖐️ ✋ 🫰 ☝️ 👆 👇 👈 👉 🤌 🖖 👐 🙌']];
function stkSheet(sock){const sh=document.createElement('div');sh.className='sheet';let tab='stk';
 const render=()=>{sh.innerHTML=`<div class="sbox"><div class="gtop"><b style="font-size:17px">${tab==='stk'?'الملصقات':'الإيموجي'}</b><div class="chips" style="margin-inline-start:auto"><button class="chip ${tab==='stk'?'on':''}" data-t2="stk">ملصقات</button><button class="chip ${tab==='emo'?'on':''}" data-t2="emo">إيموجي</button></div></div>${tab==='stk'?`<div class="stkg">${STKLIST.map(id=>`<button class="stkc" data-s="${id}"><svg viewBox="0 0 64 64">${STKART[id]}</svg></button>`).join('')}</div>`:`<div style="max-height:46vh;overflow-y:auto">${EMOJIS.map(g=>`<div class="muted" style="margin:10px 2px 4px;font-size:11px">${g[0]}</div><div class="emg">${g[1].split(' ').map(e=>`<button class="emc" data-e="${e}">${e}</button>`).join('')}</div>`).join('')}</div>`}</div>`;
  sh.querySelectorAll('[data-t2]').forEach(b=>b.onclick=()=>{tab=b.dataset.t2;render()});
  sh.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{sock.send(JSON.stringify({t:'stk',id:b.dataset.s}));sh.remove()});
  sh.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const m=document.querySelector('#m');if(!m)return;const s=m.selectionStart==null?m.value.length:m.selectionStart;m.value=m.value.slice(0,s)+b.dataset.e+m.value.slice(m.selectionEnd==null?s:m.selectionEnd);m.selectionStart=m.selectionEnd=s+b.dataset.e.length;m.focus()})};
 render();document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()}}
const SNDEF={clap:'تصفيق',laugh:'ضحك',drum:'طبلة',horn:'بوق',bell:'جرس',cheer:'هتاف'};
let SAC=null;const sac=()=>{SAC=SAC||new (window.AudioContext||window.webkitAudioContext)();if(SAC.state==='suspended')SAC.resume();return SAC};
function _noise(t0,dur,f,q,g0){const A=sac();const b=A.createBuffer(1,A.sampleRate*dur,A.sampleRate);const ch=b.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1;const src=A.createBufferSource();src.buffer=b;const fl=A.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f;fl.Q.value=q;const g=A.createGain();g.gain.setValueAtTime(g0,t0);g.gain.exponentialRampToValueAtTime(.001,t0+dur);src.connect(fl);fl.connect(g);g.connect(A.destination);src.start(t0);src.stop(t0+dur)}
function _beep(type,f0,f1,t0,dur,g0){const A=sac();const o=A.createOscillator(),g=A.createGain();o.type=type;o.frequency.setValueAtTime(f0,t0);o.frequency.exponentialRampToValueAtTime(f1,t0+dur*.7);g.gain.setValueAtTime(g0,t0);g.gain.exponentialRampToValueAtTime(.001,t0+dur);o.connect(g);g.connect(A.destination);o.start(t0);o.stop(t0+dur)}
function sndPlay(id){try{const t0=sac().currentTime+.02;
 if(id==='clap')for(let i=0;i<7;i++)_noise(t0+i*.085,.07,1100,2,.28);
 else if(id==='laugh')for(let i=0;i<4;i++){_beep('square',320-i*20,260-i*20,t0+i*.16,.12,.12)}
 else if(id==='drum'){for(let i=0;i<3;i++)_beep('sine',150,55,t0+i*.3,.24,.5);_noise(t0+.3,.12,2000,1,.15)}
 else if(id==='horn')_beep('sawtooth',466,430,t0,.65,.18);
 else if(id==='bell'){_beep('sine',1175,1170,t0,1.1,.2);_beep('sine',1568,1560,t0+.02,1,.1)}
 else if(id==='cheer'){_beep('sine',300,900,t0,.7,.13);_noise(t0,.6,3000,.8,.06)}}catch(e){}}
function sndSheet(sock){const sh=document.createElement('div');sh.className='sheet';
 sh.innerHTML=`<div class="sbox"><div class="gtop"><b style="font-size:17px">${ic('note')} المؤثرات الصوتية</b><span class="muted">يسمعها كل الموجودين</span></div><div class="ggrid" style="grid-template-columns:repeat(3,1fr)">${Object.entries(SNDEF).map(([id,n])=>`<button class="gcell" data-snd="${id}" style="padding:14px 2px!important"><span style="color:#7dd3fc">${ic('note')}</span><b>${n}</b></button>`).join('')}</div><button class="btn g" id="sx" style="width:100%;margin-top:8px">إغلاق</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#sx').onclick=()=>sh.remove();
 sh.querySelectorAll('[data-snd]').forEach(b=>b.onclick=()=>{sock.send(JSON.stringify({t:'snd',id:b.dataset.snd}));b.disabled=true;setTimeout(()=>b.disabled=false,5000)})}

IC.mail='<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 8l8 6 8-6"/>';
IC.podium='<path d="M9 21V10h6v11M3 21v-6h6M15 21v-8h6M3 21h18M12 3.5l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 5.6l2-.3z"/>';

const RXL=[['laugh','😂'],['angry','😡'],['clap','👏'],['kiss','😘'],['love','😍'],['wow','😮']];
const RNM={laugh:'ضحك',angry:'غاضب',clap:'تصفيق',kiss:'قبلة',love:'حب',wow:'مندهش'};
function reactTray(sock){const old=document.querySelector('.rtray');if(old){old.remove();return}const seated=!!document.querySelector('.seat.on[data-uid="'+(typeof me!=="undefined"&&me?me.id:0)+'"]');const t=document.createElement('div');t.className='rtray';t.innerHTML=(seated?'':'<div class="rth">اجلس على مايك عشان تتفاعل</div>')+RXL.map(r=>`<button data-r="${r[0]}" aria-label="${RNM[r[0]]||r[0]}">${r[1]}</button>`).join('');
 t.querySelectorAll('button').forEach(b=>b.onclick=()=>{if(!seated){toast('اجلس على مايك الأول عشان تتفاعل');return}sock.send(JSON.stringify({t:'react',id:b.dataset.r}));t.remove()});
 document.body.appendChild(t);setTimeout(()=>{const f=e=>{if(!t.contains(e.target)){t.remove();document.removeEventListener('pointerdown',f,true)}};document.addEventListener('pointerdown',f,true)},50);setTimeout(()=>t.remove(),6000)}
window.showReact=function(m){const el=document.querySelector('.seat[data-uid="'+m.uid+'"]');const r=RXL.find(x=>x[0]===m.id);if(!el||!r)return;el.querySelectorAll('.seatreact').forEach(e=>e.remove());const d=document.createElement('div');d.className='seatreact';d.textContent=r[1];el.appendChild(d);setTimeout(()=>d.remove(),2300)};

function seatNotice(t,d){const sh=document.createElement('div');sh.className='sheet';sh.innerHTML=`<div class="sbox" style="text-align:center"><b style="font-size:17px">${esc(t)}</b><div class="muted" style="margin:10px 0 14px;line-height:1.7">${esc(d)}</div><button class="btn" id="ok">حسنًا</button></div>`;document.body.appendChild(sh);sh.querySelector('#ok').onclick=()=>sh.remove();sh.onclick=e=>{if(e.target===sh)sh.remove()};setTimeout(()=>sh.remove(),9000)}
function pullSheet(i,m){const seated=new Set((m.seats||[]).map(s=>s.uid));const L=(m.users||[]).filter(u=>u.id!==me.id&&!seated.has(u.id));const sh=document.createElement('div');sh.className='sheet';sh.innerHTML=`<div class="sbox"><div class="gtop"><b style="font-size:17px">سحب مستمع إلى المقعد ${i+1}</b></div>${L.length?L.map(u=>`<div style="display:flex;align-items:center;gap:8px;padding:8px 0">${uav(u.id,36)}<b style="flex:1;text-align:right">${esc(u.name)}</b><button class="btn s" data-u="${u.id}" style="margin:0;padding:8px 14px">سحب</button></div>`).join(''):'<div class="muted" style="text-align:center;padding:14px">لا يوجد مستمعون الآن</div>'}<button class="btn g" id="x" style="margin-top:8px">إغلاق</button></div>`;document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();sh.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{ws.send(JSON.stringify({t:'sitpull',uid:+b.dataset.u,seat:i}));sh.remove()})}
function reqSync(m){let b=document.getElementById('srqb');if(!canModR(m)){if(b)b.remove();if(SREQS.length)SREQS=[];return}const n=(m.reqs||[]).length;SREQS=(m.reqs||[]).map(q=>({fromId:q.id,from:q.name,vip:q.vip}));if(!n){if(b)b.remove();const o=document.getElementById('srq');if(o)o.remove();return}if(!b){b=document.createElement('button');b.id='srqb';b.className='srqb';b.onclick=()=>sitreqSheet();document.body.appendChild(b)}b.innerHTML=ic('hand')+' طلبات الصعود <em>'+n+'</em>';const o=document.getElementById('srq');if(o)sitreqSheet()}

function setWbn(n){const w=document.getElementById('wbn');if(!w)return;if(n>0){w.hidden=false;w.textContent=n>99?'99+':n}else{w.hidden=true;w.textContent=''}}
async function wbnSync(){try{const r=await api('inbox');setWbn(r.d||0)}catch(e){}}
setInterval(()=>{if(document.getElementById('wbn')&&!document.hidden)wbnSync()},12000);
let RDM=null;
window.dmLive=function(m){setWbn(m.d||0);if(RDM&&RDM.isConnected){RDM._refresh&&RDM._refresh(m)}else{const old=document.querySelector('.dmtoast');if(old)old.remove();const t=document.createElement('div');t.className='dmtoast';t.innerHTML='<b>'+esc(m.from)+'</b><span>'+esc(m.snip||'')+'</span>';t.onclick=()=>{t.remove();roomDm(m.pid)};document.body.appendChild(t);setTimeout(()=>t.remove(),4500)}};
function roomDm(openPid){if(RDM&&RDM.isConnected)RDM.remove();const sh=document.createElement('div');sh.className='sheet rdmsh';RDM=sh;let view='list',cur=null,tm=0;
 const close=()=>{clearInterval(tm);sh.remove();RDM=null;wbnSync()};
 const ago=t=>{const s=(Date.now()-new Date(t))/1000;return s<60?'الآن':s<3600?Math.floor(s/60)+' د':s<86400?Math.floor(s/3600)+' س':Math.floor(s/86400)+' ي'};
 const shell=(title,body,extra)=>{sh.innerHTML=`<div class="sbox rdm"><div class="rdmh">${view==='list'?'<button class="rb" id="rdn" aria-label="رسالة جديدة">'+ic('plus')+'</button>':'<button class="rb" id="rdb" aria-label="رجوع">'+ic('back')+'</button>'}<b>${esc(title)}</b><button class="rb" id="rdx" aria-label="إغلاق">'+ic('x')+'</button></div>${body}</div>`.replace("'+ic('x')+'",ic('x')).replace("'+ic('plus')+'",ic('plus')).replace("'+ic('back')+'",ic('back'));sh.querySelector('#rdx').onclick=close;if(extra)extra()};
 const list=async()=>{view='list';cur=null;sh.innerHTML='<div class="sbox rdm pvtbox"><div id="pvroot" class="dmpg"></div></div>';
  const n=await pvtList(sh.querySelector('#pvroot'),{back:close,onNew:newMsg,open:pid=>thread(pid)});setWbn(n||0)};
 const newMsg=()=>{view='new';sh.innerHTML='<div class="sbox rdm pvtbox"><div class="pvt dmpg"><div class="ptop"><div class="pin2"><button class="pbk" id="rdb" aria-label="رجوع"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7" transform="translate(24 0) scale(-1 1)"/></svg></button><div class="pnm" style="text-align:center"><b style="justify-content:center">رسالة جديدة</b></div><span class="pbk"></span></div></div><div style="padding:12px 10px 0"><input id="rds" class="pvsearch" placeholder="اسم المستخدم أو رقم الـ ID" maxlength="30" autocomplete="off"></div><div class="pmsgs plist" id="rdres"></div></div></div>';
  sh.querySelector('#rdb').onclick=list;const i=sh.querySelector('#rds');let tt=0;
  i.oninput=()=>{clearTimeout(tt);tt=setTimeout(async()=>{const q=i.value.trim();const out=sh.querySelector('#rdres');if(!out)return;if(!q){out.innerHTML='';return}
   try{const r=await api('search?q='+encodeURIComponent(q));const us=(r.users||[]).filter(u=>u.uid!==me.id);
    out.innerHTML=us.length?us.map(u=>`<div class="plrow" data-p="${u.pid}"><div class="pring l">${av(u.uid,52)}</div><div class="plt"><b>${esc(u.name)}</b> ${vipB(u.vip)}<p>ID ${spidH(u.sp,u.spk,u.vip,u.pid)}</p></div></div>`).join(''):'<div class="ppn" style="margin:20px">لا نتائج</div>';
    out.querySelectorAll('[data-p]').forEach(x=>x.onclick=()=>thread(+x.dataset.p))}catch(e){}},350)};i.focus()};
 const thread=async(pid)=>{view='thread';cur=pid;sh.innerHTML='<div class="sbox rdm pvtbox"><div id="pvroot" class="dmpg"></div></div>';clearInterval(tm);
  await pvtChat(sh.querySelector('#pvroot'),pid,{back:()=>{list()},onread:()=>wbnSync()});
  sh._refresh=async()=>{if(view==='thread'&&cur===pid){const rt=sh.querySelector('#pvroot');if(rt&&rt._refresh){try{await rt._refresh()}catch(e){}}}else if(view==='list')list()}};
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)close()};
 if(openPid)thread(openPid);else list()}

// ---------- back button goes to the previous screen (isolated) ----------
(function(){const NAV=[];let cur=null,going=false;
 const L=['funScreen','settingsScreen','groupsScreen','agenciesScreen','nobleScreen','levelScreen','relScreen','gamesHub','supporterScreen','momentsScreen','newsScreen','storeScreen','bagScreen','diaScreen','diaStore','vipScreen','inviteScreen','profile','wallet','topScreen'];
 window.__zlNavLen=()=>NAV.length;
 window.__zlBack=function(){const t=NAV.pop();window.__zlBH=true;setTimeout(()=>{window.__zlBH=false},400);
  if(!t){popping=true;try{home()}finally{popping=false}}else{going=true;try{window[t.n](...t.a)}finally{going=false}}
  const z=history.state&&history.state.z;if(z!==1&&z!==9){try{history.pushState({z:9},'')}catch(e){}}};
 window.addEventListener('load',()=>{
  L.forEach(n=>{const o=window[n];if(typeof o!=='function')return;window[n]=function(...a){if(!going){if(cur&&cur.n!==n){const l=NAV[NAV.length-1];if(!(l&&l.n===cur.n))NAV.push(cur);if(NAV.length>20)NAV.shift()}}cur={n,a};return o.apply(this,a)}});
  ['home','enter'].forEach(n=>{const o=window[n];if(typeof o!=='function')return;window[n]=function(...a){NAV.length=0;cur=n==='home'?{n:'home',a:[]}:null;return o.apply(this,a)}})});
})();
// ---------- profile card appears complete in one go (isolated) ----------
window.addEventListener('load',()=>{const o=window.userCard;if(typeof o!=='function')return;
 window.userCard=function(id){const r=o.apply(this,arguments);const sh=[...document.querySelectorAll('.sheet')].pop();if(!sh||!sh.querySelector('.sbox')||sh.querySelector('.seatm'))return r;
  sh.classList.add('ucwait');const t0=Date.now();let done=false;const inRoom=!!document.querySelector('.rhead');
  const show=()=>{if(done)return;done=true;mo.disconnect();clearInterval(iv);sh.classList.remove('ucwait')};
  const ready=()=>{if(done||!document.body.contains(sh))return;if((sh.querySelector('.pbadges')||sh.classList.contains('ur-actions'))&&(Date.now()-t0>(inRoom?350:900)))setTimeout(show,300)};
  const mo=new MutationObserver(ready);mo.observe(sh,{childList:true,subtree:true});const iv=setInterval(()=>{if(!document.body.contains(sh)){done=true;mo.disconnect();clearInterval(iv)}else ready()},120);
  setTimeout(show,2800);return r}});
// ---------- gold: the other member's in-room action sheet carries every functional action ----------
window.addEventListener('load',()=>{const o=window.userCard;if(typeof o!=='function')return;
 window.userCard=function(id){const r=o.apply(this,arguments);try{
  const sh=[...document.querySelectorAll('.sheet')].pop();
  if(!sh||!sh.classList.contains('ur-actions'))return r;
  const sb=sh.querySelector('.sbox'),x=sh.querySelector('#x'),pid=100000+id;if(!sb||!x)return r;
  const mk=(i,c,t)=>{const b=document.createElement('button');b.className=c;b.id=i;b.style.cssText='display:flex;align-items:center;justify-content:center;gap:8px';b.innerHTML=t;return b};
  const uf=mk('uf','btn g',ic('heart')+' متابعة'),row=document.createElement('div');row.className='row';row.style.cssText='display:flex;gap:8px;margin-top:8px';
  const urp=mk('urp','btn g s','إبلاغ عن المستخدم'),ubl=mk('ubl','btn g s','حظر');row.appendChild(urp);row.appendChild(ubl);
  sb.insertBefore(uf,x);sb.insertBefore(row,x);
  let FU=null;const fu=()=>FU?Promise.resolve(FU):api('user/'+pid).then(f=>{FU=f;return f});
  fu().then(f=>{if(f&&f.isf)uf.innerHTML=ic('heart')+' إلغاء المتابعة';if(f&&f.blk)ubl.textContent='إلغاء الحظر'}).catch(()=>{});
  uf.onclick=async()=>{try{const f=await fu();if(!f||!f.pid)return toast('تعذّر جلب بيانات العضو');const rr=await api('follow',{pid:f.pid});uf.className='btn '+(rr.following?'g':'');uf.innerHTML=ic('heart')+' '+(rr.following?'إلغاء المتابعة':'متابعة');toast(rr.following?'تمت المتابعة':'تم إلغاء المتابعة')}catch(e){toast((e&&e.message)||'تعذّر')}};
  ubl.onclick=async()=>{try{const f=await fu();if(!f||!f.pid)return toast('تعذّر جلب بيانات العضو');const rr=await api('block',{pid:f.pid});ubl.textContent=rr.blocked?'إلغاء الحظر':'حظر';toast(rr.blocked?'تم حظر المستخدم':'تم إلغاء الحظر')}catch(e){toast((e&&e.message)||'تعذّر')}};
  urp.onclick=()=>{sh.remove();if(typeof reportSheet==='function')reportSheet(id);else toast('الإبلاغ غير متاح الآن')};
  fu().then(f=>{try{if(!f||!f.club)return;const c=f.club;const cj=mk('ucj','btn g',c.joined?('معجب Lv.'+c.fl+' · '+c.points+' نقطة — غادر النادي'):('انضم لنادي المعجبين · 100 عملة · '+c.members+' عضو'));sb.insertBefore(cj,uf);cj.onclick=async()=>{try{if(c.joined&&!confirm('غادر نادي المعجبين؟ نقاطك ستُفقد'))return;await api(c.joined?'club/leave':'club/join',{pid:f.pid});toast(c.joined?'غادرت النادي':'أنت الآن في نادي المعجبين');sh.remove();window.userCard(id)}catch(e){toast((e&&e.message)||'تعذّر')}}}catch(e){}}).catch(()=>{});
 }catch(e){}return r}});

// ---------- VIP entry: moving text strip (no banner) under the listeners row, quick left-to-right, then the vehicle drives slowly inside the chat area (isolated) ----------
window.addEventListener('load',()=>{const old=window.playEnter2;if(typeof old!=='function')return;
 if(typeof leaveRoom==='function'){const ol=leaveRoom;window.leaveRoom=function(){document.querySelectorAll('.zlts,.zlvl').forEach(x=>x.remove());return ol.apply(this,arguments)}}
 window.playEnter2=function(m){const lv=m.vip||0,hasV=!!(m.veh&&typeof VEH!=='undefined'&&VEH[m.veh]);const chat=document.getElementById('chat');
  if(!chat||!(lv>=1||hasV))return old.apply(this,arguments);
  const R=chat.getBoundingClientRect();if(R.width<50||R.height<50)return old.apply(this,arguments);
  const big=hasV;const VIDV={vh_supercar:'https://farag22.github.io/zaat-live-assets/art/vehicles/entry/vh_supercar_11.mp4'};const vidSrc=(hasV&&VIDV[m.veh])?VIDV[m.veh]:'';const stripMs=lv>=1?4000:0,vehMs=hasV?(vidSrc?10000:4800):0,gap=lv>=1&&hasV?1500:0;
  window.__fxUntil=Date.now()+Math.max(stripMs,gap+vehMs)+800;
  try{if(!hasV&&(m.en||lv>=2))enterSound(lv)}catch(e){}
  if(lv>=1){   const b=document.createElement('div');b.className='zlts vt'+(lv>=5?3:lv>=3?2:1)+' zv'+Math.min(6,lv);b.style.cssText='left:'+R.left+'px;width:'+R.width+'px;top:'+(R.top+4)+'px';
   b.innerHTML='<span class="zltss">'+(m.id&&typeof uav==='function'?'<span class="zlav">'+uav(m.id,24)+'</span>':'')+'<b>'+esc(m.name)+'</b><span class="mch pbart">'+(typeof rlB==='function'?rlB(m.rl):'')+zlBadgeStrip(lv,m.lvl,m.clvl)+'</span><small>تم الانضمام</small></span>';
   if(lv>=4&&localStorage.zlLowgfx!=='1'){const sh=document.createElement('i');sh.className='zlsh';b.appendChild(sh)}
   document.body.appendChild(b);const sp=b.firstChild,sw=sp.offsetWidth||240;
   try{sp.animate([{transform:'translate3d('+(-sw-12)+'px,0,0)'},{transform:'translate3d('+(R.width+12)+'px,0,0)'}],{duration:stripMs,easing:'linear',fill:'forwards'})}catch(e){}
   const kb=setInterval(()=>{const c=document.getElementById('chat');if(!c||!c.isConnected){b.remove();clearInterval(kb)}},250);
   setTimeout(()=>{b.remove();clearInterval(kb)},stripMs+200)}
  if(hasV)setTimeout(()=>{const c=document.getElementById('chat');if(!c)return;const R2=c.getBoundingClientRect();const L=document.createElement('div');L.className='zlvl';L.style.cssText='left:'+R2.left+'px;top:'+R2.top+'px;width:'+R2.width+'px;height:'+R2.height+'px';
   const v=document.createElement('div');v.className='veh zlvv'+(big?' big':'');v.innerHTML='<div class="vt"></div><i class="zlg"></i>'+(vidSrc?'':VEH[m.veh](1));L.appendChild(v);document.body.appendChild(L);if(vidSrc){try{const vd=document.createElement('video');vd.className='zvv';vd.src=vidSrc;vd.playsInline=true;vd.setAttribute('playsinline','');vd.setAttribute('webkit-playsinline','');vd.preload='auto';vd.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;border-radius:14px;background:#000';v.style.overflow='hidden';v.appendChild(vd);vd.muted=false;vd.play().catch(()=>{try{vd.muted=true;vd.play().catch(()=>{})}catch(e){}})}catch(e){}}else{let done=0;const go=()=>{if(done)return;done=1;requestAnimationFrame(()=>{try{vehSound(m.veh)}catch(e){}})};const im=v.querySelector('img');if(!im||im.complete)go();else{im.addEventListener('load',go);im.addEventListener('error',go);setTimeout(go,900)}}
   const w=vidSrc?R2.width:Math.round(R2.width*1.4),h=vidSrc?R2.height:Math.round(w*.5),cx=vidSrc?0:Math.round((R2.width-w)/2);v.style.width=w+'px';v.style.height=h+'px';v.style.top=(vidSrc?0:Math.max(0,Math.round((R2.height-h)/2)))+'px';if(vidSrc){const vd=v.querySelector('video');if(vd){vd.style.objectFit='cover';}}L.style.perspective='900px';const T=(sc)=>'translate3d('+cx+'px,0,0) scale('+sc+')';const bs=document.createElement('i');bs.className='zlbs';L.insertBefore(bs,v);try{bs.animate([{transform:'scale(.2)',opacity:0},{transform:'scale(1)',opacity:.85,offset:.1},{transform:'scale(1.25)',opacity:.55,offset:.78},{transform:'scale(1.5)',opacity:0}],{duration:vehMs,easing:'ease-out',fill:'forwards'})}catch(e){}try{if(vidSrc){v.animate([{transform:T(1),opacity:0},{transform:T(1),opacity:1,offset:.06},{transform:T(1.04),opacity:1,offset:.9},{transform:T(1.05),opacity:0}],{duration:vehMs,fill:'forwards'})}else{v.animate([{transform:T(.4),opacity:0,easing:'cubic-bezier(.15,.7,.2,1)'},{transform:T(.7),opacity:1,offset:.07,easing:'cubic-bezier(.15,.7,.2,1)'},{transform:T(1),opacity:1,offset:.27,easing:'linear'},{transform:T(1.07),opacity:1,offset:.82,easing:'ease-in'},{transform:T(1.18),opacity:0}],{duration:vehMs,fill:'forwards'})}}catch(e){}
   const kl=setInterval(()=>{const c=document.getElementById('chat');if(!c||!c.isConnected){L.remove();clearInterval(kl)}},250);
   setTimeout(()=>{L.remove();clearInterval(kl)},vehMs+300)},gap);
  if(!hasV&&window.chatNote&&lv>=1)return;
  if(!window.chatNote)return;const nd=chatNote('<div class="ent2 '+(m.en||'en_default')+'"><b>'+esc(m.name)+'</b><span>دخل الغرفة</span><i class="p1"></i><i class="p2"></i><i class="p3"></i></div>');if(nd)setTimeout(()=>{nd.style.transition='opacity .35s';nd.style.opacity='0';setTimeout(()=>nd.remove(),400)},3000)}});

function fxOptSheet(){const sh=document.createElement('div');sh.className='sheet';const g=()=>localStorage.getItem('zlHideGift')==='1',v=()=>localStorage.getItem('zlHideVeh')==='1';
 const draw=()=>{sh.innerHTML=`<div class="sbox"><b style="font-size:17px">تأثيرات الغرفة (لك أنت فقط)</b><p class="muted" style="margin:6px 0">إخفاء التأثيرات على شاشتك فقط، لا يتغير شيء عند الآخرين</p><div class="chips cs" style="flex-direction:column;gap:8px;align-items:stretch"><button class="chip ${g()?'on':''}" data-k="zlHideGift">${g()?'✓ ':''}إخفاء تأثيرات الهدايا</button><button class="chip ${v()?'on':''}" data-k="zlHideVeh">${v()?'✓ ':''}إخفاء تأثيرات المركبات والدخول</button></div><button class="btn g" id="x" style="margin-top:12px">إغلاق</button></div>`;sh.querySelector('#x').onclick=()=>sh.remove();sh.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;localStorage.setItem(k,localStorage.getItem(k)==='1'?'0':'1');draw()})};
 draw();document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()}}
function micModeSheet(){const sh=document.createElement('div');sh.className='sheet';const cur=()=>(window.__st&&window.__st.micMode)||'req';
 const draw=()=>{sh.innerHTML=`<div class="sbox"><b style="font-size:17px">وضع المايك</b><p class="muted" style="margin:6px 0">مفتوح: أي شخص يصعد على مقعد فارغ. بطلب: الصعود بموافقتك والجالسون ينتقلون بحرية. مقفل: الصعود والانتقال كلاهما بموافقتك</p><div class="chips cs" style="flex-direction:column;gap:8px;align-items:stretch"><button class="chip ${cur()==='open'?'on':''}" data-m="open">مفتوح</button><button class="chip ${cur()==='req'?'on':''}" data-m="req">بطلب (الوضع الحالي)</button><button class="chip ${cur()==='locked'?'on':''}" data-m="locked">مقفل (بموافقة المالك)</button></div><button class="btn g" id="x" style="margin-top:12px">إغلاق</button></div>`;sh.querySelector('#x').onclick=()=>sh.remove();sh.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{ws.send(JSON.stringify({t:'micmode',mode:b.dataset.m}));window.__st=Object.assign(window.__st||{},{micMode:b.dataset.m});toast({locked:'المايك مقفل: كل صعود وانتقال بموافقتك',open:'المايك مفتوح للجميع',req:'الصعود بطلب'}[b.dataset.m]);draw()})};
 draw();document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()}}

;(function(){const o=window.reqSync;if(typeof o!=='function')return;
window.reqSync=function(m){try{o(m)}finally{try{micSw(m)}catch(e){}}};
function micSw(m){let b=document.getElementById('micsw');if(!window.ZL_MICSW||!canModR(m)||!document.getElementById('seats')){if(b)b.remove();return}const on=(m.micMode||'req')!=='open';
 if(!b){b=document.createElement('button');b.id='micsw';b.setAttribute('aria-label','قفل المايك');b.style.cssText='position:fixed;top:72px;left:max(10px,calc(50% - 176px));z-index:60;display:flex;align-items:center;gap:7px;padding:5px 9px;border-radius:20px;border:1px solid #6d4fd1;background:#1b0f3d;color:#e9e1ff;font:600 12px inherit;cursor:pointer';
  b.onclick=()=>{const cur=((window.__st||{}).micMode||'req')!=='open';const nm=cur?'open':'locked';ws.send(JSON.stringify({t:'micmode',mode:nm}));window.__st=Object.assign(window.__st||{},{micMode:nm});micSw(window.__st);toast(nm==='locked'?'المايك مقفل: الصعود بموافقتك':'المايك مفتوح للجميع')};document.body.appendChild(b)}
 b.innerHTML='<span>المايك</span><i style="width:34px;height:18px;border-radius:9px;background:'+(on?'#7c3aed':'#475569')+';position:relative;display:inline-block"><i style="position:absolute;top:2px;'+(on?'right:2px':'left:2px')+';width:14px;height:14px;border-radius:50%;background:#fff;display:block"></i></i><span>'+(on?'مقفل':'مفتوح')+'</span>'}
setInterval(()=>{const b=document.getElementById('micsw');if(b&&!document.getElementById('seats'))b.remove()},2000)})();
function mtxH(b){const t=esc(b);const m=t.match(/^(@\S+)(.*)$/s);if(!m)return t;let me0=false;try{me0=!!(window.me&&me.name&&('@'+me.name.split(' ')[0])===m[1].replace(/&amp;/g,'&'))}catch(e){}return '<span class="mnt'+(me0?' mnme':'')+'">'+m[1]+'</span>'+m[2]}

/* v529 level-up medal (wealth / charm / VIP): server event t:'lvup' only */
(function(){if(window.zlLvUp)return;const CF={w:['#f7cf5a','#b8860b','#ffe9a0'],c:['#ff7eb6','#c2185b','#ffd0e4'],v:null},VC=['#cfd6e0','#4ade80','#a855f7','#3b9dff','#f5c542','#ef4444'];
const IC={w:'<path d="M12 22 3 10l3-5h12l3 5z" fill="#d9f4ff" stroke="#fff" stroke-width="1"/><path d="M3 10h18M9 10l3 12 3-12M9 10l-3-5M15 10l3-5" stroke="#6bb6d6" stroke-width=".9" fill="none"/>',c:'<path d="M12 21s-8-5.3-8-11a4.6 4.6 0 0 1 8-3 4.6 4.6 0 0 1 8 3c0 5.7-8 11-8 11z" fill="#ffe3ef" stroke="#fff" stroke-width="1"/>',v:'<path d="M3 18h18l1.5-10-5.5 4-4-7-4 7-5.5-4z" fill="#fff6d8" stroke="#fff" stroke-width="1"/>'};
const NM={w:'ثروة',c:'جاذبية',v:'VIP'};let busy=0,q=[];
function css(){if(document.getElementById('zlLvCss'))return;const s=document.createElement('style');s.id='zlLvCss';s.textContent='.zlLvW{position:fixed;left:50%;top:38%;width:150px;height:150px;margin:-75px 0 0 -75px;z-index:99990;pointer-events:none;display:block;opacity:0;transform:scale(.6);animation:zlLvIn .4s ease-out forwards,zlLvOut .4s ease-in 1.6s forwards}.zlLvR{position:absolute;display:block;left:6px;top:6px;right:6px;bottom:6px;border-radius:50%;background:radial-gradient(circle at 50% 38%,#4a3b78,#1a1233 72%);border:5px solid var(--lc);box-shadow:0 0 18px var(--lg),inset 0 0 14px rgba(255,255,255,.12)}.zlLvR svg{position:absolute;left:38px;top:26px;width:64px;height:64px}.zlLvB{position:absolute;display:block;left:8px;right:8px;top:92px;height:30px;line-height:30px;text-align:center;font:800 17px/30px Tajawal,system-ui,sans-serif;color:#3a2606;background:linear-gradient(#fff2b8,var(--lc));border-radius:5px;box-shadow:0 2px 5px rgba(0,0,0,.45)}.zlLvB:before,.zlLvB:after{content:"";position:absolute;top:6px;width:12px;height:24px;background:var(--ld);z-index:-1}.zlLvB:before{left:-9px;clip-path:polygon(0 0,100% 0,100% 100%,0 100%,35% 50%)}.zlLvB:after{right:-9px;clip-path:polygon(0 0,100% 0,65% 50%,100% 100%,0 100%)}.zlLvS{position:absolute;display:block;left:0;top:0;width:150px;height:150px;border-radius:50%;overflow:hidden;opacity:0}.zlLvS:before{content:"";position:absolute;display:block;top:0;bottom:0;width:36px;left:-50px;background:linear-gradient(100deg,transparent,rgba(255,255,255,.65),transparent);transform:skewX(-20deg);animation:zlLvSw .9s ease-in-out .45s 1 forwards}.zlLvS{animation:zlLvSv 1s linear .4s forwards}.zlLvK{position:absolute;display:block;width:10px;height:10px;background:#fff;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);opacity:0;animation:zlLvK 1s ease-out forwards}body.lowgfx .zlLvS,body.lowgfx .zlLvK{display:none}@keyframes zlLvIn{to{opacity:1;transform:scale(1)}}@keyframes zlLvOut{from{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.9)}}@keyframes zlLvSw{to{left:150px}}@keyframes zlLvSv{0%,95%{opacity:1}100%{opacity:0}}@keyframes zlLvK{0%{opacity:0;transform:scale(.3)}40%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.5) translateY(-8px)}}';document.head.appendChild(s)}
function show(m){busy=1;css();const k=IC[m.k]?m.k:'w',lv=Math.max(1,+m.lv|0);let c=CF[k];if(k==='v'){const x=VC[Math.min(5,Math.max(0,lv-1))];c=[x,x,'#fff']}
const hi=k!=='v'&&lv>=20,d=document.createElement('div');d.className='zlLvW';d.style.setProperty('--lc',c[0]);d.style.setProperty('--ld',c[1]);d.style.setProperty('--lg',hi?c[0]:c[1]);
const pos=[[8,40],[128,20],[14,108],[126,100]];let sp='';pos.forEach((p,i)=>{sp+='<i class="zlLvK" style="left:'+p[0]+'px;top:'+p[1]+'px;animation-delay:'+(.45+i*.12)+'s"></i>'});
d.innerHTML='<span class="zlLvR"><svg viewBox="0 0 24 24">'+IC[k]+'</svg></span><span class="zlLvB">'+(k==='v'?'VIP ':'LV ')+lv+'</span><span class="zlLvS"></span>'+sp;
if(hi)d.firstChild.style.boxShadow='0 0 28px '+c[0]+',inset 0 0 16px rgba(255,255,255,.2)';
document.body.appendChild(d);setTimeout(()=>{d.remove();busy=0;if(q.length)show(q.shift())},2000)}
window.zlLvUp=function(m){if(!m||typeof m!=='object')return;if(busy){if(q.length<2)q.push(m);return}show(m)};})();

/* «وكلتي»: agency + income + wallet screen (agency members only) */
window.__zlAgencyScreen=async function(){
 const prev=document.getElementById('wkov');if(prev)prev.remove();
 const ov=document.createElement('div');ov.id='wkov';ov.dir='rtl';
 ov.style.cssText='position:fixed;inset:0;z-index:9999;background:#0b0618;overflow:auto;padding:10px 12px 90px';
 ov.innerHTML='<div class="hbar"><span class="lg">وكلتي</span><span style="flex:1"></span><button class="rb" id="wkb">'+ic('back')+'</button></div><div id="wkbody"><p class="muted" style="text-align:center;padding:24px">جاري التحميل…</p></div>';
 document.body.appendChild(ov);
 const bk=document.getElementById('wkb');if(bk)bk.onclick=()=>ov.remove();
 let ag=null,wl=null,cw=null;
 try{ag=await api('agency/home')}catch(e){}
 try{wl=await api('wallet')}catch(e){}
 try{cw=await api('cw/home')}catch(e){}
 const box=document.getElementById('wkbody');if(!box)return;
 if(!ag||!ag.agency){box.innerHTML='<p class="muted" style="text-align:center;padding:24px">مش مسجل في وكالة</p>';return}
 const fm=n=>Number(n||0).toLocaleString('en-US');
 const h=(wl&&wl.host)||{};
 const tier=(h.tier>=0)?(h.tier+1):0;
 const mem=(ag.members||[]);
 const pct=ag.needHosts?Math.min(100,Math.round((ag.active||0)/ag.needHosts*100)):0;
 const comLine=(ag.qualified&&ag.commission>0)
   ? 'عمولة الشهر: <b style="color:#4ade80">'+fm(ag.commission)+'$ · '+fm(ag.coins)+' عملة</b>'
   : 'العمولة بتتفعّل عند '+ag.needHosts+' مضيفين نشطين ('+(ag.active||0)+'/'+ag.needHosts+')';
 let html='<div class="sec" style="margin:2px 0 4px"><h3>الوكالة</h3></div><div class="card" style="padding:12px;display:block">'
  +'<div style="display:flex;align-items:center;gap:10px"><span class="ficw" style="width:44px;height:44px;flex:0 0 auto;border-radius:50%;background:linear-gradient(135deg,#8b5cf6,#ec4899);display:flex;align-items:center;justify-content:center">'+ic('build')+'</span>'
  +'<div style="flex:1"><b style="font-size:17px">'+esc(ag.agency.name||'')+'</b><div class="muted">المالك: '+esc(ag.agency.oname||'')+' · '+mem.length+' عضو</div></div>'
  +'<span class="offb">'+(ag.agency.mine?'مالك':'عضو')+'</span></div>'
  +'<div class="muted" style="margin-top:8px">'+comLine+'</div>'
  +'<div class="bar" style="margin-top:6px"><i style="width:'+pct+'%"></i></div>'
  +'<div class="muted" style="margin-top:5px">مضيفين نشطين: '+(ag.active||0)+' / '+ag.needHosts+' · هدايا الفريق: '+fm(ag.team)+' عملة</div></div>';

 html+='<div class="sec" style="margin:12px 0 4px"><h3>الدخل</h3></div><div class="card" style="padding:8px 12px;display:block">'
  +'<div class="lrow"><span>المستوى الشهري</span><b class="vl">'+(tier?('مستوى '+tier):'لسه مش واصل')+'</b></div>'
  +'<div class="lrow"><span>هدايا الشهر</span><b class="vl">'+fm(h.gifts_in)+' عملة</b></div>'
  +'<div class="lrow"><span>ساعات المايك</span><b class="vl">'+((h.mic_seconds||0)/3600).toFixed(1)+' / '+(h.hoursNeed||10)+'</b></div>'
  +'<div class="lrow"><span>أيام النشاط</span><b class="vl">'+(h.activeDays||0)+' / '+(h.daysNeed||10)+'</b></div>'
  +'<div class="lrow"><span>راتب الشهر</span><b class="vl" style="color:#4ade80">'+(h.salary?fm(h.salary)+'$ · '+fm(h.salaryCoins)+' عملة':'0')+'</b></div></div>';

 html+='<div class="sec" style="margin:12px 0 4px"><h3>المحفظة</h3></div><div class="card" style="padding:8px 12px;display:block">'
  +'<div class="lrow"><span>رصيد الكوينز</span><b class="vl">'+fm(cw&&cw.balance)+'</b></div>'
  +'<div class="muted" style="margin-top:2px;font-size:11px">8,200 عملة = $1 · أقل تحويل '+fm(cw&&cw.minTransfer)+' عملة</div>'
  +((cw&&cw.pend&&cw.pend.length)?'<div class="muted" style="margin-top:6px">طلب بيع '+(cw.pend[0].status==='partial'?'بانتظار تأكيدك':'مفتوح')+': <b>'+fm(cw.pend[0].amount)+'</b> عملة</div>':'')
  +'<div style="display:flex;gap:8px;margin-top:8px"><button class="btn" id="wkwallet" style="flex:1">بيع كوينز لوكيل الوكالة</button></div></div>';

 if(mem.length){html+='<div class="sec" style="margin:12px 0 4px"><h3>أعضاء الوكالة</h3></div><div class="card" style="padding:8px 12px;display:block">'
  +mem.slice(0,10).map(x=>'<div class="lrow"><span>'+esc(x.name||'')+'</span><b class="vl">'+fm(x.gifts)+' عملة'+(x.salary?' · '+fm(x.salary)+'$':'')+'</b></div>').join('')+'</div>';}

 box.innerHTML=html;
 const wb=document.getElementById('wkwallet');if(wb)wb.onclick=()=>{ov.remove();try{wallet()}catch(e){}};
};

/* agency host badge: mic in a circle, 18px, only for users in an agency */
(function(){
 const ICON18='/art/badges/host-badge-18.png',ICON24='/art/badges/host-badge-24.png';
 const img=(sz)=>'<img src="'+(sz===24?ICON24:ICON18)+'" width="'+sz+'" height="'+sz+'" alt="" style="display:block;width:'+sz+'px;height:'+sz+'px">';
 const CSS='.agb{display:none;width:18px;height:18px;vertical-align:-3px;margin-inline-start:4px;flex:none}.agb.on{display:inline-block;line-height:0}';
 try{const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st)}catch(e){}
 let S=null,MY=null,T=0,q=0;
 async function load(){try{const r=await fetch('/api/agency/member-ids',{credentials:'same-origin'});const d=await r.json();S=new Set((d&&d.ids||[]).map(Number));T=Date.now()}catch(e){if(!S)S=new Set()}
  if(!MY){try{MY=await fetch('/api/me',{credentials:'same-origin'}).then(x=>x.json())}catch(e){MY=null}}}
 function paint(){if(!S)return;document.querySelectorAll('[data-ag]').forEach(el=>{const uid=+el.dataset.ag;if(!uid)return;const on=S.has(uid);if(el.classList.contains('on')===on)return;if(on){el.innerHTML=img(+el.dataset.agsz===24?24:18);el.classList.add('on')}else{el.innerHTML='';el.classList.remove('on')}});
}
 function kick(){if(q)return;q=setTimeout(()=>{q=0;paint()},150)}
 window.__agPaint=paint;window.__agLoad=load;
 load().then(paint);
 try{new MutationObserver(kick).observe(document.documentElement,{childList:true,subtree:true})}catch(e){}
 setInterval(()=>{if(Date.now()-T>300000)load().then(paint)},60000);
})();
