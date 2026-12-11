// ---- home restyle, follow system, profile extras, settings ----
IC.copy='<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/>';
IC.flame='<path d="M12 22c4 0 7-2.7 7-6.5 0-3-2-5.5-3.5-7C14 7 13 5 13 2c-4 3-7 7-7 12 0 1.5.3 2.6.8 3.7C7.6 16.6 8 15 9 13.5c0 3 1.5 4.5 3 4.5 2 0 3-2 3-4 2 1.5 3 3.6 3 5.5 0 1.5-.5 2.5-1.5 3.5 2.5-.8 2.5-3.8 2.5-3.8C19.6 14.8 19 19.5 16 21c-1 .6-2.5 1-4 1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 22c-3 0-5.5-2.3-5.5-5.5S9 10 12 7c3 3 5.5 6.5 5.5 9.5S15 22 12 22z"/>';
IC.mega='<path d="M3 11v4a1 1 0 001 1h2l3 5h2v-6M18 8a5 5 0 010 8M21 5a9 9 0 010 14M3 11l14-6v14" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>';
IC.gear='<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>';
IC.heart='<path d="M12 21s-8-5.500-8-11a4.500 4.500 0 018-2.800A4.500 4.500 0 0120 10c0 5.500-8 11-8 11z"/>';
const COVN=['palace','desert','neoncity','space','garden','ocean','carnival','aurora'];
const covH=r=>{const cv=r.cover||'';
 if(cv==='up')return `<img class="rcova" src="/roomcover/${r.id}" loading="lazy" decoding="async" alt="" onerror="this.remove()">`;
 const gm=/^gal:([1-8])$/.exec(cv);if(gm)return `<img class="rcova" src="https://farag22.github.io/zaat-live-assets/art/covers/${COVN[+gm[1]-1]}.webp" loading="lazy" alt="">`;
 const lg=(cv&&RGRAD[+String(cv).slice(3)])||RGRAD[r.id%RGRAD.length];
 return `<div class="rcovdef" style="background:${lg}"><img src="https://farag22.github.io/zaat-live-assets/art/covers/${COVN[r.id%COVN.length]}.webp" loading="lazy" alt=""></div>`};
