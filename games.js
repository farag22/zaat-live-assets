// ---- Fun Game center: original coin games (test coins) ----
const GI={
rocket:`<svg viewBox="0 0 64 64"><defs><linearGradient id="gr1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d28d9"/><stop offset="1" stop-color="#1e1b4b"/></linearGradient></defs><rect width="64" height="64" rx="14" fill="url(#gr1)"/><path d="M32 8c8 8 10 20 6 32H26C22 28 24 16 32 8z" fill="#f8fafc"/><circle cx="32" cy="24" r="4.500" fill="#38bdf8"/><path d="M26 40l-8 8 2-12zM38 40l8 8-2-12z" fill="#ef4444"/><path d="M29 42h6l-3 12z" fill="#fbbf24"/></svg>`,
chicken:`<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#14532d"/><rect y="40" width="64" height="24" fill="#334155"/><path d="M0 52h64" stroke="#fde68a" stroke-width="2" stroke-dasharray="8 6"/><ellipse cx="30" cy="30" rx="13" ry="11" fill="#fff"/><circle cx="40" cy="20" r="7" fill="#fff"/><path d="M46 20l7 2-7 3z" fill="#f59e0b"/><circle cx="42" cy="18" r="1.600" fill="#111"/><path d="M36 12q3-6 6-1" stroke="#ef4444" stroke-width="3" fill="none"/></svg>`,
boxes:`<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#7c2d12"/><rect x="12" y="26" width="40" height="26" rx="4" fill="#f59e0b"/><rect x="10" y="20" width="44" height="10" rx="3" fill="#fbbf24"/><rect x="29" y="20" width="6" height="32" fill="#ef4444"/><path d="M32 20c-8-10-14-2-8 0zM32 20c8-10 14-2 8 0z" fill="#ef4444"/></svg>`,
ludo:`<svg viewBox="0 0 64 64"><rect x="6" y="6" width="52" height="52" rx="12" fill="#1d1450" stroke="#8b5cf6" stroke-width="3"/><circle cx="20" cy="20" r="6" fill="#ef4444"/><circle cx="44" cy="20" r="6" fill="#22c55e"/><circle cx="20" cy="44" r="6" fill="#3b82f6"/><circle cx="44" cy="44" r="6" fill="#fbbf24"/></svg>`,
pk:`<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1e1b4b"/><path d="M0 0h32v64H0z" fill="#7f1d1d" opacity=".75"/><path d="M32 0h32v64H32z" fill="#1e3a8a" opacity=".75"/><path d="M34 12l-10 18h7l-3 22 12-20h-7l3-20z" fill="#fbbf24"/></svg>`,
luck:`<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#4a1d96"/><rect x="14" y="28" width="36" height="24" rx="4" fill="#ec4899"/><rect x="12" y="22" width="40" height="10" rx="3" fill="#f472b6"/><rect x="29" y="22" width="6" height="30" fill="#fbbf24"/><path d="M32 22c-8-10-14-2-8 0zM32 22c8-10 14-2 8 0z" fill="#fbbf24"/></svg>`};
GI.lt=`<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#431407"/><circle cx="22" cy="30" r="13" fill="#fbbf24"/><circle cx="22" cy="30" r="9" fill="#fde68a"/><circle cx="43" cy="30" r="12" fill="#f97316"/><path d="M37 22l3 3M49 22l-3 3M43 19v4" stroke="#431407" stroke-width="2" stroke-linecap="round"/><path d="M22 44h20" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/></svg>`;
GI.slot=`<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#134e4a"/><rect x="10" y="14" width="44" height="28" rx="6" fill="#f8fafc"/><circle cx="21" cy="28" r="6" fill="#ef4444"/><path d="M32 22l2 4 4 .5-3 3 .8 4.5-3.8-2-3.8 2 .8-4.5-3-3 4-.5z" fill="#fbbf24"/><path d="M40 24h8M44 20v16" stroke="#7c3aed" stroke-width="4" stroke-linecap="round"/><rect x="14" y="48" width="36" height="6" rx="3" fill="#0d9488"/></svg>`;
GI.catSvg=`<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#4c1d95"/><ellipse cx="32" cy="38" rx="16" ry="14" fill="#f8fafc"/><circle cx="32" cy="24" r="13" fill="#f8fafc"/><path d="M22 14l2 8M42 14l-2 8" stroke="#f8fafc" stroke-width="5" stroke-linecap="round"/><rect x="20" y="20" width="24" height="7" rx="3.500" fill="#7c3aed"/><circle cx="26" cy="23" r="1.8" fill="#fff"/><circle cx="38" cy="23" r="1.8" fill="#fff"/><path d="M30 30q2 3 4 0" stroke="#ec4899" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="52" rx="7" ry="4" fill="#fbbf24"/></svg>`;
GI.cat=`<img class="fgimg" src="https://farag22.github.io/zaat-live-assets/art/games/cat_tile.webp" alt="" onerror="this.outerHTML=GI.catSvg">`;
GI.crown=`<svg viewBox="0 0 24 24"><path d="M3 9L7.5 13 12 5l4.5 8L21 9v9H3z" fill="#fbbf24" stroke="#b45309" stroke-width="1.1"/><circle cx="12" cy="4.2" r="1.5" fill="#fde68a"/><circle cx="2.7" cy="7.6" r="1.3" fill="#fde68a"/><circle cx="21.3" cy="7.6" r="1.3" fill="#fde68a"/></svg>`;
GI.dice=`<svg viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#7c2d12"/><rect x="10" y="10" width="20" height="20" rx="5" fill="#f8fafc" transform="rotate(-8 20 20)"/><rect x="34" y="34" width="20" height="20" rx="5" fill="#fde047" transform="rotate(10 44 44)"/><circle cx="18" cy="18" r="2.2" fill="#1e1b4b"/><circle cx="24" cy="24" r="2.2" fill="#1e1b4b"/><circle cx="41" cy="41" r="2.2" fill="#7c2d12"/><circle cx="47" cy="41" r="2.2" fill="#7c2d12"/><circle cx="41" cy="47" r="2.2" fill="#7c2d12"/><circle cx="47" cy="47" r="2.2" fill="#7c2d12"/></svg>`;
const GDEF=[['rocket','صاروخ الحظ','hot'],['cat','القط الطماع','hot'],['slot','سلوت الحظ','hot'],['lt','أسد أم نمر','new'],['chicken','عبور الدجاجة','new'],['boxes','صناديق الحظ','new'],['dice','نرد الحظ','new'],['ludo','لودو','']];
// Farag 2026-12-03: only rocket/cat/slot stay live; the rest are hidden from every menu (code kept for recovery)
const GOFF={lt:1,chicken:1,boxes:1,dice:1,ludo:1};const GON=GDEF.filter(g=>!GOFF[g[0]]);
async function funScreen(){setNav('me');let ib={coins:me.coins};try{ib=await api('games/info')}catch{}let rs=[];try{rs=await api('rooms')}catch{}let dt={list:[]};try{dt=await api('games/daily-top')}catch{}
 app.innerHTML=`<div class="top"><button class="rb" id="bk" aria-label="رجوع">${ic('back')}</button><b class="fglogo">Fun Game</b><span class="cchip" id="fc">${COIN}<span>${nf(ib.coins)}</span></span></div>
 <div class="fghero"><div><b>مركز الألعاب</b><span>العب ونافس واكسب</span>${window.__jk>0?`<div style="margin-top:6px;color:#fde047;font-size:13px">⭐ جائزة LUCKY STAR الكبرى: <b>${nf(window.__jk)}</b></div>`:""}</div><svg viewBox="0 0 64 64">${GI.rocket.replace(/<svg[^>]*>|<\/svg>/g,'')}</svg></div>
 <div class="sec"><h3>🏆 ترتيب اليوم</h3></div>${dt.list.length?dt.list.map((x,i)=>`<div class="lrow"><span class="rk">${i+1}</span><b style="flex:1;min-width:0" class="ell">${esc(x.name)}</b>${x.vip?vipB(x.vip):''}<span class="vl">${nf(x.v)}</span></div>`).join(''):'<div class="note">لا فائزين بعد اليوم — كن الأول!</div>'}
 <div class="fggrid">${GON.map(g=>`<button class="fgc" data-g="${g[0]}">${g[2]?`<i class="fgt ${g[2]}">${g[2]==='hot'?'Hot':'جديد'}</i>`:''}${GI[g[0]]}<b>${g[1]}</b></button>`).join('')}</div>`;
 $('#bk').onclick=()=>history.back();app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>b.dataset.g==='ludo'?(toast('افتح لودو من زر الألعاب داخل أي غرفة'),myRoom()):playGame(b.dataset.g));
 app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>enter(+b.dataset.r))}
