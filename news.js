// ---- 6c: news center, notifications, visitors, activity, DMs, apply ----
IC.bell='<path d="M6 17V11a6 6 0 0112 0v6l2 2H4z"/><path d="M10 21h4"/>';
IC.msg='<path d="M3 6a2 2 0 012-2h14a2 2 0 012 2v9a2 2 0 01-2 2H9l-5 4v-4a2 2 0 01-1-2z"/>';
IC.eye='<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
IC.pulse='<path d="M3 12h4l3-8 4 16 3-8h4"/>';
IC.hand='<path d="M12 3l2.500 5 5.500.8-4 3.900.9 5.500L12 15.600 7.100 18.200 8 12.700 4 8.800 9.500 8z"/>';
IC.head='<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.500"/><rect x="17" y="14" width="4" height="6" rx="1.500"/>';
NT=localStorage.zlNT||'all';
function nHead(t){return `<div class="top"><button class="rb" id="bk" aria-label="رجوع">${ic('back')}</button><b>${t}</b><span style="width:38px"></span></div>`}
async function newsScreen(){setNav('news');zlPushAsk();let ib={n:0,d:0},dl={list:[]};try{[ib,dl]=await Promise.all([api('inbox'),api('dms')])}catch{}
 const rows=[['vis','الزوار','eye',0,'g3'],['notif','إشعار','bell',ib.n,'g1'],['act','نشاط','pulse',0,'g4'],['apply','تقدم بطلبك','hand',0,'g5']];
 app.innerHTML=`${nHead('الأخبار')}<div class="nrowi">${rows.map(r=>`<button data-k="${r[0]}" class="${r[4]}"><span class="ni">${ic(r[2])}${r[3]?`<i class="nb">${r[3]>99?'99+':r[3]}</i>`:''}</span><b>${r[1]}</b></button>`).join('')}</div>
 ${dl.list.length?dl.list.map(d=>`<div class="nrow ${d.unread?'new':''}" data-u="${d.pid}">${d.official?`<span class="ofl sm"><svg viewBox="0 0 24 24"><path d="M12 2l8 3v6c0 5-3.500 9-8 11-4.500-2-8-6-8-11V5z" fill="currentColor"/></svg></span>`:av(d.uid,46)}<div style="min-width:0;flex:1"><b>${esc(d.name)}</b> ${d.official?'<span class="offb">رسمي</span>':vipB(d.vip)}<div class="muted ell">${d.mine?'أنت: ':''}${esc(d.body)}</div></div><div class="col"><span class="muted">${ago(d.created)}</span>${d.unread?`<i class="nb">${d.unread}</i>`:''}</div></div>`).join(''):emptyN('لا توجد رسائل بعد')}`;
 $('#bk').onclick=()=>history.back();
 const go={notif:notifScreen,vis:visScreen,act:actScreen,apply:applySheet};
 app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>go[b.dataset.k]());app.querySelectorAll('[data-u]').forEach(r=>r.onclick=()=>dmThread(+r.dataset.u))}
const NK={bcast:'· إشعار عام',like:'أعجب بلحظتك',comment:'علّق على لحظتك',follow:'بدأ بمتابعتك',cp_req:'أرسل لك طلب ارتباط',invite_reward:'اشترى بدعوتك، وصلتك مكافأة الدعوة',cp_ok:'قبل طلب الارتباط. أصبحتما شريكين',ag_req:'طلب الانضمام إلى وكالتك',ag_ok:'وافق على طلب انضمامك للوكالة. أنت الآن عضو',ag_no:'رفض طلب انضمامك للوكالة',ag_inv:'دعاك للانضمام إلى وكالته',ag_inv_ok:'قبل دعوتك للانضمام إلى وكالتك',ag_inv_no:'رفض دعوتك للانضمام إلى وكالتك'};
async function notifScreen(){const l=await api('notifs');
 app.innerHTML=`${nHead('إشعار')}${l.length?l.map(n=>`<div class="nrow ${n.seen?'':'new'}" data-u="${n.pid}">${av(n.uid,42)}<div style="min-width:0;flex:1"><b>${esc(n.name)}</b> ${NK[n.kind]||'تفاعل معك'}${n.bbody?`<div class="bbody">${esc(n.bbody)}</div>`:''}<div class="muted">${ago(n.created)}</div></div>${n.kind==='cp_req'?`<button class="btn s" data-cp="${n.pid}" style="margin-inline-start:auto">عرض</button>`:''}${n.kind==='ag_inv'?`<span style="display:flex;gap:6px;margin-inline-start:auto"><button class="btn s" data-ia="ok" data-ref="${n.ref}">قبول</button><button class="btn s g" data-ia="no" data-ref="${n.ref}">رفض</button></span>`:''}</div>`).join(''):emptyN('لا توجد إشعارات بعد')}`;
 $('#bk').onclick=()=>history.back();app.querySelectorAll('[data-u]').forEach(r=>r.onclick=()=>dmThread(+r.dataset.u));app.querySelectorAll('[data-cp]').forEach(b=>b.onclick=e=>{e.stopPropagation();relScreen()});app.querySelectorAll('[data-ia]').forEach(b=>b.onclick=async e=>{e.stopPropagation();try{const r=await api('agency/invites/'+b.dataset.ref+'/answer',{op:b.dataset.ia});toast(r.joined?'انضممت إلى الوكالة':'تم رفض الدعوة');notifScreen()}catch(er){toast(er.message)}})}
