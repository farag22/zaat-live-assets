// Private client-side candidate. Server grants and room audio policy require separate review.
const MUS={q:[],i:-1,playing:false,vol:.8,el:null,actx:null,src:null,gain:null,gate:null,dest:null,pub:null,pending:Promise.resolve(),rev:0,seq:0,active:null,watch:null,queueOwner:null,observedSocket:null,removeObservers:null};
function musEl(){if(MUS.el)return MUS.el;const el=new Audio();el.crossOrigin='anonymous';MUS.el=el;
 el.onended=()=>musNext(true);el.ontimeupdate=()=>musTick();return el}
function musGraph(){if(MUS.actx)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 MUS.actx=new AC();MUS.src=MUS.actx.createMediaElementSource(musEl());MUS.gain=MUS.actx.createGain();MUS.gain.gain.value=MUS.vol;
 MUS.dest=MUS.actx.createMediaStreamDestination();MUS.src.connect(MUS.gain);MUS.gain.connect(MUS.actx.destination);MUS.gate=MUS.actx.createGain();MUS.gate.gain.value=0;MUS.gain.connect(MUS.gate);MUS.gate.connect(MUS.dest)}
function musCanControl(st=window.__st){return !!(rid&&me&&st&&(st.owner===me.id||(st.mods||[]).includes(me.id)))}
function musCanBroadcast(){const st=window.__st;return !!(musCanControl(st)&&lk&&lk.state==='connected'&&
 (st.seats||[]).some(s=>s.uid===me.id)&&!(st.muted||[]).includes(me.id)&&lk.localParticipant.permissions?.canPublish!==false)}
function musQueueMatches(){const q=MUS.queueOwner;return !!(q&&rid===q.room&&me?.id===q.user&&(typeof ws==='undefined'||ws===q.ws));}
function musRoleRevoked(){return musQueueMatches()&&!musCanControl();}
// Observe the same room socket the app uses. The app's state handler is already installed.
function musObserveRoom(){const socket=typeof ws==='undefined'?null:ws;if(!socket||MUS.observedSocket===socket)return;
 MUS.removeObservers?.();MUS.observedSocket=socket;
 const onState=e=>{if(ws!==socket)return musLeaving();let t;try{t=JSON.parse(e.data).t}catch{return}
 if(t==='state')musRoomState();else if(t==='session_replaced'||t==='kicked_room'||t==='room_closed')musLeaving();};
 const onClose=()=>{if(MUS.observedSocket===socket)musLeaving();};
 socket.addEventListener('message',onState);socket.addEventListener('close',onClose);
 MUS.removeObservers=()=>{socket.removeEventListener('message',onState);socket.removeEventListener('close',onClose);MUS.observedSocket=null;MUS.removeObservers=null;};}
function musEnsureQueue(){if(MUS.queueOwner&&!musQueueMatches())musLeaving();}
function musWatchStart(){if(MUS.watch)return;MUS.watch=setInterval(()=>{
 const a=MUS.active;if(!a)return;if(rid!==a.id||lk!==a.room||me?.id!==a.user||!musCanBroadcast())musLeaving(musRoleRevoked());
 },200)}
function musReleaseDest(dest){if(!dest)return;try{MUS.gate?.disconnect(dest)}catch(e){}for(const tr of dest.stream.getTracks())tr.stop()}
function musTrack(){let tr=MUS.dest?.stream.getAudioTracks()[0];if(tr?.readyState==='live')return tr;
 if(!MUS.actx||!MUS.gain)return null;musReleaseDest(MUS.dest);MUS.dest=MUS.actx.createMediaStreamDestination();MUS.gate.connect(MUS.dest);return MUS.dest.stream.getAudioTracks()[0];}