(function(){window.gamesHub=funScreen;const o=window.funScreen;window.funScreen=function(...a){scr='news';pushed();return o.apply(this,a)};window.gamesHub=window.funScreen})();
function playGame(k){document.querySelectorAll('.sheet.gsh').forEach(s2=>{const b2=s2.querySelector('#x,#gcx');if(b2)b2.click();else s2.remove()});const sh=document.createElement('div');sh.className='sheet gsh';const BL=k==='cat'?(window.__catbets||[1000,10000,50000,100000,1000000]):[100,500,1000,5000];let bet=BL[0];
 const T={rocket:'صاروخ الحظ',chicken:'عبور الدجاجة',boxes:'صناديق الحظ',cat:'القط الطماع',slot:'سلوت الحظ',lt:'أسد أم نمر',dice:'نرد الحظ'};
 sh.innerHTML=`<div class="sbox gbox"><div class="top"><b class="${k==='cat'?'cwtt':''}">${k==='cat'?GI.crown:''}${T[k]}</b><span class="cchip" id="gb">${COIN}<span>${nf(me.coins)}</span></span><button class="btn s g" id="x">إغلاق</button></div><div id="stage"></div><div class="betlab">الرهان:</div><div class="bets" id="bets">${BL.map(b=>`<button data-b="${b}" class="${b===bet?'on':''}">${nf(b)}</button>`).join('')}</div><div class="err" id="e"></div><button class="btn" id="act">ابدأ</button><div class="muted" style="text-align:center;font-size:11px;margin-top:6px">النتيجة تُحسب على الخادم بعدالة</div></div>`;
 document.body.appendChild(sh);const $$=s=>sh.querySelector(s);let busy=false,timer=null;
 let onClose=null,closed=false,wd=0;const close=()=>{if(closed)return;closed=true;clearInterval(wd);clearInterval(timer);try{onClose&&onClose()}catch(e){}sh.remove()};wd=setInterval(()=>{if(!sh.isConnected)close()},250);$$('#x').onclick=close;
 const setCoins=c=>syncCoins(c);
 const err=m=>$$('#e').textContent=m||'';const lock=l=>{$$('#bets').classList.toggle('off',l);const w=$$('#cww');if(w)w.classList.toggle('betopen',!l)};
 sh.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{if($$('#bets').classList.contains('off'))return;bet=+b.dataset.b;sh.querySelectorAll('[data-b]').forEach(x=>x.classList.toggle('on',x===b))});
 const act=$$('#act'),st=$$('#stage');if(k==='cat'){sh.classList.add('catsh');$$('#bets').classList.add('many')}
 if(k==='rocket'){
  let S=null;
  const extra=document.createElement('div');extra.innerHTML=`<div id="chist" class="chist"></div><div id="cplayers" class="cplayers"></div>`;st.after(extra);
  const draw=(m,cls,txt)=>{st.innerHTML=`<div class="rsky ${cls||''}"><div class="rm">${m?'x'+m.toFixed(2):'x1.00'}</div><svg class="rkt" style="bottom:${Math.min(70,((m||1)-1)*14)}%" viewBox="0 0 64 64"><path d="M32 6c8 8 10 20 6 32H26C22 26 24 14 32 6z" fill="#f8fafc"/><circle cx="32" cy="22" r="4.500" fill="#38bdf8"/><path d="M26 38l-8 8 2-12zM38 38l8 8-2-12z" fill="#ef4444"/><path d="M29 40h6l-3 ${cls==='boom'?0:14}z" fill="#fbbf24"/></svg>${txt?`<div class="rt">${txt}</div>`:''}</div>`};
  const render=()=>{if(!S)return;
   extra.querySelector('#chist').innerHTML=S.hist&&S.hist.length?S.hist.map(h=>`<span class="ch ${h<2?'lo':h>=10?'big':''}">x${h}</span>`).join(''):'';
   extra.querySelector('#cplayers').innerHTML=S.players&&S.players.length?S.players.map(p=>`<div class="cprow${p.cashed?' won':''}"><b class="ell">${esc(p.name)}</b><span>${nf(p.bet)}</span><em>${p.cashed?'x'+p.mult:'…'}</em></div>`).join(''):'';
   if(S.phase==='bet'){draw(0,'','تبدأ الجولة خلال '+Math.ceil(S.in/1000)+' ث');act.disabled=!!S.me;act.textContent=S.me?'راهنت '+nf(S.me.bet)+' — بانتظار البدء':'راهن '+nf(bet)}
   else if(S.phase==='fly'){draw(S.mult);act.disabled=!S.me||S.me.cashed;act.textContent=S.me?(S.me.cashed?'سحبت عند x'+S.me.mult:'اسحب x'+S.mult.toFixed(2)+' ('+nf(Math.floor(S.me.bet*S.mult))+')'):'شاهد — راهن في الجولة القادمة'}
   else if(S.phase==='done'){draw(S.at,'boom','انفجر الصاروخ عند x'+S.at.toFixed(2));act.disabled=true;act.textContent='انتهت الجولة'}
   else{draw(0,'','جولة جديدة تبدأ الآن…');act.disabled=true;act.textContent='انتظر'}};
  const tick=async()=>{try{S=await api('games/crash/state');render();if(S.me&&!S.me.cashed)lock(true);else lock(false)}catch{}};
  act.disabled=true;act.onclick=async()=>{if(busy)return;err('');busy=true;try{
   if(S&&S.phase==='bet'&&!S.me){const r=await api('games/crash/bet',{bet});setCoins(r.coins)}
   else if(S&&S.phase==='fly'&&S.me&&!S.me.cashed){const r=await api('games/crash/cash',{});if(!r.crashed){setCoins(r.coins);tone&&tone([523,659,784],.09)}}
   await tick()}catch(e){err(e.message)}busy=false};
  timer=setInterval(tick,300);tick();
 }
 if(k==='chicken'){let pos=0,live=false,mults=[];for(let i=1;i<=8;i++)mults.push((Math.floor(100*0.9/Math.pow(.75,i))/100));
  const draw=(dead,msg)=>{st.innerHTML=`<div class="road">${mults.map((m,i)=>`<div class="lane ${i+1<=pos?'done':''} ${i+1===pos+1&&live?'nx':''}"><span>x${m.toFixed(2)}</span>${i+1===pos&&!dead?`<i class="ck">${GI.chicken}</i>`:''}${dead&&i+1===pos+1?'<i class="car"></i>':''}</div>`).join('')}</div>${msg?`<div class="rt2">${msg}</div>`:''}`};draw();
  const btns=()=>{act.textContent=live?(pos>0?'اعبر (التالي)':'اعبر'):'ابدأ';};
  sh.insertAdjacentHTML('beforeend','');const cb=document.createElement('button');cb.className='btn g';cb.style.cssText='margin-top:8px;display:none';cb.textContent='اسحب الأرباح';act.after(cb);
  const endr=()=>{live=false;lock(false);cb.style.display='none';btns()};
  act.onclick=async()=>{if(busy)return;busy=true;err('');try{
   if(!live){const r=await api('games/chicken/start',{bet});setCoins(r.coins);live=true;pos=0;lock(true);draw();cb.style.display='block';cb.textContent='اسحب الأرباح';btns()}
   else{const r=await api('games/chicken/step',{});if(r.dead){pos=r.k-1;draw(true,'صدمتك سيارة! خسرت الرهان');endr()}else{pos=r.k;draw();if(r.end){setCoins(r.coins);draw(false,'وصلت للنهاية! ربحت '+nf(r.win));endr()}else{cb.textContent='اسحب '+nf(Math.floor(bet*r.mult))}}}}catch(e){err(e.message)}busy=false};
  cb.onclick=async()=>{if(busy||!live)return;busy=true;try{const r=await api('games/chicken/cash',{});setCoins(r.coins);draw(false,'ربحت '+nf(r.win)+' عملة');endr()}catch(e){err(e.message)}busy=false};btns();
 }
 if(k==='dice'){let target=50,rec=[];
  const dmult=()=>Math.floor(97/(100-target)*100)/100;
  st.innerHTML=`<div class="dicebox"><div class="dnum" id="dn">؟</div><div class="dzones"><i class="dzwin" id="dzw"></i></div><input type="range" class="dslider" id="dt" min="5" max="95" value="50" dir="ltr"><div class="dinfo" id="di"></div><div class="drec" id="drec"></div></div>`;
  const info=()=>{$$('#di').innerHTML=`اربح إذا جاء الرقم <b>أعلى من ${target}</b> · فرصة الفوز ${100-target}% · مضاعف <b>x${dmult().toFixed(2)}</b>`;const z=$$('#dzw');z.style.left=target+'%';z.style.width=(100-target)+'%'};
  const drawRec=()=>{$$('#drec').innerHTML=rec.map(x=>`<span class="${x.w?'w':''}">${x.r}</span>`).join('')};
  $$('#dt').oninput=e=>{target=+e.target.value;info()};info();act.textContent='ادحرج النرد';
  act.onclick=async()=>{if(busy)return;busy=true;err('');lock(true);
   try{const r=await api('games/dice/roll',{bet,target});setCoins(r.coins);
    const dn=$$('#dn');const sh2=setInterval(()=>{dn.textContent=1+Math.floor(Math.random()*100);dn.className='dnum roll'},70);
    await new Promise(x=>setTimeout(x,900));clearInterval(sh2);
    dn.textContent=r.roll;dn.className='dnum '+(r.win?'win':'lose');
    if(r.win)toast('ربحت '+nf(r.win)+' عملة');
    rec.unshift({r:r.roll,w:r.win>0});rec=rec.slice(0,10);drawRec()
   }catch(e){err(e.message)}
   lock(false);busy=false}
 }
 if(k==='cat'){
  const ART={chicken:'chicken',pepper:'tomato',goat:'cow',apple:'apple',fish:'fish',carrot:'carrot',shrimp:'shrimp',corn:'corn'};
  const FOODS=[['chicken','دجاجة',45],['pepper','طماطم',5],['goat','بقرة',15],['apple','تفاحة',5],['fish','سمكة',25],['carrot','جزرة',5],['shrimp','جمبري',10],['corn','ذرة',5]];
  let rot=0,S=null,spinFor=0,tickSnd=0,cfDone=0,rfDone=0,CH=null,TOP=null,topTick=0,winShown=0,blueTm=0,winTm=0;
  sh.classList.add('catfull');
  const sndOn=()=>localStorage.getItem('gc_snd')!=='0';
  const snd=(a,d)=>{if(!closed&&sh.isConnected&&sndOn()&&window.tone)tone(a,d)};
  const SNDON='<svg viewBox="0 0 24 24" width="15" height="15"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="#fff"/><path d="M16 9q3 3 0 6M18.5 6.5q5 5.5 0 11" stroke="#fff" stroke-width="1.7" fill="none" stroke-linecap="round"/></svg>';
  const SNDOFF='<svg viewBox="0 0 24 24" width="15" height="15"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="#fff"/><path d="M16 9l6 6M22 9l-6 6" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/></svg>';
  const WW=Math.min(375,Math.round(innerWidth*.91),Math.max(200,innerHeight-440)),WR=Math.round(WW*.370),HB=Math.round(WW*.365),PD=Math.round(WW*.235);
  const DOTS=(()=>{const c=HB/2,r=Math.round(HB*.44);let L='';for(let i=0;i<16;i++){const a=(i*22.5-90)*Math.PI/180;L+=`<circle cx="${(c+r*Math.cos(a)).toFixed(1)}" cy="${(c+r*Math.sin(a)).toFixed(1)}" r="${Math.max(2,Math.round(HB*.026))}"/>`}return `<svg class="gcdot" width="${HB}" height="${HB}" viewBox="0 0 ${HB} ${HB}"><g fill="#ffd23f" stroke="#a16207" stroke-width="1">${L}</g></svg>`})();
  const SPOKES=(()=>{const c=WW/2,r1=Math.round(HB*.42),r2=Math.round(WR+PD*.15);let L='';for(let i=0;i<8;i++){const a=(i*45-90)*Math.PI/180;L+=`<line x1="${(c+r1*Math.cos(a)).toFixed(1)}" y1="${(c+r1*Math.sin(a)).toFixed(1)}" x2="${(c+r2*Math.cos(a)).toFixed(1)}" y2="${(c+r2*Math.sin(a)).toFixed(1)}"/>`}return `<svg class="gcspk" width="${WW}" height="${WW}" viewBox="0 0 ${WW} ${WW}"><g stroke="#8b5a2b" stroke-width="9" stroke-linecap="round">${L}</g><g stroke="#c98d4d" stroke-width="4.5" stroke-linecap="round">${L}</g></svg>`})();
  st.innerHTML=`<div class="gcf">
  <div class="gct"><b>Greedy Cat</b><button class="btn s g gcxb" id="gcx">إغلاق</button></div>
  <div class="gcs">
   <div class="gcrw"><span class="gcrw1"><button class="gcrule" id="gcrule">القواعد <i>‹</i></button><button class="gcsnd" id="gcsnd">${sndOn()?SNDON:SNDOFF}</button></span><span class="gcround2">الجوله الحاليه <b id="gcrid">…</b></span></div>
   <div class="gcwinav" id="gcwinav" hidden></div>
   <div class="gcw" style="width:${WW}px;height:${WW}px">${SPOKES}
    <div class="gcwheel" id="gcwh">${FOODS.map((f,i)=>`<div class="gcpodw" style="width:${PD}px;height:${PD}px;margin:-${PD/2}px 0 0 -${PD/2}px;transform:translate(${Math.round(WR*Math.sin(i*Math.PI/4))}px,${Math.round(-WR*Math.cos(i*Math.PI/4))}px)"><div class="gcpod" id="gcpod-${f[0]}" data-f="${f[0]}"><img src="https://farag22.github.io/zaat-live-assets/art/games/podf_${ART[f[0]]}.png" alt=""><em class="gcxband">times ${f[2]}</em></div><em class="stk" hidden></em><em class="gchot" hidden>Hot</em></div>`).join('')}</div>
    <div class="gchub" style="width:${HB}px;height:${HB}px">${DOTS}<img class="gccat" src="https://farag22.github.io/zaat-live-assets/art/games/rf_hubcat.webp" alt=""><img class="gcpeek" src="https://farag22.github.io/zaat-live-assets/art/games/rf_hubpeek.webp" alt="" hidden><div class="gcor" id="gcor" hidden>s <b id="gcorn"></b></div><div class="gccd"><span id="gccdt">حدد الوقت</span><b id="gccds"></b></div></div>
    <div class="gclegs" style="top:calc(50% + ${Math.round(HB*.30)}px);height:${Math.round(WW*.53)}px"><i class="l"></i><i class="r"></i><b class="f" style="left:calc(50% - ${Math.round(.469*WW*.53)}px)"></b><b class="f" style="left:calc(50% + ${Math.round(.469*WW*.53)}px)"></b></div>
   </div>
   <button class="gcside gcpz" id="gcpz"><img src="https://farag22.github.io/zaat-live-assets/art/games/rf_pizza.webp" alt=""><span>البيتزا<em class="stk" hidden></em></span></button>
   <button class="gcside gcsl" id="gcsl"><img src="https://farag22.github.io/zaat-live-assets/art/games/rf_salad.webp" alt=""><span>السلطه<em class="stk" hidden></em></span></button>
  </div>
  <div class="gcpan">
   <div class="gccur"><button class="gccurc" id="gcq">?</button><span class="gccurp"><img class="sel" src="https://farag22.github.io/zaat-live-assets/art/games/rf_xcoin.webp" alt=""></span></div>
   <div class="gchint" id="gchint">اختر مبلغ المراهنه ، اختر الطعام</div>
   <div class="gcchips" id="gcchips"></div>
  </div>
  <div class="gcdome"></div>
  <div class="gcm">
   <div class="gcbar"><span class="gcbal"><span>فائز اليوم</span><b><b id="gctopv">0</b><img src="https://farag22.github.io/zaat-live-assets/art/games/rf_xcoin.webp" alt=""></b></span><button class="gcmy" id="gcmy">سجلي</button><span class="gcbal" id="gcbalbox"><span id="gcballab">رصيد xcoins</span><b><b id="gcbalv">${nf(me.coins)}</b><img id="gcbalic" src="https://farag22.github.io/zaat-live-assets/art/games/rf_xcoin.webp" alt=""></b></span></div>
   <div class="gcchests" id="gcchests"></div>
   <div class="gcres" id="gcres"></div>
  </div>
  <div class="gcpanel" id="gcpanel" hidden></div>
  <div class="gcpanel" id="gcrules" hidden></div>
  <div class="gcpanel gctop" id="gctopup" hidden></div>
  <div class="gcwins" id="gcwins" hidden></div>
  <div class="gcbluew" id="gcblue" hidden></div>
 </div>`;
  act.style.display='none';
  $$('#gcx').onclick=close;
  const msg=m=>{const e=$$('#gchint');if(e&&e._h!==m){e._h=m;e.innerHTML=m||'اختر مبلغ المراهنه ، اختر الطعام'}};
  const setBal=c=>{const e=$$('#gcbalv');if(e)e.textContent=nf(c)};
  const curIc=()=>'https://farag22.github.io/zaat-live-assets/art/games/rf_xcoin.webp';
  const balShow=()=>setBal(me.coins);
  const showWins=()=>{const w=$$('#gcwins');if(!w||!S||S.land===undefined)return;const ic2=ART[FOODS[S.land][0]];const ws=S.winners||[];
   const pod=(i,cr,nm)=>ws[i]?`<div class="gcwpod p${nm}"><span class="gcwcr"><img src="https://farag22.github.io/zaat-live-assets/art/games/rf_crown_${cr}.png" alt=""><b>${nm}</b></span>${av(ws[i].uid,58)}<i>${esc(ws[i].name)}</i><u>${nf(ws[i].win)}<img src="https://farag22.github.io/zaat-live-assets/art/games/rf_xcoin.webp" alt=""></u></div>`:`<div class="gcwpod p${nm}"><span class="gcwcr"><img src="https://farag22.github.io/zaat-live-assets/art/games/rf_crown_${cr}.png" alt=""><b>${nm}</b></span><span class="gcwempt">?</span><i>—</i><u>0</u></div>`;
   w.innerHTML=`<div class="gcwbox"><div class="gcwbar"><img class="ut" src="https://farag22.github.io/zaat-live-assets/art/games/rf_fork.png" alt=""><span class="gcwfood"><img src="https://farag22.github.io/zaat-live-assets/art/games/rf_ic_${ic2}.webp" alt=""></span><img class="ut" src="https://farag22.github.io/zaat-live-assets/art/games/rf_knife.png" alt=""><img class="cf c1" src="https://farag22.github.io/zaat-live-assets/art/games/rf_conf1.png" alt=""><img class="cf c2" src="https://farag22.github.io/zaat-live-assets/art/games/rf_conf2.png" alt=""></div>
   <div class="gcwp"><img class="gcwpcats" src="https://farag22.github.io/zaat-live-assets/art/games/rf_cats2.png" alt="">
    <div class="gcwrd"><img class="gcwric" src="https://farag22.github.io/zaat-live-assets/art/games/rf_ic_${ic2}.webp" alt=""> نتيجه الجوله ${nf(S.id)}</div>
    <div class="gcwln">الفائز في هذه الجوله: <b>${nf(S.me&&S.me.hit?S.me.win:0)}</b><img src="https://farag22.github.io/zaat-live-assets/art/games/rf_xcoin.webp" alt=""></div>
    ${S.me&&S.me.bonus>0?'<div class="gcwln">مكافأة الحظ: <b>'+nf(S.me.bonus)+'</b><img src="https://farag22.github.io/zaat-live-assets/art/games/rf_xcoin.webp" alt=""></div>':''}
    <div class="gcwln">رهانك في هذه الجوله: <b>${nf(S.me?S.me.total:0)}</b><img src="https://farag22.github.io/zaat-live-assets/art/games/rf_xcoin.webp" alt=""></div>
    <div class="gcwdv"><img src="https://farag22.github.io/zaat-live-assets/art/games/rf_curl_r.png" alt=""><span>الفائز الاكبر لهذه الجوله</span><img src="https://farag22.github.io/zaat-live-assets/art/games/rf_curl_l.png" alt=""></div>
    <div class="gcwpods">${pod(2,'o',3)}${pod(0,'g',1)}${pod(1,'s',2)}</div>
   </div></div>`;
   w.hidden=false;clearTimeout(winTm);winTm=setTimeout(()=>{w.hidden=true},3000);w.onclick=()=>{clearTimeout(winTm);w.hidden=true}};
  const openBlue=async()=>{const b=$$('#gcblue');if(!b)return;if(!b.hidden){b.hidden=true;clearInterval(blueTm);return}
   b.hidden=false;b.innerHTML='<div class="gcbl"><div class="gcpt">جاري التحميل…</div></div>';
   b.onclick=e2=>{if(e2.target===b){b.hidden=true;clearInterval(blueTm)}};
   try{const L=await api('games/cat/leaders');const t=L.today||[],y=L.yday;
    const king=(x,lab)=>`<div class="gcblk"><span class="gcblav">${uav(x?x.uid:0,96,{fr:'fr_gold'})}</span><b>${x?esc(x.name):'—'}</b><i>${lab}</i><u>${x?nf(x.win):'0'}<img src="https://farag22.github.io/zaat-live-assets/art/games/rf_chick.png" alt=""></u></div>`;
    const rows=t.slice(1,5).map((r,i)=>`<div class="gcblr"><b class="rk">${i+2}</b>${av(r.uid,38)}<span class="nm">${esc(r.name)}</span><u>${nf(r.win)}<img src="https://farag22.github.io/zaat-live-assets/art/games/rf_chick.png" alt=""></u></div>`).join('');
    b.innerHTML=`<div class="gcbl"><button class="gcblx" id="gcblx">✕</button><div class="gcblcd">⏳ <b id="gcblcdv">--:--:--</b></div><div class="gcblk2">${king(t[0],'ملك اليوم')}${king(y,'ملك البارحة')}</div><div class="gcblrows">${rows||'<div class="gcpt" style="color:#fff;text-align:center">لا فائزين بعد اليوم — كن أول الملوك!</div>'}</div></div>`;
    const cd=()=>{const e=$$('#gcblcdv');if(!e){clearInterval(blueTm);return}const nw=new Date();const md=new Date(nw);md.setHours(24,0,0,0);const sc=Math.max(0,Math.floor((md-nw)/1000));e.textContent=[Math.floor(sc/3600),Math.floor(sc%3600/60),sc%60].map(x=>String(x).padStart(2,'0')).join(':')};
    $$('#gcblx').onclick=()=>{b.hidden=true;clearInterval(blueTm)};cd();blueTm=setInterval(cd,1000)
   }catch{b.innerHTML='<div class="gcbl"><div class="gcpt">تعذر التحميل</div></div>'}};
  const CHLAB=['20M','50M','100M','200M','500M'];
  const NEEDS=[20000000,50000000,100000000,200000000,500000000];
  const drawChests=()=>{const e=$$('#gcchests');if(!e)return;const chs=CH&&CH.chests?CH.chests:CHLAB.map(()=>({need:0,reward:0,claimed:false,can:false}));
   const w=CH&&CH.wagered||0;let prog=1;if(w<NEEDS[4]){for(let i=0;i<5;i++){if(w<NEEDS[i]){const pv=i?NEEDS[i-1]:0;prog=(i+(w-pv)/(NEEDS[i]-pv))/5;break}}}
   e.innerHTML=`<div class="gctrk"><div class="gctrkf" style="width:${Math.max(0,Math.min(100,prog*100))}%"></div></div>`+chs.map((c,i)=>`<div class="gcch ${c.claimed?'done':c.can?'can':''}" data-ch="${i}" style="right:${10+i*20}%"><img src="https://farag22.github.io/zaat-live-assets/art/games/rf_chest.webp" alt=""><b>${CHLAB[i]}</b></div>`).join('');
   e.querySelectorAll('[data-ch]').forEach(b=>b.onclick=openMy)};
  const drawRec=rr=>{const e=$$('#gcres');if(!e)return;e.innerHTML='<span class="gcresl">النتيجه:</span>'+(rr&&rr.length?rr.slice(0,10).map((v,i)=>`<span class="gcric">${i===0?'<i class="gcnew">new</i>':''}<img src="https://farag22.github.io/zaat-live-assets/art/games/rf_ic_${ART[FOODS[v][0]]}.webp" alt=""></span>`).join(''):'<span class="gcresl" style="opacity:.7">—</span>')};
  const drawTop=()=>{const w=$$('#gcwinav');if(w){w.hidden=false;w.innerHTML=`${av(TOP&&TOP.uid?TOP.uid:0,40)}<span class="gccrown"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M3 9l4 3.5L12 6l5 6.5L21 9l-1.6 8H4.6L3 9z" fill="#ffd23f" stroke="#a16207" stroke-width="1.1"/></svg></span>`}
   const t=$$('#gctopv');if(t)t.textContent=TOP&&TOP.win?nf(TOP.win):'0'};
  const loadTop=async()=>{try{TOP=await api('games/cat/top');drawTop()}catch{}};
  const openMy=async()=>{const p=$$('#gcpanel');if(!p)return;if(!p.hidden){p.hidden=true;return}
   p.innerHTML='<div class="gcpt">جاري التحميل…</div>';p.hidden=false;
   try{const[my]=await Promise.all([api('games/cat/my')]);
    const chs=CH&&CH.chests?CH:await api('games/cat/chests').catch(()=>null);CH=chs||CH;
    const nxt=CH&&CH.chests?CH.chests.find(x=>!x.claimed):null;const pct=nxt?Math.min(100,Math.round(100*(CH.wagered||0)/nxt.need)):100;
    p.innerHTML=`<div class="gcph"><b>سجلي في Greedy Cat</b><button id="gcpx">إغلاق</button></div>`+(CH&&CH.chests?`<div class="gcchs">${CH.chests.map((c,i)=>`<div class="gcch2 ${c.claimed?'done':c.can?'can':''}"><img src="https://farag22.github.io/zaat-live-assets/art/games/rf_chest.webp" alt=""><b>+${nf(c.reward)}</b><i>${c.claimed?'تم الاستلام':'راهن '+CHLAB[i]}</i>${c.can?`<button data-cl="${i}">استلم</button>`:''}</div>`).join('')}</div><div class="gcprog"><div style="width:${pct}%"></div></div><div class="gcpt" style="padding-top:2px">${nxt?'إجمالي مراهناتك '+nf(CH.wagered)+' — الصندوق القادم عند '+CHLAB[CH.chests.indexOf(nxt)]:'كل الصناديق مستلمة! إجمالي مراهناتك '+nf(CH.wagered)}</div>`:'')+(TOP&&TOP.top?`<div class="gcpt">🏆 فائز اليوم: <b>${esc(TOP.top.name)}</b> +${nf(TOP.top.win)}</div>`:'')+(my.rows.length?my.rows.map(r=>{const live=S&&+r.rid===S.id&&S.phase!=='result';return `<div class="gcpr"><span>جولة ${nf(r.rid)}</span><span>رهان ${nf(r.stake)}</span><b style="color:${r.win?'#4ade80':live?'#fbbf24':'#f87171'}">${r.win?'+'+nf(r.win):live?'قيد اللعب':'خسارة'}</b></div>`}).join(''):'<div class="gcpt">لا جولات بعد — راهن وجرّب حظك!</div>');
    $$('#gcpx').onclick=()=>{p.hidden=true};
    p.querySelectorAll('[data-cl]').forEach(b=>b.onclick=async()=>{b.disabled=true;try{const r=await api('games/cat/chest',{i:+b.dataset.cl});setCoins(r.coins);balShow();if(window.confetti)confetti(36);snd([523,659,784,1047],.12);CH=null;p.hidden=true;loadChests()}catch(e2){err(e2.message);b.disabled=false}})}catch{p.innerHTML='<div class="gcpt">تعذر التحميل</div>'}};
  $$('#gcmy').onclick=openMy;
  $$('#gcwinav').onclick=openBlue;
  const openTop=()=>{const p=$$('#gctopup');if(!p)return;if(!p.hidden){p.hidden=true;return}
   const cv=$$('#gcbalv');const cb=cv?cv.textContent:'0';
   p.innerHTML=`<div class="gcsh"><div class="gcph"><b>الرصيد&nbsp;<img src="https://farag22.github.io/zaat-live-assets/art/games/rf_xcoin.webp" style="width:15px;vertical-align:-2px" alt="">&nbsp;${cb}</b><button id="gctpx">إغلاق</button></div><div class="gcpt" style="padding:10px 4px">لشحن رصيدك توجه إلى المحفظة واختر الباقة المناسبة</div><button class="btn" id="gcgow" style="width:100%;margin-top:6px">فتح المحفظة</button></div>`;
   p.hidden=false;$$('#gctpx').onclick=()=>{p.hidden=true};
   $$('#gcgow').onclick=()=>{p.hidden=true;if(window.wallet)wallet()}};
  $$('#gcbalbox').onclick=openTop;
  const openRules=()=>{const r=$$('#gcrules');if(!r)return;if(!r.hidden){r.hidden=true;return}
   r.innerHTML=`<div class="gcph"><b>القواعد</b><button id="gcrx">إغلاق</button></div><div class="gcpt" style="line-height:1.9">اختر مبلغ الرهان من الرقائق ثم اضغط على طعام في العجلة.<br>البيتزا والسلطة ليستا للرهان: أحيانًا يمنح النظام حظًّا عشوائيًّا مكافأة لكل اللاعبين المراهنين في الجولة (من 10% إلى 50% من رهانك، بحد أقصى 100,000).<br>عند توقف العجلة يفوز من اختار الطعام الصحيح بمضاعفه.<br>الصناديق تُفتح بإجمالي مراهناتك وتمنحك عملات إضافية.</div>`;r.hidden=false;$$('#gcrx').onclick=()=>{r.hidden=true}};
  $$('#gcrule').onclick=openRules;const gq=$$('#gcq');if(gq)gq.onclick=openRules;
  $$('#gcsnd').onclick=()=>{localStorage.setItem('gc_snd',sndOn()?'0':'1');$$('#gcsnd').innerHTML=sndOn()?SNDON:SNDOFF};
  const hubMode=(m,sec)=>{const cat=$$('.gchub .gccat'),pk=$$('.gchub .gcpeek'),bd=$$('#gcor');if(!cat||!pk||!bd)return;
   if(m==='bet'){cat.hidden=false;pk.hidden=true;bd.hidden=true}
   else{cat.hidden=true;pk.hidden=false;if(m==='spin'){bd.hidden=false;const n=$$('#gcorn');if(n)n.textContent=sec}else bd.hidden=true}};
  let hopTimer=0;
  const clearHl=()=>FOODS.forEach(f=>{const pd=$$('#gcpod-'+f[0]);if(pd)pd.classList.remove('hl')});
  const startHop=(land,T)=>{clearTimeout(hopTimer);clearHl();T=Math.max(1800,Math.min(T||4000,9000));const N=Math.max(10,Math.round(T/170));const off=(((land-N)%8)+8)%8;let k=0;const step=()=>{if(closed)return;clearHl();const pd=$$('#gcpod-'+FOODS[(off+k)%8][0]);if(pd)pd.classList.add('hl');snd([660],.03);if(k<N){k++;hopTimer=setTimeout(step,Math.max(60,Math.round(T*(2*k+1)/(N*N))))}};step()};
  const drawFoods=()=>{const hot=S&&S.phase==='bet'&&S.totals?Object.entries(S.totals).filter(x=>+x[1]>0).sort((a,b)=>b[1]-a[1])[0]:null;
   FOODS.forEach(f=>{const b=$$('#gcpod-'+f[0]);if(!b)return;const w=b.closest('.gcpodw');const hh=w?w.querySelector('.gchot'):null;if(hh)hh.hidden=!(hot&&hot[0]===f[0]);const stk=S&&S.me&&S.me.spots?+S.me.spots[f[0]]||0:0;const em=w?w.querySelector('.stk'):null;if(em){em.hidden=!stk;em.textContent=stk?nf(stk):''}b.classList.toggle('on',stk>0)});
   [['gcpz','pizza'],['gcsl','salad']].forEach(([id,k])=>{const b=$$('#'+id);if(b)b.classList.toggle('on',!!(S&&S.phase==='result'&&S.lucky===k))})};
  const syncBets=()=>{const e0=$$('#gcchips');if(!S||!S.bets)return;if(S.bets.join()===BL.join()&&e0&&e0.childElementCount)return;BL.length=0;BL.push(...S.bets);window.__catbets=S.bets;if(!BL.includes(bet))bet=BL[0];
   const e=$$('#gcchips');if(!e)return;e.innerHTML=BL.map(b=>`<button class="gcchip ${b===bet?'on':''}" data-b="${b}"><img src="${curIc()}" alt=""><span class="gcnum">${b}</span></button>`).join('');e.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{bet=+b.dataset.b;e.querySelectorAll('.gcchip').forEach(x=>x.classList.toggle('on',x===b))})};
  // multi-touch betting: every finger/tap sends its own stake at once; display is optimistic, server settles
  let pend=0,optS={},optC=0;
  const place=async pk=>{err('');if(!S||S.phase!=='bet'){msg('انتظر جولة الرهان القادمة');return}
   if(pend>=24)return;const st=bet;pend++;optS[pk]=(optS[pk]||0)+st;optC+=st;
   try{const r=await api('games/cat/bet',{bet:st,pick:pk});pend--;optS[pk]-=st;optC-=st;S.me=r.me;S.count=Math.max(S.count||0,1);
    if(pend===0){optS={};optC=0;setCoins(r.coins);balShow()}else{S.me=Object.assign({},r.me,{spots:Object.assign({},r.me.spots)});for(const k2 in optS)S.me.spots[k2]=(S.me.spots[k2]||0)+optS[k2]}
    drawFoods();msg('إجمالي رهانك: '+nf(r.me.total+(pend?Object.values(optS).reduce((x,y)=>x+y,0):0)))}
   catch(e2){pend--;optS[pk]-=st;optC-=st;if(pend===0){optS={};optC=0}err(e2.message);msg(e2.message);drawFoods()}};
  const tap=pk=>{place(pk);if(S&&S.phase==='bet'&&pend>0){S.me=S.me||{spots:{},total:0};S.me.spots=Object.assign({},S.me.spots);S.me.spots[pk]=(S.me.spots[pk]||0)+bet;try{drawFoods()}catch(e){}}};
  const padPk=el=>{if(!el)return null;for(const f of FOODS)if(el.closest('#gcpod-'+f[0]))return f[0];return null};
  const ts0=$$('.gcpods')||$$('.gcgrid')||sh;let lastTouch=0;
  sh.addEventListener('touchstart',e=>{let hit=false;for(const t of e.changedTouches){const pk=padPk(t.target);if(pk){hit=true;tap(pk)}}if(hit){lastTouch=Date.now();e.preventDefault()}},{passive:false});
  FOODS.forEach(f=>{const b=$$('#gcpod-'+f[0]);if(b)b.onclick=()=>{if(Date.now()-lastTouch<700)return;tap(f[0])}});
  const render=()=>{if(!S)return;syncBets();const sec=Math.ceil(S.in/1000);
   const rid=$$('#gcrid');if(rid)rid.textContent=nf(S.id);
   const cdt=$$('#gccdt'),cds=$$('#gccds');
   if(S.phase==='bet'){lock(false);hubMode('bet',sec);if(rot!==0){rot=0;const wh0=$$('#gcwh');if(wh0){wh0.style.transition='none';wh0.style.transform='rotate(0deg)';void wh0.offsetWidth;wh0.style.transition=''}}if(cdt)cdt.textContent='حدد الوقت';if(cds)cds.textContent=sec+'s';
    if(sec<=3&&sec!==tickSnd){tickSnd=sec;snd([880],.05)}
    if(!S.me)msg()}
   else if(S.phase==='spin'){lock(true);if(sec>3){hubMode('spin',sec);if(cdt)cdt.textContent='النتيجه قادمه'}else{hubMode('bet');if(cdt)cdt.textContent='show time'}if(cds)cds.textContent='';msg('النتيجة قادمة…');
    if(spinFor!==S.id&&S.land!==undefined){spinFor=S.id;startHop(S.land,S.in);snd([392,523,659,784],.12)}}
   else{lock(true);hubMode('result',sec);if(cdt)cdt.textContent='';if(cds)cds.textContent='';
    const fn=S.land!==undefined?FOODS[S.land][1]:'';const fo=S.land!==undefined?FOODS[S.land][0]:'';
    FOODS.forEach((f,i)=>{const pd=$$('#gcpod-'+f[0]);if(pd)pd.classList.toggle('win',i===S.land)});
    if(S.me){if(S.me.hit){msg('القط أكل '+fn+'! ربحت +'+nf(S.me.win));if(!cfDone){cfDone=1;if(window.confetti)confetti(36);snd([523,659,784,1047],.12)}}
     else msg('القط أكل '+fn+' — حظ أوفر');
     if(!rfDone){rfDone=1;api('games/info').then(r=>{setCoins(r.coins);balShow()}).catch(()=>{});loadChests()}}
    else msg('القط أكل '+fn+'!');
    if(S.lucky){const lk=S.lucky==='pizza'?'البيتزا':'السلطة';if(S.me&&S.me.bonus>0){msg('حظ من '+lk+'! مكافأة +'+nf(S.me.bonus));if(!cfDone){cfDone=1;if(window.confetti)confetti(24)}}else msg('حظ من '+lk+' للمراهنين')}
    if(S.winners&&winShown!==S.id&&(S.me||S.winners.length)){winShown=S.id;setTimeout(()=>{if(document.body.contains(sh))showWins()},600)}}
   drawFoods();drawRec(S.recent||[])};
  const poll=async()=>{if(closed)return;try{const r=await api('games/cat/state');if(closed)return;if(!S||S.id!==r.id){spinFor=0;tickSnd=0;cfDone=0;rfDone=0;winShown=0;FOODS.forEach(f=>{const pd=$$('#gcpod-'+f[0]);if(pd)pd.classList.remove('win')});clearTimeout(hopTimer);clearTimeout(winTm);clearHl();const w0=$$('#gcwins');if(w0)w0.hidden=true}S=r;render();if(++topTick%15===1)loadTop()}catch{}};
  const loadChests=async()=>{try{CH=await api('games/cat/chests');drawChests()}catch{}};
  onClose=()=>{clearTimeout(hopTimer);clearInterval(blueTm);clearTimeout(winTm)};
  drawChests();drawRec([]);loadChests();loadTop();poll();timer=setInterval(poll,1000);
 }
 if(k==='slot'){const SIC={
seven:`<svg viewBox="0 0 40 40"><path d="M8 8h24l-12 24h-8l12-20H10z" fill="#a855f7" stroke="#6b21a8" stroke-width="1.6"/><path d="M12 10h18l-10 20" stroke="#e9d5ff" stroke-width="1.4" fill="none" opacity=".7"/></svg>`,
star:`<svg viewBox="0 0 40 40"><path d="M20 4l4.5 10 11 1-8 7.5 2.2 11L20 28l-9.7 5.5 2.2-11L4.5 15l11-1z" fill="#fbbf24" stroke="#b45309" stroke-width="1.6"/><path d="M20 9l3 7" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/></svg>`,
bell:`<svg viewBox="0 0 40 40"><path d="M20 6c7 0 11 5 11 12v6l4 6H5l4-6v-6c0-7 4-12 11-12z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6"/><circle cx="20" cy="33" r="3" fill="#fbbf24" stroke="#b45309" stroke-width="1.2"/><path d="M14 12c2-2 5-3 7-2" stroke="#cbd5e1" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
cherry:`<svg viewBox="0 0 40 40"><path d="M20 8c-1 6-4 9-8 11M20 8c2 5 5 8 9 10" stroke="#16a34a" stroke-width="2" fill="none"/><path d="M20 8c3-3 7-4 10-2-2 3-6 4-10 2z" fill="#22c55e"/><circle cx="12" cy="25" r="7" fill="#ef4444" stroke="#991b1b" stroke-width="1.6"/><circle cx="28" cy="24" r="7" fill="#dc2626" stroke="#991b1b" stroke-width="1.6"/><circle cx="10" cy="22" r="2" fill="#fca5a5" opacity=".9"/><circle cx="26" cy="21" r="2" fill="#fca5a5" opacity=".9"/></svg>`,
lemon:`<svg viewBox="0 0 40 40"><ellipse cx="20" cy="21" rx="13" ry="9" fill="#fde047" stroke="#a16207" stroke-width="1.6"/><path d="M8 18c3-3 7-4 11-3" stroke="#fef9c3" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M6 21h4M30 21h4" stroke="#a16207" stroke-width="2.4" stroke-linecap="round"/></svg>`,
bar:`<svg viewBox="0 0 40 40"><rect x="7" y="20" width="26" height="12" rx="3" fill="#fbbf24" stroke="#b45309" stroke-width="1.6" transform="skewX(-8)"/><path d="M13 23h18" stroke="#fde68a" stroke-width="2.4" stroke-linecap="round" transform="skewX(-8)"/><rect x="14" y="8" width="14" height="6" rx="2" fill="#fde68a" stroke="#b45309" stroke-width="1.2"/></svg>`};
  const SYMS=['seven','star','bell','cherry','lemon','bar'];
  let spinning=false;
  st.innerHTML=`<div class="slwrap"><div class="slwin" id="slg"></div><div class="slreels">${[0,1,2].map(i=>`<div class="slreel" id="sl${i}"><span>${SIC.seven}</span></div>`).join('')}</div><div class="slbeam"></div></div><div class="rt2" id="slmsg">ثلاثة رموز متطابقة تربح حتى x50! رمزان متطابقان يعيدان رهانك</div><div class="cwrec" id="slr"></div>`;
  const msg=m=>{const e=$$('#slmsg');if(e)e.innerHTML=m||''};
  const drawRec=rr=>{const e=$$('#slr');if(e)e.innerHTML=rr.length?'<span>النتائج:</span>'+rr.map(x=>`<i class="${x.m>1?'w':''}">${x.r.map(y=>SIC[y]).join('')}</i>`).join(''):''};
  api('games/slot/recent').then(r=>drawRec(r.recent||[])).catch(()=>{});
  act.textContent='دوّر';
  act.onclick=async()=>{if(busy||spinning)return;err('');spinning=true;lock(true);act.textContent='تدور...';msg('');$$('#slg').className='slwin';
   let r;try{r=await api('games/slot/spin',{bet})}catch(e){err(e.message);spinning=false;lock(false);act.textContent='دوّر';return}
   const iv=setInterval(()=>{for(let i=0;i<3;i++){const el=$$('#sl'+i);if(el&&el.dataset.stop!=='1')el.innerHTML='<span>'+SIC[SYMS[Math.floor(Math.random()*6)]]+'</span>'}},90);
   const settle=(i)=>{const el=$$('#sl'+i);el.dataset.stop='1';el.innerHTML='<span>'+SIC[r.reels[i]]+'</span>';el.classList.add('land');tone&&tone([440+i*160],.08)};
   [0,1,2].forEach(i=>setTimeout(()=>settle(i),700+i*600));
   setTimeout(()=>{clearInterval(iv);spinning=false;lock(false);act.textContent='دوّر';setCoins(r.coins);
    [0,1,2].forEach(i=>{const el=$$('#sl'+i);if(el){el.dataset.stop='';el.classList.remove('land')}});
    if(r.mult>1){$$('#slg').className='slwin on';msg('<b style="color:#4ade80">ثلاثة متطابقة! ربحت '+nf(r.win)+' عملة x'+r.mult+'</b>');if(window.confetti)confetti(40);tone&&tone([523,659,784,1047],.12)}
    else if(r.mult===1){msg('<b style="color:#93c5fd">رمزان متطابقان، رهانك رجع لك</b>');tone&&tone([392,523],.1)}
    else{msg('لا تطابق، حظ أوفر');tone&&tone([330,262],.12)}
    drawRec(r.recent||[])},2600)}
 }
 if(k==='lt'){const LION=`<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#92400e"/><circle cx="24" cy="24" r="14" fill="#fbbf24"/><circle cx="24" cy="24" r="11" fill="#fde68a"/><circle cx="19" cy="21" r="2" fill="#451a03"/><circle cx="29" cy="21" r="2" fill="#451a03"/><path d="M21 28q3 2.5 6 0" stroke="#451a03" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M24 24l-1.5 2.5h3z" fill="#b45309"/><path d="M12 12l4 3M36 12l-4 3" stroke="#92400e" stroke-width="3.4" stroke-linecap="round"/></svg>`;
  const TIGER=`<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" fill="#f97316"/><path d="M10 16l5 4M38 16l-5 4M24 7v7M14 10l3 5M34 10l-3 5" stroke="#431407" stroke-width="2.6" stroke-linecap="round"/><circle cx="18" cy="22" r="2.2" fill="#fff"/><circle cx="18" cy="22" r="1.1" fill="#111"/><circle cx="30" cy="22" r="2.2" fill="#fff"/><circle cx="30" cy="22" r="1.1" fill="#111"/><path d="M20 30q4 3 8 0" stroke="#431407" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M24 25l-1.6 2.6h3.2z" fill="#431407"/></svg>`;
  const RNK=r=>r===1?'A':r===11?'J':r===12?'Q':r===13?'K':''+r;
  let side=null,busy2=false;
  st.innerHTML=`<div class="ltwrap"><div class="ltcard" id="ltl"><div class="ltface ltb">${GI.pk}</div></div><div class="ltvs">VS</div><div class="ltcard" id="ltt"><div class="ltface ltb">${GI.pk}</div></div></div><div class="rt2" id="ltmsg">اختر جانبًا: الأسد أو النمر، الأعلى رتبة يفوز x1.95 والتعادل يعيد نصف الرهان</div><div class="cwfoods" id="lts"><button data-s="lion"><span>${LION}</span><b>الأسد</b></button><button data-s="tiger"><span>${TIGER}</span><b>النمر</b></button></div>`;
  const msg=m=>{const e=$$('#ltmsg');if(e)e.innerHTML=m||''};
  $$('#lts').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{if(busy2)return;side=b.dataset.s;$$('#lts').querySelectorAll('[data-s]').forEach(x=>x.classList.toggle('on',x===b));msg(side==='lion'?'راهنت على الأسد، بالتوفيق!':'راهنت على النمر، بالتوفيق!')});
  act.textContent='العب';
  act.onclick=async()=>{if(busy||busy2)return;err('');if(!side){msg('اختر الأسد أو النمر أولًا');return}
   busy2=true;lock(true);act.textContent='توزع الأوراق...';msg('');
   let r;try{r=await api('games/lt/play',{bet,side})}catch(e){err(e.message);busy2=false;lock(false);act.textContent='العب';return}
   const flip=(id,el2)=>{const el=$$(id);el.classList.add('flip');setTimeout(()=>{el.innerHTML=`<div class="ltface">${el2}</div>`;el.classList.remove('flip')},260)};
   setTimeout(()=>flip('#ltl',`<i class="ltrk">${RNK(r.lion)}</i>${LION}`),200);
   setTimeout(()=>flip('#ltt',`<i class="ltrk">${RNK(r.tiger)}</i>${TIGER}`),900);
   setTimeout(()=>{busy2=false;lock(false);act.textContent='العب';setCoins(r.coins);
    const wl=$$('#ltl'),wt=$$('#ltt');
    if(r.res==='tie'){wl.classList.add('win');wt.classList.add('win');msg('<b style="color:#93c5fd">تعادل! رجع لك نصف الرهان ('+nf(r.win)+')</b>');tone&&tone([392,440],.1)}
    else{const lionWon=r.lion>r.tiger;(lionWon?wl:wt).classList.add('win');
     if(r.res==='win'){msg('<b style="color:#4ade80">'+(lionWon?'الأسد':'النمر')+' انتصر! ربحت '+nf(r.win)+' عملة x1.95</b>');if(window.confetti)confetti(36);tone&&tone([523,659,784],.12)}
     else{msg((lionWon?'الأسد':'النمر')+' انتصر، حظ أوفر');tone&&tone([330,262],.12)}}
    setTimeout(()=>{wl.classList.remove('win');wt.classList.remove('win')},2200)},1800)}
 }
 if(k==='boxes'){const bx=(i,v,pk)=>`<button class="bxc ${v!==undefined?(pk?'pk':'rv'):''}" data-p="${i}">${v!==undefined?`<b>${v?'x'+v:'فارغ'}</b>`:''}<svg viewBox="0 0 64 64"><rect x="10" y="28" width="44" height="26" rx="4" fill="#f59e0b"/><rect x="8" y="20" width="48" height="12" rx="3" fill="#fbbf24"/><rect x="29" y="20" width="6" height="34" fill="#ef4444"/><path d="M32 20c-8-10-14-2-8 0zM32 20c8-10 14-2 8 0z" fill="#ef4444"/></svg></button>`;
  let over=false;const draw=(r)=>{st.innerHTML=`<div class="bxr">${[0,1,2].map(i=>bx(i,r?r.boxes[i]:undefined,r&&r.pick===i)).join('')}</div><div class="rt2">${r?(r.win?'ربحت '+nf(r.win)+' عملة':'حظ أوفر المرة القادمة'):'اختر صندوقًا'}</div>`;st.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>play(+b.dataset.p))};
  const play=async p=>{if(busy||over&&false)return;busy=true;err('');try{const r=await api('games/boxes/play',{bet,pick:p});r.pick=p;setCoins(r.coins);draw(r)}catch(e){err(e.message)}busy=false};draw();act.textContent='صندوق جديد';act.onclick=()=>draw()}
 }