const emptyN=t=>`<div class="empty"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#24135c"/><path d="M20 42h24l-3-4V29a9 9 0 00-18 0v9z" fill="#8b5cf6"/></svg><p>${t}</p></div>`;
async function visScreen(){const l=await api('visitors');
 app.innerHTML=`${nHead('الزوار')}${l.length?l.map(v=>`<div class="nrow" data-u="${v.pid}">${av(v.uid,42)}<div><b>${esc(v.name)}</b><div class="mb">${vipB(v.vip)}${lvB(v.lvl)}${gdB(v.gender)}</div></div><span class="muted" style="margin-inline-start:auto">${ago(v.created)}</span></div>`).join(''):emptyN('لم يزر ملفك أحد بعد')}`;
 $('#bk').onclick=()=>history.back();app.querySelectorAll('[data-u]').forEach(r=>r.onclick=()=>dmThread(+r.dataset.u))}
async function actScreen(){const l=await api('activity');const T={post:x=>'نشرت لحظة: '+esc(x.txt||'صورة'),comment:x=>'علّقت: '+esc(x.txt),follow:x=>'بدأت بمتابعة '+esc(x.name),visit:x=>'زرت ملف '+esc(x.name)};
 app.innerHTML=`${nHead('نشاط')}${l.length?l.map(x=>`<div class="nrow"><span class="ni sm">${ic({post:'heart',comment:'chat',follow:'user',visit:'eye'}[x.k])}</span><div>${T[x.k](x)}<div class="muted">${ago(x.created)}</div></div></div>`).join(''):emptyN('لا يوجد نشاط بعد')}`;
 $('#bk').onclick=()=>history.back()}