function musSessionValid(a){return a&&MUS.active===a&&rid===a.id&&lk===a.room&&me?.id===a.user&&musCanBroadcast()}
function musPublish(on){const a=MUS.active, rev=++MUS.rev;
 MUS.pending=MUS.pending.then(async()=>{
   if(rev!==MUS.rev)return;
   if(MUS.pub&&(!on||MUS.pub.session!==a||!musSessionValid(a))){
     const prev=MUS.pub;try{await prev.session.room.localParticipant.unpublishTrack(prev.track,false)}finally{if(MUS.pub===prev)MUS.pub=null}
   }
   if(!on||!musSessionValid(a)||rev!==MUS.rev||MUS.pub)return;
   const track=musTrack();if(!track||track.readyState!=='live'||rev!==MUS.rev||!musSessionValid(a))return;
   MUS.gate.gain.value=0;
   const pub=await a.room.localParticipant.publishTrack(track,{name:'music',dtx:false});
   if(rev!==MUS.rev||!musSessionValid(a)){
     try{await a.room.localParticipant.unpublishTrack(pub?.track||track,false)}catch(e){track.stop()}
     return;
   }
   MUS.gate.gain.value=1;
   MUS.pub={session:a,track:pub?.track||track};
 }).catch(()=>{if(rev===MUS.rev){musLeaving();if(on)toast('تعذر بث الموسيقى للروم')}});
 return MUS.pending;
}
function musPause(){++MUS.seq;if(MUS.gate)MUS.gate.gain.value=0;if(MUS.el)MUS.el.pause();MUS.playing=false;musPublish(false);musMini();musSheetUpd()}
async function musStart(i,restart){musEnsureQueue();if(!musCanControl())return;if(!musCanBroadcast())return toast('لازم تكون على مقعد والصوت متصل عشان تبث للروم');
 const it=MUS.q[i];if(!it)return;
 if(MUS.active&&!musSessionValid(MUS.active))return musLeaving();
 const seq=++MUS.seq,a=MUS.active||(MUS.active={id:rid,room:lk,user:me.id});MUS.i=i;musGraph();if(!MUS.actx||!musTrack()){musLeaving();return toast('بث الموسيقى غير مدعوم على الجهاز ده')}
 musWatchStart();const el=musEl();if(restart||el.src!==it.url)el.src=it.url;
 try{const ready=MUS.actx.state==='suspended'?MUS.actx.resume():Promise.resolve();await Promise.all([ready,el.play()]);
   if(MUS.seq!==seq)return;if(!musSessionValid(a))return musLeaving(musRoleRevoked());
   MUS.playing=true;musMini();musSheetUpd();await musPublish(true);
 }catch(e){if(MUS.seq===seq){musLeaving();toast('تعذر تشغيل الملف')}}
}
function musPlay(i){return musStart(i,true)}
function musToggle(){if(MUS.playing)return musPause();return musStart(Math.max(0,MUS.i),false)}
function musNext(auto){if(MUS.i+1<MUS.q.length)musPlay(MUS.i+1);else if(auto)musLeaving()}
function musPrev(){if(MUS.i>0)musPlay(MUS.i-1)}
function musRemove(i){if(!musCanControl())return;const it=MUS.q[i];if(!it)return;URL.revokeObjectURL(it.url);MUS.q.splice(i,1);
 if(i===MUS.i){musPause();MUS.i=MUS.q.length?Math.min(i,MUS.q.length-1):-1}else if(i<MUS.i)MUS.i--;musMini();musSheetUpd()}
function musVol(v){if(!musCanControl())return;MUS.vol=v;if(MUS.gain)MUS.gain.gain.value=v;musSheetUpd()}
function musTick(){const b=document.getElementById('musprog');if(b&&MUS.el&&MUS.el.duration)b.style.width=(MUS.el.currentTime/MUS.el.duration*100)+'%'}
function musAdd(files){musEnsureQueue();if(!musCanControl())return;musObserveRoom();MUS.queueOwner={room:rid,user:me.id,ws:typeof ws==='undefined'?null:ws};let added=0;for(const f of files){if(!/audio|\.mp3$|\.m4a$|\.aac$|\.ogg$|\.wav$/i.test(f.type+f.name))continue;MUS.q.push({name:f.name.replace(/\.[^.]+$/,''),url:URL.createObjectURL(f)});added++}
 if(MUS.i<0&&MUS.q.length)MUS.i=0;musMini();musSheetUpd();if(added)toast('أُضيفت '+added+' ملفات لقائمة التشغيل')}
const MUSIC_SVG='<svg xmlns="http://www.w3.org/2000/svg" class="mus-record" viewBox="0 0 48 48" aria-hidden="true"><defs><radialGradient id="va" cx="34%" cy="24%"><stop stop-color="#524b68"/><stop offset=".74" stop-color="#242336"/><stop offset="1" stop-color="#151323"/></radialGradient><linearGradient id="ra" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#f0dcff"/><stop offset=".45" stop-color="#9e6cda"/><stop offset="1" stop-color="#56397a"/></linearGradient></defs><circle cx="24" cy="24" r="20" fill="url(#va)" stroke="#c4a2ff" stroke-width=".8"/><g fill="none" stroke="#a995c3" stroke-opacity=".42" stroke-width=".56"><circle cx="24" cy="24" r="17.1"/><circle cx="24" cy="24" r="14.4"/><circle cx="24" cy="24" r="12"/><circle cx="24" cy="24" r="9.8"/></g><path d="M8.7 20A16 16 0 0 1 20 8.7M10.8 34a16 16 0 0 0 8.2 5.3M28 39.5A16 16 0 0 0 39.2 29" stroke="#e6cffc" stroke-width="1.05" stroke-linecap="round" opacity=".73" fill="none"/><circle cx="24" cy="24" r="7.5" fill="url(#ra)" stroke="#dfc8ff" stroke-width=".66"/><circle cx="24" cy="24" r="2" fill="#1a1825" stroke="#fae9ff" stroke-width=".72"/></svg>';
function musClose(){musLeaving();toast('تم إغلاق مشغل الموسيقى')}
function musDrag(m){let sx,sy,ox,oy,mv=false;
 m.addEventListener('touchstart',e=>{const q=e.touches[0];sx=q.clientX;sy=q.clientY;const r=m.getBoundingClientRect();ox=r.left;oy=r.top;mv=false},{passive:true});
 m.addEventListener('touchmove',e=>{const q=e.touches[0],dx=q.clientX-sx,dy=q.clientY-sy;if(!mv&&Math.abs(dx)+Math.abs(dy)<8)return;mv=true;e.preventDefault();m.style.left=Math.max(0,Math.min(innerWidth-60,ox+dx))+'px';m.style.top=Math.max(60,Math.min(innerHeight-130,oy+dy))+'px';m.style.bottom='auto'},{passive:false});
 m.addEventListener('click',e=>{if(mv){e.stopImmediatePropagation();e.preventDefault();mv=false}},true)}