const lvB=n=>BDG('lv',n);
const clvB=n=>BDG('clv',n);
const gdB=g=>g==='female'?'<span class="gdb f" title="أنثى"><svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 14v8M8.500 18h7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></span>':g==='male'?'<span class="gdb m" title="ذكر"><svg viewBox="0 0 24 24"><circle cx="10" cy="14" r="5" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M14 10l6-6M15 4h5v5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></span>':'';
let VIDEO_UI=false/*v532: live video rooms removed; set true to restore (with VIDEO_ON=1 on the server)*/,HT=(localStorage.zlHT==='live'&&!VIDEO_UI)?'party':(localStorage.zlHT||'party'),HC='',HS='recent',nwsT=null;
const recentRooms=()=>{try{return JSON.parse(localStorage.zlRecent||'[]')}catch{return[]}};
(function(){const oe=window.enter;window.enter=function(id){try{const r=recentRooms().filter(x=>x!==id);r.unshift(id);localStorage.zlRecent=JSON.stringify(r.slice(0,20))}catch{}return oe.apply(this,arguments)}})();
const FLAGC={'مصر':'#ce1126','السعودية':'#006c35','الإمارات':'#00732f','المغرب':'#c1272d','العراق':'#007a3d','الأردن':'#007a3d','الكويت':'#007a3d','الجزائر':'#006233'};
const _hds=(rs,nw,wk)=>JSON.stringify([rs,nw,wk]);
window.__hPrefetch=()=>{const epoch=_homeEpoch, revision=_homeRevision;try{Promise.all([api('me'),api('rooms'),api('news'),api('weekly').catch(()=>null)]).then(([m2,r2,n2,w2])=>{if(epoch!==_homeEpoch||revision!==_homeRevision)return;window.__hCache={me:m2,rs:r2,nw:n2,wk:w2,ds:_hds(r2,n2,w2)}}).catch(()=>{})}catch(e){}};
let _homeEpoch=0,_homeRevision=0;
async function home3(){const epoch=++_homeEpoch, revision=_homeRevision;const _wr=app.classList.contains('inroom');leaveRoom();setNav('home');const _C=window.__hCache;const paint=(me,rs,nw,wk)=>{
 if(epoch!==_homeEpoch||!_hActive())return;
 const bart=id=>id==='logo'?`<img class="bart bartl" src="/icon-192.png" alt="" draggable="false">`:['crown','rocket','castle'].includes(id)?`<img class="bart" src="https://farag22.github.io/zaat-live-assets/art/gifts/${id}.webp" alt="" draggable="false">`:gsvg(id,'bg');
 const _CF=window.CFG||(typeof CFG!=='undefined'?CFG:null);const B=((_CF&&_CF.banners&&_CF.banners.length)?_CF.banners.map(x=>[x.title,x.subtitle||'',x.date||'',x.grad,x.art,x.action||'ev']):null)||[['تحدي نجوم Zaat Live','أكثر غرفة تستقبل هدايا تفوز بشارة النجمة','٠١/١٢ - ٠٧/١٢','linear-gradient(135deg,#7c3aed,#ec4899)','crown','ev'],['بطولة لودو مع الأصدقاء','افتح غرفة والعب لودو من أيقونة الألعاب','٠٥/١٢ - ١٢/١٢','linear-gradient(135deg,#0ea5e9,#6366f1)','rocket','ev'],['تصدّر الترتيب الأسبوعي','أرسل واستقبل الهدايا وارتفع في القائمة','أسبوعي · كل اثنين','linear-gradient(135deg,#f59e0b,#ef4444)','castle','top']];
 const card=r=>{return `<button class="rcard2" data-r="${r.id}">
  <div class="rcov">${covH(r)}${r.locked?'<span class="pkt" style="background:#f59e0b">'+ic('lock')+'</span>':''}${r.is_video?'<span class="pkt vd">فيديو</span>':''}${r.pk?'<span class="pkt">PK</span>':''}</div><span class="vws2">${ic('flame')}${nf(r.online)}</span>
  <div class="rin"><div class="tt">${esc(r.title)}</div>${r.mic&&r.mic.length?`<div class="rmic">${r.mic.slice(0,6).map(i=>av(i,24)).join('')}</div>`:''}<div class="rmeta">${flagImg(r.country)}<b class="${vipNc(r.owner_vip)}">${esc(r.owner)}</b></div></div></button>`};
 const empty=t=>`<div class="empty"><svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#24135c"/><rect x="25" y="14" width="14" height="24" rx="7" fill="#8b5cf6"/><path d="M18 32a14 14 0 0028 0M32 46v6" fill="none" stroke="#c4b5fd" stroke-width="4" stroke-linecap="round"/></svg><p>${t}</p></div>`;
 const roomsHTML=rs=>{if(HT==='mine'){const mine=rs.find(r=>r.mine);const rec=recentRooms();let list=HS==='recent'?rec.map(i=>rs.find(r=>r.id===i)).filter(Boolean):HS==='fol'?rs.filter(r=>r.fol):rs.filter(r=>r.friend);
  if(mine)list=list.filter(r=>r.id!==mine.id);
  return `<div class="sec"><h3>غرفتي</h3></div>${mine?`<div class="rgrid one">${card(mine)}</div>`:`<button class="mkroom" id="mkr"><span>${ic('plus')}</span><div><b>أنشئ غرفتك</b><small>ابدأ غرفة صوتية وادعُ أصدقاءك</small></div></button>`}
  <div class="gtabs sub">${[['recent','حديثاً'],['fol','تابع'],['fr','الأصدقاء']].map(t=>`<button data-s="${t[0]}" class="${t[0]===HS?'on':''}">${t[1]}</button>`).join('')}</div>
  ${list.length?`<div class="rgrid${list.length===1?' one':''}">${list.map(card).join('')}</div>`:empty(HS==='recent'?'لم تدخل أي غرفة بعد':HS==='fol'?'لا توجد غرف للأشخاص الذين تتابعهم الآن':'لا توجد غرف لأصدقائك الآن')}`}
 let list=[...rs].sort((a,b)=>(b.online-a.online)||(b.live-a.live)||(b.id-a.id));if(HC)list=list.filter(r=>r.country===HC);
  return `<div class="sec"><h3>الغرف المباشرة</h3><span class="muted">${list.length} غرفة</span></div>
  ${list.length?`<div class="rgrid rliv">${list.map(card).join('')}</div>`:empty(HC?'لا توجد غرف من '+HC+' الآن':'لا توجد غرف مفتوحة الآن. ابدأ أول غرفة وادعُ أصدقاءك.')}`};
 const body=HT==='mine'?'':`<div class="bann">${B.map((b,i)=>`<div class="bs ${i?'':'on'}${b[4]==='logo'?' bsl':''}${b[4]==='admins'?' bsa':''}" data-ba="${b[5]}" style="background:${b[3]}">${b[4]==='admins'?`<div class="adbn"><span class="adav">${uav(1,60)}</span><div class="adc"><img src="/icon-192.png" alt="" draggable="false"><b>مدير التطبيق</b><em>Zaat Live</em></div><span class="adav">${uav(476,60)}</span></div>`:`<div class="btxt"><b>${b[0]}</b>${b[1]?`<span>${b[1]}</span>`:''}${b[5]==='none'?'':`<div class="bmeta">${b[2]?`<span class="bdate">${b[2]}</span>`:''}<em class="bmore">التفاصيل ‹</em></div>`}</div>${bart(b[4])}`}</div>`).join('')}${B.length>1?`<div class="dots">${B.map((b,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div>`:''}</div>
  ${wk&&(wk.rooms.length||wk.stars.length)?(()=>{const it=[...wk.rooms.map((r,i)=>`<span class="wki" data-r="${r.id}"><i class="mdl m${i+1}">${i+1}</i> ${esc(r.title)}</span>`),...wk.stars.map((u,i)=>`<span class="wki g"><i class="mdl m${i+1}">${i+1}</i> ${esc(u.name)} · ${nf(u.v)} هدية</span>`)];const cp=`<div class="wkt-copy">${it.map(x=>x.replace(' data-r=',' data-x=')).join('<b class="wkdot">•</b>')}<b class="wkdot">•</b></div>`;return `<div class="wkwrap"><div class="wktick" id="wkTgl"><span class="wkt-lab">${gsvg('crown','gs" style="width:14px;height:14px')} أبطال الأسبوع</span><span class="wkt-view"><span class="wkt-track">${cp}${cp}</span></span><svg class="wkt-ch" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fde68a" stroke-width="3" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg></div><div class="wkfull" id="wkFull">${it.map(x=>`<div class="wkrow2">${x}</div>`).join('')}</div></div>`})():''}
  <div class="gtabs cc"><button data-c="" class="${HC===''?'on':''}">الكل</button>${nw.countries.map(c=>`<button data-c="${c}" class="${HC===c?'on':''}">${flagImg(c)}${c}</button>`).join('')}</div>
  <div class="sec"><h3>أخبار Zaat Live ${ic('flame')}</h3><button class="more" id="nwm">أكثر ‹</button></div><div class="nws2">${(nw.big&&nw.big.length?nw.big.map((b,i)=>`<div class="nwc n${i%3} ${i?'':'on'}"><div class="nwt">${uav(b.uid,36)}<div class="nwi"><b>${esc(b.name)}</b> ${vipB(b.vip)}<span class="nact">أرسل ${esc(b.gname)}${b.qty>1?' ×'+b.qty:''}</span></div>${gsvg(b.gift)?`<svg class="nwg" viewBox="0 0 64 64">${GART[b.gift]}</svg>`:''}</div><div class="nwa">${COIN}<b>${nf(b.coins)}</b></div></div>`):nw.news.map((n,i)=>`<div class="nwc n${i%3} ${i?'':'on'}"><div class="nwt"><div class="nwi"><b>${n.t}</b><span class="nact">${n.d}</span></div></div></div>`)).join('')}<div class="dots nd">${(nw.big&&nw.big.length?nw.big:nw.news).map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div></div>
  ${HT==='live'?`<button class="golive" id="goLive"><span class="glv-ic"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="13" height="12" rx="3"/><path d="M15 10l7-4v12l-7-4z"/></svg></span><div class="glv-t"><b>ابدأ بث فيديو مباشر</b><small>غرف فيديو خاصة بالاشتراك · كاميرا + هدايا ودردشة</small></div><span class="glv-soon on">متاح</span></button>`:''}`;

 app.innerHTML=`<div class="hbar"><span class="lg">Zaat Live</span><button class="cchip" id="cc" style="font-family:inherit">${COIN}<span>${nf(me.coins)}</span></button></div>
 <div class="htabs">${[['mine','الخاص بي'],['party','حفلة'],['live','بث مباشر']].filter(t=>VIDEO_UI||t[0]!=='live').map(t=>`<button data-h="${t[0]}" class="${t[0]===HT?'on':''}">${t[1]}</button>`).join('')}</div>${window.CFG&&HT==='mine'?offerBannerHTML(CFG):''}${(nw&&nw.announce)?`<div style="margin:8px 12px 0;padding:10px 14px;background:#2a1a4e;border:1.5px solid #f59e0b;border-radius:14px;color:#fde68a;font-size:13px;display:flex;align-items:center;gap:8px"><span style="color:#f59e0b;flex-shrink:0">${ic('mega')}</span><span>${esc(nw.announce)}</span></div>`:''}${body}<div id="hroomlist">${roomsHTML(rs)}</div><button class="fab" id="fab" aria-label="${rs.some(r=>r.mine)?'غرفتي':'إنشاء غرفة'}">${rs.some(r=>r.mine)?'<img class="fabarw" alt="" src="https://farag22.github.io/zaat-live-assets/art/icons/room_arrow_2x.png" srcset="https://farag22.github.io/zaat-live-assets/art/icons/room_arrow_1x.png 1x,https://farag22.github.io/zaat-live-assets/art/icons/room_arrow_2x.png 2x,https://farag22.github.io/zaat-live-assets/art/icons/room_arrow_3x.png 3x">':ic('plus')}</button>`;
 const mount=$('#hroomlist');
 offerTick();api('config').then(c=>{if(!mount.isConnected||!_hActive())return;window.CFG=c;try{const rt=[...app.querySelectorAll('.bann .bs b')].map(x=>x.textContent).join('|'),ct=(c.banners||[]).map(x=>x.title).join('|');if(c.banners&&c.banners.length&&rt&&rt!==ct&&!window.__bnRe){window.__bnRe=1;return home3()}}catch(e){}const has=app.querySelector('.offer');if(c.offer&&!has&&HT==='mine'){const t=app.querySelector('.htabs');if(t)t.insertAdjacentHTML('afterend',offerBannerHTML(c))}else if(!c.offer&&has)has.remove()}).catch(()=>{});const bs=app.querySelectorAll('.bs'),dt=app.querySelectorAll('.dots i');let bi=0;clearInterval(bannT);if(bs.length)bannT=setInterval(()=>{if(!document.body.contains(bs[0])){clearInterval(bannT);return}bs[bi].classList.remove('on');dt[bi].classList.remove('on');setTimeout(()=>{if(!document.body.contains(bs[0]))return;bi=(bi+1)%bs.length;bs[bi].classList.add('on');dt[bi].classList.add('on')},360)},3500);
 $('#cc').onclick=wallet;const nm2=$('#nwm');if(nm2)nm2.onclick=()=>newsScreen();
 {const cs=app.querySelectorAll('.nwc'),dt=app.querySelectorAll('.nd i');let ni=0;clearInterval(nwsT);if(cs.length>1)nwsT=setInterval(()=>{if(!document.body.contains(cs[0])){clearInterval(nwsT);return}cs[ni].classList.remove('on');dt[ni].classList.remove('on');ni=(ni+1)%cs.length;cs[ni].classList.add('on');dt[ni].classList.add('on')},4000)}
 app.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{HT=localStorage.zlHT=b.dataset.h;home3()});
 app.querySelectorAll('[data-ba]').forEach(b=>b.onclick=()=>{if(b.dataset.ba==='none')return;if(b.dataset.ba==='top'&&window.topScreen)topScreen();else if(window.eventsScreen)eventsScreen()});app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{HC=b.dataset.c;home3()});app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{HS=b.dataset.s;home3()});
 const mk=(vid)=>{let ct='',nst=9,cv='',vt=!!vid&&VIDEO_UI;const sh=document.createElement('div');sh.className='sheet';sh.innerHTML=`<div class="sbox"><b style="font-size:18px">غرفة جديدة</b><input id="t" placeholder="اسم الغرفة" maxlength="40">${VIDEO_UI?`<div class="muted" style="margin-top:6px">نوع الغرفة</div><div class="chips cs"><button class="chip ${vt?'':'on'}" data-vt="0">صوتية</button><button class="chip ${vt?'on':''}" data-vt="1">فيديو + صوت</button></div>`:''}<div class="muted" style="margin-top:6px">عدد المقاعد</div><div class="chips cs">${[5,9,15,20].map(n=>`<button class="chip ${n===9?'on':''}" data-st="${n}">${n} مقعد</button>`).join('')}</div><div class="muted" style="margin-top:6px">الدولة</div><div class="chips cs">${nw.countries.map(c=>`<button class="chip" data-cn="${c}">${c}</button>`).join('')}</div><div class="muted" style="margin-top:6px">غلاف كرت الغرفة</div><div class="cvgal">${COVN.map((n,i)=>`<button class="cvt" type="button" data-cv="gal:${i+1}"><img src="https://farag22.github.io/zaat-live-assets/art/covers/${n}.webp" alt="" loading="lazy"></button>`).join('')}<button class="cvt up" type="button" id="cvup">رفع<br>صورة</button></div><input type="file" id="cvf" accept="image/*" hidden><div class="err" id="e"></div><button class="btn" id="mk">إنشاء الغرفة</button></div>`;document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};
  sh.querySelectorAll('[data-cn]').forEach(b=>b.onclick=()=>{ct=ct===b.dataset.cn?'':b.dataset.cn;sh.querySelectorAll('[data-cn]').forEach(x=>x.classList.toggle('on',x.dataset.cn===ct))});
  sh.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{nst=+b.dataset.st;sh.querySelectorAll('[data-st]').forEach(x=>x.classList.toggle('on',+x.dataset.st===nst))});
  sh.querySelectorAll('[data-vt]').forEach(b=>b.onclick=()=>{vt=b.dataset.vt==='1';sh.querySelectorAll('[data-vt]').forEach(x=>x.classList.toggle('on',(x.dataset.vt==='1')===vt))});
  let cvImg=null;
  sh.querySelectorAll('[data-cv]').forEach(b=>b.onclick=()=>{cv=cv===b.dataset.cv?'':b.dataset.cv;cvImg=null;sh.querySelector('#cvup').classList.remove('on');sh.querySelectorAll('[data-cv]').forEach(x=>x.classList.toggle('on',x.dataset.cv===cv))});
  sh.querySelector('#cvup').onclick=()=>sh.querySelector('#cvf').click();
  sh.querySelector('#cvf').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{cvImg=await cropEditor(f);if(!cvImg)return;cv='';sh.querySelectorAll('[data-cv]').forEach(x=>x.classList.remove('on'));sh.querySelector('#cvup').classList.add('on')}catch{sh.querySelector('#e').textContent='تعذر قراءة الصورة'}};
  const mkBody=()=>({title:sh.querySelector('#t').value,country:ct,seats:nst,cover:cv,is_video:vt});const mkDone=async id=>{if(cvImg)await api('rooms/'+id+'/cover',{img:cvImg});sh.remove();enter(id)};
  sh.querySelector('#mk').onclick=async()=>{try{const r=await api('rooms',mkBody());if(r.existing){const w=document.createElement('div');w.style.cssText='margin-top:10px;padding:12px;background:#2a1a4e;border:1.5px solid #f59e0b;border-radius:12px;text-align:center';w.innerHTML='<div style="margin-bottom:8px;font-size:13px">لديك غرفة مفتوحة بالفعل'+(r.title?' — «'+r.title+'»':'')+'. لا يمكن امتلاك أكثر من غرفة — الإنشاء الجديد سيغلق غرفتك الحالية ويفتح الجديدة بالإعدادات التي اخترتها.</div><div style="display:flex;gap:8px"><button class="btn g" id="mkgo" style="flex:1">افتح غرفتي الحالية</button><button class="btn" id="mkre" style="flex:1">استبدال بغرفة جديدة</button></div>';sh.querySelector('.sbox').appendChild(w);w.querySelector('#mkgo').onclick=()=>{sh.remove();enter(r.id)};w.querySelector('#mkre').onclick=async()=>{try{const r2=await api('rooms',{...mkBody(),replace:1});await mkDone(r2.id)}catch(e2){sh.querySelector('#e').textContent=e2.message}};return}await mkDone(r.id)}catch(e){sh.querySelector('#e').textContent=e.message}}};
 $('#fab').onclick=async()=>{try{const l=await api('rooms');const m=l.find(r=>r.mine);if(m)return enter(m.id)}catch{}mk(false)}
 const bindList=()=>{const mr=mount.querySelector('#mkr');if(mr)mr.onclick=()=>mk(false);mount.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{HS=b.dataset.s;home3()});mount.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>enter(+b.dataset.r))};
 bindList();app.querySelectorAll('.wkwrap [data-r]').forEach(b=>b.onclick=()=>enter(+b.dataset.r));
 const gl=$('#goLive');if(gl)gl.onclick=()=>mk(true);
 const wkT=$('#wkTgl');if(wkT)wkT.onclick=()=>{wkT.classList.toggle('open');$('#wkFull').classList.toggle('open')};
 if(window.navBadges)navBadges(rs);
 _homeView={epoch,mount,paint,update(r){const html=roomsHTML(r);if(html!==this.roomHTML){this.roomHTML=html;mount.innerHTML=html;bindList()}if(window.navBadges)navBadges(r)},roomHTML:roomsHTML(rs)};
 };
 if(_C&&_C.ds)paint(_C.me,_C.rs,_C.nw,_C.wk);else if(_wr)app.innerHTML='<div class="hbar"><span class="lg">Zaat Live</span></div><div class="htabs">'+[['mine','الخاص بي'],['party','حفلة'],['live','بث مباشر']].filter(function(t){return VIDEO_UI||t[0]!=='live'}).map(function(t){return '<button class="'+(t[0]===HT?'on':'')+'">'+t[1]+'</button>'}).join('')+'</div><div class="hsk"><i></i><i></i><i></i><i></i></div>';
 try{const[_me,_rs,_nw,_wk]=await Promise.all([api('me'),api('rooms'),api('news'),api('weekly').catch(()=>null)]);
 if(epoch!==_homeEpoch||!_hActive()||revision!==_homeRevision||(_homeLive&&_homeLive.epoch===epoch))return;
 const _n=_hds(_rs,_nw,_wk);const _same=_C&&_C.ds===_n;window.__hCache={me:_me,rs:_rs,nw:_nw,wk:_wk,ds:_n};me=_me;if(!_same)paint(_me,_rs,_nw,_wk)}catch(e){if(epoch===_homeEpoch&&_hActive()&&!_C&&typeof toast==='function')toast('تعذر تحميل الصفحة الرئيسية')}}
// Home list invalidation. The server sends {t:'rooms_changed'} without room/user data after a committed change.
const _hActive=()=>(!rid||window.__zlMin)&&!!document.querySelector('#nav [data-n="home"].on');
let _homeView=null,_homeLive=null,_homeEventTimer=0;
const _hView=()=>{const v=_homeView;return v&&v.epoch===_homeEpoch&&v.mount.isConnected&&_hActive()?v:null};
const _hPull=(text,mode)=>{
 let node=document.getElementById('hPull');
 if(!node&&text){node=document.createElement('div');node.id='hPull';node.setAttribute('role','status');node.innerHTML='<i aria-hidden="true"></i><span></span>';app.appendChild(node)}
 if(!node)return;
 if(!text){node.remove();return}node.dataset.state=mode;node.querySelector('span').textContent=text;
};
async function _hRefresh(manual=false){
 const view=_hView();if(!view||document.hidden)return;
 if(_homeLive&&_homeLive.epoch===view.epoch){_homeLive.again=_homeLive.again||manual||'rooms';return}
 const run={epoch:view.epoch};_homeRevision++;_homeLive=run;
 if(manual)_hPull('جاري التحديث…','busy');
 try{
  const current=window.__hCache;
  const args=manual?await Promise.all([api('me'),api('rooms'),api('news'),api('weekly').catch(()=>current.wk)]):[current.me,await api('rooms'),current.nw,current.wk];
  if(_hView()!==view)return;
  const [m,rs,nw,wk]=args;if(!Array.isArray(rs))throw new Error('Invalid room list');
  const ds=_hds(rs,nw,wk);
  if(manual){me=m;if(ds!==current.ds||m.coins!==current.me.coins)view.paint(m,rs,nw,wk);else view.update(rs)}else view.update(rs);
  window.__hCache={me:m,rs,nw,wk,ds};
 }catch(e){if(manual&&_hView()===view)toast('تعذر التحديث، اسحب لأسفل للمحاولة مرة أخرى')}
 finally{
  if(_homeLive===run){_homeLive=null;const next=run.again;
   if(manual&&run.epoch===_homeEpoch)_hPull('');if(next&&_hView()?.epoch===run.epoch)_hRefresh(next===true);
  }
 }
}
window.__homeRoomsChanged=()=>{if(!_hView()||document.hidden)return;clearTimeout(_homeEventTimer);_homeEventTimer=setTimeout(()=>_hRefresh(),150)};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)window.__homeRoomsChanged()});
let _hGesture=null;
const _hTop=()=>((document.scrollingElement&&document.scrollingElement.scrollTop)||0)<=1;
const _hBlocked=t=>!!(document.querySelector('.sheet,[role="dialog"]')||t.closest('input,textarea,select,[contenteditable]'));
app.addEventListener('touchstart',e=>{const v=_hView();_hGesture=null;if(!v||!_hTop()||e.touches.length!==1||_hBlocked(e.target)||_homeLive?.epoch===v.epoch)return;
 const t=e.touches[0];_hGesture={epoch:v.epoch,x:t.clientX,y:t.clientY,pulled:0}
},{passive:true});
app.addEventListener('touchmove',e=>{const g=_hGesture;if(!g)return;
 if(g.epoch!==_hView()?.epoch||e.touches.length!==1||!_hTop()||_hBlocked(e.target)){_hGesture=null;_hPull('');return}
 const t=e.touches[0],dx=Math.abs(t.clientX-g.x),dy=t.clientY-g.y;
 if(!g.pulled&&(dy<-9||dx>Math.max(14,dy))){_hGesture=null;return}
 if(!g.pulled&&dy<12)return;
 if(e.cancelable)e.preventDefault();g.pulled=Math.max(0,dy);
 if(!g.pulled)_hPull('');else _hPull(g.pulled>=72?'سيب عشان تحدّث':'اسحب لتحديث الصفحة',g.pulled>=72?'ready':'pull');
},{passive:false});
app.addEventListener('touchend',()=>{const g=_hGesture;_hGesture=null;if(!g||!g.pulled)return;
 if(g.pulled>=72&&_hTop()&&g.epoch===_hView()?.epoch&&!document.querySelector('.sheet,[role="dialog"]'))_hRefresh(true);else _hPull('');
},{passive:true});
app.addEventListener('touchcancel',()=>{if(_hGesture?.pulled)_hPull('');_hGesture=null},{passive:true});

async function myRoom(){const rs=await api('rooms');const m=rs.find(r=>r.mine);if(m)return enter(m.id);HT='mine';localStorage.zlHT='mine';home()}
// ---- settings ----
async function settingsScreen(){setNav('me');const mute=localStorage.zlMute==='1';const low=localStorage.zlLowgfx==='1'||(!localStorage.zlLowgfx&&document.body.classList.contains('lowgfx'));
 app.innerHTML=`<div class="top"><button class="rb" id="bk" aria-label="رجوع">${ic('back')}</button><b>الاعدادات</b><span style="width:38px"></span></div>
 <div class="prows st"><button id="sm"><span class="pi">${ic('mic')}</span><b>أصوات المؤثرات</b><span class="sw ${mute?'':'on'}"><i></i></span></button><button id="sinc"><span class="pi">🎭</span><b>الوضع الغامض</b><small class="muted">إخفاء هويتك في لوحات الترتيب</small><span class="sw ${me.incognito?'on':''}"><i></i></span></button><button id="slg"><span class="pi">⚡</span><b>وضع توفير الأداء</b><small class="muted">يخفف الحركات والمؤثرات للهواتف الضعيفة</small><span class="sw ${low?'on':''}"><i></i></span></button><button id="sc"><span class="pi">${ic('copy')}</span><b>نسخ الـID الخاص بي</b><em>${me.sp||me.pid}</em></button><button id="sp"><span class="pi">${ic('user')}</span><b>تعديل الملف الشخصي</b>${ic('back')}</button><button id="spw"><span class="pi">${ic('lock')}</span><b>تغيير كلمة المرور</b>${ic('back')}</button><button id="sb"><span class="pi">${ic('user')}</span><b>قائمة الحظر</b>${ic('back')}</button><button id="st"><span class="pi">${ic('dots')}</span><b>الشروط والخصوصية</b>${ic('back')}</button><button id="sdel" class="red"><span class="pi">${ic('out')}</span><b>حذف الحساب</b><small class="muted">حذف نهائي للحساب وكل بياناته</small></button><button id="sl" class="red"><span class="pi">${ic('out')}</span><b>تسجيل الخروج</b></button></div>
 <div class="muted" style="text-align:center;margin-top:18px">Zaat Live · إصدار ${window.ZL_BUILD||'1.0'}</div>`;
 $('#bk').onclick=()=>history.back();$('#slg').onclick=()=>{localStorage.zlLowgfx=document.body.classList.contains('lowgfx')?'0':'1';location.reload()};$('#sm').onclick=()=>{localStorage.zlMute=mute?'0':'1';settingsScreen()};$('#sinc').onclick=async()=>{try{const r=await api('incognito',{on:!me.incognito});me.incognito=r.incognito;toast(r.incognito?'الوضع الغامض مفعّل: تظهر كشخص غامض في الترتيب':'تم إيقاف الوضع الغامض');settingsScreen()}catch(e){toast(e.message)}};$('#sc').onclick=()=>{try{navigator.clipboard.writeText(String(me.sp||me.pid))}catch{}toast('تم نسخ الـID')};$('#sp').onclick=()=>profile(false);$('#sb').onclick=blocksSheet;$('#spw').onclick=passSheet;$('#st').onclick=()=>{location.href='/terms.html'};$('#sl').onclick=async()=>{try{await api('logout',{})}catch(e){}window.zlSessionResetReload()};$('#sdel').onclick=deleteSheet}
(function(){const o=window.settingsScreen;window.settingsScreen=function(...a){scr='settings';pushed();return o.apply(this,a)}})();
(function(){const t=window.tone;if(t)window.tone=function(){if(localStorage.zlMute==='1')return;return t.apply(this,arguments)}})();
(function(){const ouc=window.userCard;window.userCard=function(id){ouc(id);const sh=[...document.querySelectorAll('.sheet')].pop();if(!sh)return;
 api('user/'+(100000+id)).then(u=>{if(!document.body.contains(sh))return;const pid=sh.querySelector('.pid');if(!pid)return;
  const _rl=((window.__st)||null)?(window.__st.owner===u.id?'owner':((window.__st.mods||[]).includes(u.id)?'mod':'')):'';pid.insertAdjacentHTML('beforebegin',`<div class="pbadges pbart">${vipB(u.vip)}${lvB(u.lvl)}${clvB(u.clvl||1)}${agePill(u.age,u.gender)||gdB(u.gender)}${sh.querySelector('.hagm')?rlB('hagent'):''}</div>`);
  const _pn=sh.querySelector('.pname');
  if(_pn&&_rl&&typeof ROLE_DISC==='function'){const _w=document.createElement('span');_w.className='pnw';
   if(_rl==='owner'&&_pn.firstChild&&_pn.firstChild.nodeType===Node.TEXT_NODE){
    _w.classList.add('owner-name');const _n=document.createElement('span');_n.className='owner-name-text';_n.dir='auto';
    _n.textContent=_pn.firstChild.textContent.trimEnd();_pn.firstChild.remove();_w.appendChild(_n);
    _w.insertAdjacentHTML('beforeend','<i class="rbd robd">'+ROLE_DISC('owner',20)+'</i>');_pn.prepend(_w);
   }else{while(_pn.firstChild)_w.appendChild(_pn.firstChild);_pn.appendChild(_w);
    _w.insertAdjacentHTML('beforeend','<i class="rbd pnd">'+ROLE_DISC(_rl,20)+'</i>')}}
  pid.insertAdjacentHTML('afterend',`<div class="stats fs" style="margin:8px 0"><div class="stat"><b id="sf1">${nf(u.fans)}</b><span>معجبون</span></div><div class="stat"><b>${nf(u.fol)}</b><span>تابع</span></div><div class="stat"><b>${nf(u.friends)}</b><span>أصدقاء</span></div></div>`);
  if(id!==me.id){const uh=sh.querySelector('#uh');if(uh){uh.insertAdjacentHTML('beforebegin',`<button class="btn ${u.isf?'g':''}" id="uf" style="display:flex;align-items:center;justify-content:center;gap:8px">${ic('heart')} ${u.isf?'إلغاء المتابعة':'متابعة'}</button>`);
   sh.querySelector('#uf').onclick=async()=>{try{const r=await api('follow',{pid:u.pid});const b=sh.querySelector('#uf');b.className='btn '+(r.following?'g':'');b.innerHTML=ic('heart')+' '+(r.following?'إلغاء المتابعة':'متابعة');const f1=sh.querySelector('#sf1');if(f1)f1.textContent=nf(r.fans);toast(r.following?'تمت المتابعة':'تم إلغاء المتابعة')}catch(e){toast(e.message)}};
   const cb=u.club;
   if(cb)uh.insertAdjacentHTML('beforebegin',`<button class="btn ${cb.joined?'':'g'}" id="ucj" style="display:flex;align-items:center;justify-content:center;gap:8px;margin-top:8px"><svg viewBox="0 0 24 24" style="width:18px;height:18px"><path d="M3 8l4.5 4L12 4l4.5 8L21 8l-2 11H5z" fill="#fbbf24"/></svg> ${cb.joined?`معجب Lv.${cb.fl} · ${nf(cb.points)} نقطة — غادر النادي`:`انضم لنادي المعجبين · 100 عملة · ${cb.members} عضو`}</button>`);
   if(cb)sh.querySelector('#ucj').onclick=async()=>{try{if(cb.joined&&!confirm('غادر نادي المعجبين؟ نقاطك ستُفقد'))return;await api(cb.joined?'club/leave':'club/join',{pid:u.pid});toast(cb.joined?'غادرت النادي':'أنت الآن في نادي المعجبين');sh.remove();window.userCard(id)}catch(e){toast(e.message)}};
   uh.insertAdjacentHTML('afterend',`<div class="row" style="gap:8px;margin-top:8px"><button class="btn g s" id="urp" style="flex:1">إبلاغ عن المستخدم</button><button class="btn g s" id="ubl" style="flex:1">${u.blk?'إلغاء الحظر':'حظر'}</button></div>`);
   sh.querySelector('#urp').onclick=()=>{sh.remove();reportSheet(id)};
   sh.querySelector('#ubl').onclick=async()=>{try{const r=await api('block',{pid:u.pid});const bb=sh.querySelector('#ubl');bb.textContent=r.blocked?'إلغاء الحظر':'حظر';toast(r.blocked?'تم حظر المستخدم':'تم إلغاء الحظر')}catch(e){toast(e.message)}}}}}).catch(()=>{})}})();
function reportSheet(id){if(window.zlReport)return window.zlReport('user',100000+id);const sh=document.createElement('div');sh.className='sheet';let kind='إساءة أو تحرش';
 sh.innerHTML=`<div class="sbox"><b>إبلاغ عن مستخدم</b><div class="chips" style="margin:10px 0">${['إساءة أو تحرش','محتوى غير لائق','احتيال','انتحال شخصية','أخرى'].map((k,i)=>`<button class="chip ${i?'':'on'}" data-k="${k}">${k}</button>`).join('')}</div><textarea id="rn" rows="2" maxlength="200" placeholder="تفاصيل إضافية (اختياري)" style="width:100%;background:#120a33;border:1.5px solid #33206e;border-radius:12px;color:#fff;padding:10px;font-family:inherit;resize:none"></textarea><div class="err" id="e"></div><button class="btn" id="go">إرسال البلاغ</button><button class="btn g" id="x">إلغاء</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 sh.querySelectorAll('[data-k]').forEach(c=>c.onclick=()=>{kind=c.dataset.k;sh.querySelectorAll('[data-k]').forEach(x=>x.classList.toggle('on',x===c))});
 sh.querySelector('#go').onclick=async()=>{try{await api('report',{pid:100000+id,kind,note:sh.querySelector('#rn').value,room:window.rid||null});sh.remove();toast('تم إرسال البلاغ، سيراجعه فريق Zaat Live')}catch(e){sh.querySelector('#e').textContent=e.message}}}
function deleteSheet(){const sh=document.createElement('div');sh.className='sheet';
 sh.innerHTML=`<div class="sbox"><b style="color:#fb7185">حذف الحساب نهائيًا</b>
 <div class="muted" style="font-size:12.5px;line-height:1.9;margin:8px 0">هيتحذف حسابك وكل البيانات المرتبطة بيه: الرسائل، اللحظات والتعليقات، الهدايا والعملات، المتابعات، الإشعارات، والغرف اللي أنت مالكها (بتتقفل). الحذف مش ممكن الرجوع فيه.</div>
 <input id="dp" type="password" placeholder="كلمة المرور للتأكيد" autocomplete="current-password" style="width:100%"><div class="err" id="e"></div>
 <button class="btn" id="go" style="background:linear-gradient(135deg,#be123c,#7c3aed)">احذف حسابي نهائيًا</button><button class="btn g" id="x">إلغاء</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 sh.querySelector('#go').onclick=async()=>{const b=sh.querySelector('#go'),E=sh.querySelector('#e'),pw=sh.querySelector('#dp').value;
  if(!pw){E.textContent='اكتب كلمة المرور للتأكيد';return}
  b.disabled=true;b.textContent='جارٍ الحذف…';
  try{await api('account/delete',{password:pw});sh.remove();toast('تم حذف الحساب وبياناته');
   try{localStorage.clear()}catch(e){}
   setTimeout(()=>{location.href='/delete-account?done=1'},600);
  }catch(e){E.textContent=e.message;b.disabled=false;b.textContent='احذف حسابي نهائيًا'}}}

async function blocksSheet(){let l=[];try{l=await api('blocks')}catch(e){return toast(e.message)}const sh=document.createElement('div');sh.className='sheet';
 sh.innerHTML=`<div class="sbox"><b>قائمة الحظر</b><div class="muted" style="font-size:12px;margin-bottom:8px">المستخدمون المحظورون لا يظهر محتواهم لك ولا يستطيعون مراسلتك.</div>${l.length?l.map(u=>`<div class="lrow" style="width:100%">${uav(u.b,36)}<b>${esc(u.name)}</b><span class="muted">ID: ${u.sp||u.pid}</span><button class="btn g s" data-b="${u.b}" style="margin-right:auto">إلغاء الحظر</button></div>`).join(''):'<p class="muted">لا يوجد مستخدمون محظورون</p>'}<button class="btn g" id="x">إغلاق</button></div>`;
 document.body.appendChild(sh);sh.querySelector('#x').onclick=()=>sh.remove();sh.onclick=e=>{if(e.target===sh)sh.remove()};
 sh.querySelectorAll('[data-b]').forEach(b=>b.onclick=async()=>{try{await api('block',{pid:100000+(+b.dataset.b)});toast('تم إلغاء الحظر');sh.remove();blocksSheet()}catch(e){toast(e.message)}})}

function passSheet(){const sh=document.createElement('div');sh.className='sheet';
 sh.innerHTML=`<div class="sbox"><b>تغيير كلمة المرور</b><input id="po" type="password" placeholder="كلمة المرور الحالية" style="width:100%;margin-top:10px"><input id="pn1" type="password" placeholder="كلمة المرور الجديدة (6 أحرف على الأقل)" style="width:100%;margin-top:8px"><input id="pn2" type="password" placeholder="تأكيد كلمة المرور الجديدة" style="width:100%;margin-top:8px"><div class="err" id="e"></div><button class="btn" id="go">حفظ</button><button class="btn g" id="x">إلغاء</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 sh.querySelector('#go').onclick=async()=>{const o=sh.querySelector('#po').value,n1=sh.querySelector('#pn1').value,n2=sh.querySelector('#pn2').value;const E=sh.querySelector('#e');
  if(n1!==n2){E.textContent='كلمتا المرور الجديدتان غير متطابقتين';return}
  try{await api('password',{oldp:o,newp:n1});sh.remove();toast('تم تغيير كلمة المرور')}catch(e){E.textContent=e.message}}}