(function(){const og=window.gamesSheet;if(!og)return;window.gamesSheet=function(getSt,sock){const g=(getSt()||{}).game;if(g&&!g.winner)return og(getSt,sock);
 const sh=document.createElement('div');sh.className='sheet';sh.innerHTML=`<div class="sbox"><div class="top"><b>مركز الألعاب</b><button class="btn s g" id="x">إغلاق</button></div>${window.__jk>0?`<div style="text-align:center;color:#fde047;font-size:13px;margin-bottom:8px">⭐ جائزة LUCKY STAR الكبرى: <b>${nf(window.__jk)}</b></div>`:""}<div class="fggrid">${GON.map(g=>`<button class="fgc" data-g="${g[0]}">${g[2]?`<i class="fgt ${g[2]}">${g[2]==='hot'?'Hot':'جديد'}</i>`:''}${GI[g[0]]}<b>${g[1]}</b></button>`).join('')}</div></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 sh.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{sh.remove();playGame(b.dataset.g)})}})();
// ---- home search ----
IC.search='<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>';
function searchSheet(){const sh=document.createElement('div');sh.className='sheet';sh.innerHTML=`<div class="sbox"><div class="top"><b>بحث</b><button class="btn s g" id="x">إغلاق</button></div><div class="brow"><input id="si" placeholder="ابحث باسم الغرفة أو الشخص أو الـID" maxlength="30"><button class="cb" id="sb" aria-label="بحث">${ic('search')}</button></div><div id="sr" style="max-height:55vh;overflow-y:auto;margin-top:10px"></div></div>`;document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#x').onclick=()=>sh.remove();
 const go=async()=>{const v=sh.querySelector('#si').value.trim();if(!v)return;const r=await api('search?q='+encodeURIComponent(v));const o=sh.querySelector('#sr');
  o.innerHTML=(r.rooms.length?`<div class="sec"><h3>غرف</h3></div>${r.rooms.map(x=>`<div class="nrow" data-r="${x.id}"><span class="ni sm g2">${ic('mic')}</span><div style="flex:1;min-width:0"><b class="ell">${esc(x.title)}</b><div class="muted">${esc(x.oname)}</div></div><button class="btn s">دخول</button></div>`).join('')}`:'')+(r.users.length?`<div class="sec"><h3>أشخاص</h3></div>${r.users.map(x=>`<div class="nrow" data-u="${x.pid}">${av(x.uid,42)}<div style="flex:1"><b>${esc(x.name)}</b><div class="mb">${vipB(x.vip)}${lvB(x.lvl)}</div><div class="muted">ID: ${x.sp||x.pid}</div></div><button class="btn s g">رسالة</button></div>`).join('')}`:'')||'<div class="muted" style="text-align:center;padding:20px">لا توجد نتائج</div>';
  o.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{sh.remove();enter(+b.dataset.r)});o.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{sh.remove();dmThread(+b.dataset.u)})};
 sh.querySelector('#sb').onclick=go;sh.querySelector('#si').onkeydown=e=>{if(e.key==='Enter')go()};setTimeout(()=>sh.querySelector('#si').focus(),50)}
(function(){const oh=window.home3;window.home3=async function(){const r=await oh.apply(this,arguments);try{const hb=document.querySelector('.hbar');if(hb&&document.querySelector('#fab')&&!hb.querySelector('.srchb')){const b=document.createElement('button');b.className='bellb srchb';b.setAttribute('aria-label','بحث');b.style.marginInlineStart='0';b.innerHTML=ic('search');b.onclick=searchSheet;hb.insertBefore(b,hb.querySelector('.bellb')||hb.querySelector('.cchip'))}}catch{}return r}})();