function musMini(){let m=document.getElementById('musmini');const show=MUS.q.length>0&&musCanControl();
 if(!show){if(m)m.remove();return}
 if(!m){m=document.createElement('div');m.id='musmini';document.body.appendChild(m);musDrag(m)}
 m.className=MUS.playing?'on':'';
 m.innerHTML=`<button class="mmo" aria-label="مشغل الموسيقى"><span class="mring" aria-hidden="true"></span><span class="mring" aria-hidden="true"></span><span class="mring" aria-hidden="true"></span>${MUSIC_SVG}</button><button class="mmx" aria-label="إغلاق الموسيقى"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
 m.querySelector('.mmo').onclick=()=>musicSheet();m.querySelector('.mmx').onclick=e=>{e.stopPropagation();musClose()}}
function musSheetUpd(){const sh=document.getElementById('mussheet');if(sh)musicSheet(true)}
function musicSheet(rerender){musEnsureQueue();const own=musCanControl();if(own)musObserveRoom();
 let sh=document.getElementById('mussheet');
 if(sh)sh.remove();else if(rerender)return;
 sh=document.createElement('div');sh.className='sheet';sh.id='mussheet';
 const seated=musCanBroadcast();
 sh.innerHTML=`<div class="sbox"><div class="gtop"><b style="font-size:17px">مشغل الموسيقى</b><span class="muted">${own?MUS.q.length:0} ملف</span></div>
 ${own&&MUS.q[MUS.i]?`<div class="musnow"><span class="eq ${MUS.playing?'on':''}"><i></i><i></i><i></i></span><div><small>${MUS.playing?'يعمل الآن':'متوقف مؤقتًا'}</small><b>${esc(MUS.q[MUS.i].name)}</b></div></div>`:''}
 <div class="muted" style="font-size:12px;margin-bottom:8px">${own?(seated?'ابدأ عشان يسمعك الروم':'اقعد على المايك واتصل بالصوت عشان تبث الموسيقى'):'تسمع موسيقى الروم لما المالك أو المشرف يشغلها'}</div>
 ${own?`<input type="file" id="musfile" accept="audio/*" multiple style="display:none"><button class="btn s" id="musadd" style="width:100%;margin-bottom:10px">+ أضف ملفات من جهازك</button>`:''}
 <div class="musq">${own?(MUS.q.length?MUS.q.map((t,i)=>`<div class="musrow ${i===MUS.i?'cur':''}" data-i="${i}"><span class="eq ${i===MUS.i&&MUS.playing?'on':''}"><i></i><i></i><i></i></span><b>${esc(t.name)}</b>${own?`<button class="musx" data-x="${i}">✕</button>`:''}</div>`).join(''):'<p class="muted">القائمة فارغة — أضف ملفات MP3 من جهازك</p>'):''}</div>
 ${own&&MUS.q.length?`<div class="musctl"><button id="mprv">⏮</button><button id="mpl" class="big">${MUS.playing?'⏸':'▶'}</button><button id="mnxt">⏭</button></div>
 <div class="musbar"><div id="musprog"></div></div>
 <div class="musvol"><span>🔈</span><input type="range" id="mvol" min="0" max="100" value="${Math.round(MUS.vol*100)}"></div>`:''}
 ${own&&MUS.q.length?`<button class="btn g" id="mclose" style="margin-top:10px;color:#fca5a5">إيقاف وإغلاق الموسيقى</button>`:''}<button class="btn g" id="x" style="margin-top:10px">إخفاء</button></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};
 sh.querySelector('#x').onclick=()=>sh.remove();const mc=sh.querySelector('#mclose');if(mc)mc.onclick=()=>musClose();
 const f=sh.querySelector('#musfile');if(f){sh.querySelector('#musadd').onclick=()=>f.click();f.onchange=()=>{musAdd([...f.files]);musicSheet(true)}}
 sh.querySelectorAll('.musrow').forEach(r=>r.onclick=e=>{if(e.target.classList.contains('musx'))return;musPlay(+r.dataset.i)});
 sh.querySelectorAll('.musx').forEach(b=>b.onclick=()=>{musRemove(+b.dataset.x);musicSheet(true)});
 const pl=sh.querySelector('#mpl');if(pl){pl.onclick=()=>musToggle();sh.querySelector('#mprv').onclick=()=>musPrev();sh.querySelector('#mnxt').onclick=()=>musNext();
  sh.querySelector('#mvol').oninput=e=>musVol(e.target.value/100)}}