async function dmList(){app.innerHTML='<div class="dmpg pvtpg" id="pvroot"></div>';await pvtList(document.getElementById('pvroot'),{back:()=>history.back(),open:pid=>dmThread(pid)})}
async function dmThread(pid){scr='dm';pushed();setNav(null);app.innerHTML='<div class="dmpg pvtpg" id="pvroot"></div>';await pvtChat(document.getElementById('pvroot'),pid,{back:()=>history.back(),onread:()=>{try{if(typeof wbnSync==='function')wbnSync()}catch(e){}}})}
async function supportOpen(){const r=await api('dms');if(!r.official.uid)return toast('الخدمة غير متاحة الآن');if(r.official.uid===me.id)return dmList();dmThread(pidOfN(r.official.uid))}
const pidOfN=x=>100000+x;
function applySheet(){const sh=document.createElement('div');sh.className='sheet';let k='host';
 sh.innerHTML=`<div class="sbox"><div class="top"><b>تقدم بطلبك</b><button class="btn s g" id="x">إغلاق</button></div><div class="row" style="margin:8px 0"><button class="btn s" data-k="host" style="flex:1">مضيف</button><button class="btn s g" data-k="agency" style="flex:1">وكالة</button></div><p class="muted" id="ad" style="margin:6px 0"></p><textarea id="nt" rows="3" maxlength="300" placeholder="عرّف بنفسك بإيجاز (اختياري)"></textarea><div class="err" id="e"></div><button class="btn" id="go">إرسال الطلب</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 const D={host:'قدّم طلبك لتصبح مضيفًا في Zaat Live. يصل الطلب لفريق الإدارة ويتم الرد عليك في الرسائل.',agency:'قدّم طلبًا لفتح وكالة. يصل الطلب لفريق الإدارة ويتم الرد عليك في الرسائل.'};
 const up=()=>{sh.querySelector('#ad').textContent=D[k];sh.querySelectorAll('[data-k]').forEach(b=>b.classList.toggle('g',b.dataset.k!==k))};up();
 sh.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{k=b.dataset.k;up()});
 sh.querySelector('#go').onclick=async()=>{try{await api('apply',{kind:k,note:sh.querySelector('#nt').value});sh.remove();toast('تم إرسال طلبك');}catch(e){sh.querySelector('#e').textContent=e.message}}}
// wrap screens for back handling
['newsScreen','notifScreen','visScreen','actScreen','dmList'].forEach(n=>{const o=window[n];window[n]=function(...a){scr='news';pushed();return o.apply(this,a)}});
// home bell with unread dot
(function(){const oh=window.home3;if(!oh)return;window.home3=async function(){const r=await oh.apply(this,arguments);try{const hb=document.querySelector('.hbar');if(hb&&!hb.querySelector('.bellb')){const ib=await api('inbox');const t=ib.n+ib.d;const b=document.createElement('button');b.className='bellb';b.setAttribute('aria-label','الأخبار');b.innerHTML=ic('bell')+(t?`<i class="nb">${t>99?'99+':t}</i>`:'');b.onclick=newsScreen;hb.insertBefore(b,hb.querySelector('.cchip'))}}catch{}return r}})();
// profile rows
(function(){const op=window.profile;window.profile=async function(first){const r=await op.apply(this,arguments);if(first)return r;const pr=document.querySelector('.prows');if(pr&&!pr.querySelector('#nsv')){pr.insertAdjacentHTML('afterbegin',`<button id="nsv"><span class="pi">${ic('head')}</span><b>خدمة العملاء</b>${ic('back')}</button>`);pr.querySelector('#nsv').onclick=supportOpen}return r}})();
// DM button on user card
(function(){const ouc=window.userCard;window.userCard=function(id){ouc(id);const sh=[...document.querySelectorAll('.sheet')].pop();if(!sh||id===me.id)return;setTimeout(()=>{const uf=sh.querySelector('#uf')||sh.querySelector('#uh');if(!uf||sh.querySelector('#udm'))return;if(typeof rid!=='undefined'&&rid&&document.querySelector('.rhead')){const ug=sh.querySelector('#ug');if(ug&&uf.parentNode){ug.className='btn';uf.parentNode.insertBefore(ug,uf)}return}uf.insertAdjacentHTML('beforebegin',`<button class="btn g" id="udm" style="display:flex;align-items:center;justify-content:center;gap:8px">${ic('msg')} رسالة</button>`);sh.querySelector('#udm').onclick=()=>{sh.remove();if(typeof leaveRoom==='function')try{leaveRoom()}catch{}dmThread(100000+id)}},700)}})();

// daily check-in
async function checkinSheet(){let d;try{d=await api('checkin')}catch(e){return toast(e.message)}const sh=document.createElement('div');sh.className='sheet';
 const pos=d.claimed?(d.streak-1)%7:d.streak%7;const done=d.claimed?pos+1:pos;
 sh.innerHTML=`<div class="sbox" style="text-align:center"><b style="font-size:18px">الحضور اليومي</b><div class="muted" style="margin:6px 0 12px">سجل حضورك كل يوم وخذ مكافأتك${d.streak?` · سلسلتك: ${d.streak} ${d.streak===1?'يوم':'أيام'} متواصلة`:''}</div>
 <div class="cirow">${d.rewards.map((r,i)=>`<div class="cic${i<done?' got':''}${i===pos?' today':''}"><span>يوم ${i+1}</span><b>${r}</b></div>`).join('')}</div>
 <button class="btn" id="go" ${d.claimed?'disabled style="opacity:.5"':''}>${d.claimed?'سجلت اليوم، ارجع بكرة':'تسجيل الحضور +' + d.rewards[pos]}</button><button class="btn g" id="x">إغلاق</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 if(!d.claimed)sh.querySelector('#go').onclick=async()=>{try{const r=await api('checkin',{});syncCoins(me.coins+r.reward);sh.remove();toast('مبروك! +'+r.reward+' عملة · سلسلة '+r.streak+' '+(r.streak===1?'يوم':'أيام'))}catch(e){sh.querySelector('#go').textContent=e.message}}}
(function(){const oh=window.home3;if(!oh)return;window.home3=async function(){const r=await oh.apply(this,arguments);try{const hb=document.querySelector('.hbar');if(hb&&!hb.querySelector('#ckb')){const d=await api('checkin');const b=document.createElement('button');b.id='ckb';b.className='bellb';b.setAttribute('aria-label','الحضور اليومي');b.innerHTML=ic('gift')+(d.claimed?'':'<i class="nb" style="min-width:8px;width:8px;height:8px;padding:0"></i>');b.onclick=checkinSheet;hb.insertBefore(b,hb.querySelector('.cchip'));
 const tk=await api('tasks');const anyCan=tk.tasks&&tk.tasks.some(t=>t.can);const tb=document.createElement('button');tb.id='tkb';tb.className='bellb';tb.setAttribute('aria-label','مهام اليوم');tb.innerHTML=ic('trophy')+(anyCan?'<i class="nb" style="min-width:8px;width:8px;height:8px;padding:0"></i>':'');tb.onclick=tasksScreen;hb.insertBefore(tb,hb.querySelector('.cchip'))}}catch{}return r}})();