// Terminal paths pause/release the local source synchronously, including while publish is pending.
function musLeaving(keepQueue=false){if(!keepQueue)MUS.removeObservers?.();++MUS.seq;if(MUS.gate)MUS.gate.gain.value=0;MUS.active=null;if(MUS.watch){clearInterval(MUS.watch);MUS.watch=null}
 if(MUS.el){MUS.el.pause();MUS.el.removeAttribute('src');MUS.el.load()}
 MUS.playing=false;if(!keepQueue||!musQueueMatches()){MUS.q.forEach(t=>URL.revokeObjectURL(t.url));MUS.q=[];MUS.i=-1;MUS.queueOwner=null;}
 const dst=MUS.dest;MUS.dest=null;musReleaseDest(dst);musPublish(false);
 document.getElementById('musmini')?.remove();document.getElementById('mussheet')?.remove()}
function musRoomState(){musEnsureQueue();if(!musCanControl()){
 if(MUS.active||document.getElementById('musmini')||document.querySelector('#mussheet #musadd'))musLeaving(musRoleRevoked());
 }else if(MUS.active&&!musSessionValid(MUS.active))musLeaving();}
setInterval(musRoomState,1000);

// VIP tiered entrance — full-width art banner + synth fanfare (overrides store.js playEnter2)
const ENTART=lv=>lv>=5?('https://farag22.github.io/zaat-live-assets/art/gifts/anim/v_dragon.webp'):lv>=3?('https://farag22.github.io/zaat-live-assets/art/gifts/anim/v_lion.webp'):('https://farag22.github.io/zaat-live-assets/art/gifts/anim/crown.webp');
function playEnter2(m){const lv=m.vip||0;window.__fxUntil=Date.now()+(m.veh?4700:(lv>=1?3500:3000));if(m.veh)vehSound(m.veh);else if(m.en||lv>=2)enterSound(lv); /* default join chime silenced (Atef, 2026-12-10): premium entrances only */const fx=$('#fx');const _tmp=n=>{if(!n)return;setTimeout(()=>{n.style.transition='opacity .35s,transform .35s';n.style.opacity='0';n.style.transform='translateY(-8px)';setTimeout(()=>{n.remove();const ch=$('#chat');if(ch)ch.scrollTop=ch.scrollHeight},400)},lv>=1?3500:3000)};
 if(m.veh&&VEH[m.veh]&&fx){const big=!!m.veh;const v=document.createElement('div');v.className='veh'+(big?' big':'');v.innerHTML=`<div class="vt"></div>${VEH[m.veh](1)}`;fx.appendChild(v);setTimeout(()=>v.remove(),big?4700:3600)}
 if(!window.chatNote)return;
 if(lv>=1){_tmp(chatNote(`<div class="vxent vt${lv>=5?'3':lv>=3?'2':'1'}"><div class="veflash"></div><div class="veart"><img src="${ENTART(lv)}" alt="" onerror="this.parentNode.style.display='none'"></div><div class="vetxt"><small>${lv>=5?((typeof CFG!=='undefined'&&CFG&&CFG.ents&&CFG.ents.t3)||'دخول إمبراطوري'):lv>=3?((typeof CFG!=='undefined'&&CFG&&CFG.ents&&CFG.ents.t2)||'دخول ملكي'):((typeof CFG!=='undefined'&&CFG&&CFG.ents&&CFG.ents.t1)||'دخول مميز')}</small><b>${esc(m.name)}</b><span>VIP${lv} · دخل الغرفة</span></div><div class="vepart">${'<i></i>'.repeat(8)}</div>`));return}
 _tmp(chatNote(`<div class="ent2 ${m.en||'en_default'}"><b>${esc(m.name)}</b><span>دخل الغرفة</span><i class="p1"></i><i class="p2"></i><i class="p3"></i></div>`))}
