// مشغل موسيقى من الجهاز — يبث عبر قناة الصوت في الغرفة (LiveKit) + مشغل مصغر عائم
const MUS={q:[],i:-1,playing:false,vol:.8,el:null,actx:null,src:null,gain:null,dest:null,pub:null};
function musEl(){if(MUS.el)return MUS.el;const el=new Audio();el.crossOrigin='anonymous';MUS.el=el;
 el.onended=()=>musNext(true);el.ontimeupdate=()=>musTick();return el}
function musGraph(){if(MUS.actx)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
 MUS.actx=new AC();MUS.src=MUS.actx.createMediaElementSource(musEl());MUS.gain=MUS.actx.createGain();MUS.gain.gain.value=MUS.vol;
 MUS.dest=MUS.actx.createMediaStreamDestination();MUS.src.connect(MUS.gain);MUS.gain.connect(MUS.actx.destination);MUS.gain.connect(MUS.dest)}
async function musPublish(on){if(!window.lk||!lk.localParticipant)return;
 try{if(on&&!MUS.pub){const tr=MUS.dest.stream.getAudioTracks()[0];if(tr)MUS.pub=await lk.localParticipant.publishTrack(tr,{name:'music'})}
 else if(!on&&MUS.pub){await lk.localParticipant.unpublishTrack(MUS.pub);MUS.pub=null}}catch(e){console.warn('musPub',e)}}
function musCanBroadcast(){const st=window.__st;return !!(window.lk&&st&&st.seats&&st.seats.some(s=>s.uid===me.id))}
function musPlay(i){const q=MUS.q;if(i<0||i>=q.length)return;MUS.i=i;musGraph();if(MUS.actx&&MUS.actx.state==='suspended')MUS.actx.resume();
 const el=musEl();el.src=q[i].url;el.play().then(()=>{MUS.playing=true;musMini();musSheetUpd();if(musCanBroadcast())musPublish(true)}).catch(e=>toast('تعذر تشغيل الملف'));
 musMini()}
function musToggle(){const el=musEl();if(MUS.i<0)return musPlay(0);
 if(MUS.playing){el.pause();MUS.playing=false}else{el.play().catch(()=>{});MUS.playing=true}
 musMini();musSheetUpd()}
function musNext(auto){if(MUS.i+1<MUS.q.length)musPlay(MUS.i+1);else if(auto){MUS.playing=false;musMini();musSheetUpd()}}
function musPrev(){if(MUS.i>0)musPlay(MUS.i-1)}
function musRemove(i){const it=MUS.q[i];if(!it)return;URL.revokeObjectURL(it.url);MUS.q.splice(i,1);
 if(i===MUS.i){musEl().pause();MUS.playing=false;if(MUS.q.length)musPlay(Math.min(i,MUS.q.length-1));else{MUS.i=-1;musPublish(false)}}
 else if(i<MUS.i)MUS.i--;musMini();musSheetUpd()}
function musVol(v){MUS.vol=v;if(MUS.gain)MUS.gain.gain.value=v;musSheetUpd()}
function musTick(){const b=document.getElementById('musprog');if(b&&MUS.el&&MUS.el.duration)b.style.width=(MUS.el.currentTime/MUS.el.duration*100)+'%'}
function musAdd(files){for(const f of files){if(!/audio|\.mp3$|\.m4a$|\.aac$|\.ogg$|\.wav$/i.test(f.type+f.name))continue;MUS.q.push({name:f.name.replace(/\.[^.]+$/,''),url:URL.createObjectURL(f)})}
 if(MUS.i<0&&MUS.q.length)MUS.i=0;musMini();musSheetUpd();toast('أُضيفت '+files.length+' ملفات لقائمة التشغيل')}
const MUSIC_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3" fill="#fff"/><circle cx="17" cy="16" r="3" fill="#fff"/></svg>';
function musClose(){try{musEl().pause()}catch(e){}MUS.playing=false;MUS.q.forEach(t=>{try{URL.revokeObjectURL(t.url)}catch(e){}});MUS.q=[];MUS.i=-1;musPublish(false);const m=document.getElementById('musmini');if(m)m.remove();const sh=document.getElementById('mussheet');if(sh)sh.remove();toast('تم إغلاق مشغل الموسيقى')}
function musDrag(m){let sx,sy,ox,oy,mv=false;
 m.addEventListener('touchstart',e=>{const q=e.touches[0];sx=q.clientX;sy=q.clientY;const r=m.getBoundingClientRect();ox=r.left;oy=r.top;mv=false},{passive:true});
 m.addEventListener('touchmove',e=>{const q=e.touches[0],dx=q.clientX-sx,dy=q.clientY-sy;if(!mv&&Math.abs(dx)+Math.abs(dy)<8)return;mv=true;e.preventDefault();m.style.left=Math.max(0,Math.min(innerWidth-60,ox+dx))+'px';m.style.top=Math.max(60,Math.min(innerHeight-130,oy+dy))+'px';m.style.bottom='auto'},{passive:false});
 m.addEventListener('click',e=>{if(mv){e.stopImmediatePropagation();e.preventDefault();mv=false}},true)}
function musMini(){let m=document.getElementById('musmini');const show=MUS.q.length>0&&rid;
 if(!show){if(m)m.remove();return}
 if(!m){m=document.createElement('div');m.id='musmini';document.body.appendChild(m);musDrag(m)}
 m.className=MUS.playing?'on':'';
 m.innerHTML=`<button class="mmo" aria-label="مشغل الموسيقى"><span class="mring"></span>${MUSIC_SVG}</button><button class="mmx" aria-label="إغلاق الموسيقى"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
 m.querySelector('.mmo').onclick=()=>musicSheet();m.querySelector('.mmx').onclick=e=>{e.stopPropagation();musClose()}}
function musSheetUpd(){const sh=document.getElementById('mussheet');if(sh)musicSheet(true)}
function musicSheet(rerender){const st=window.__st;const own=st&&(st.owner===me.id||me.role==='admin');
 let sh=document.getElementById('mussheet');
 if(sh)sh.remove();else if(rerender)return;
 sh=document.createElement('div');sh.className='sheet';sh.id='mussheet';
 const seated=musCanBroadcast();
 sh.innerHTML=`<div class="sbox"><div class="gtop"><b style="font-size:17px">مشغل الموسيقى</b><span class="muted">${MUS.q.length} ملف</span></div>
 ${MUS.q[MUS.i]?`<div class="musnow"><span class="eq ${MUS.playing?'on':''}"><i></i><i></i><i></i></span><div><small>${MUS.playing?'يعمل الآن':'متوقف مؤقتًا'}</small><b>${esc(MUS.q[MUS.i].name)}</b></div></div>`:''}
 ${own?`<div class="muted" style="font-size:12px;margin-bottom:8px">${seated?'الموسيقى تُبث لكل الغرفة عبر قناة الصوت طالما أنت على مقعد':'اصعد على مقعد لبث الموسيقى للغرفة — التشغيل محلي الآن'}</div>`:`<div class="muted" style="font-size:12px;margin-bottom:8px">المالك هو من يشغّل الموسيقى للغرفة</div>`}
 ${own?`<input type="file" id="musfile" accept="audio/*" multiple style="display:none"><button class="btn s" id="musadd" style="width:100%;margin-bottom:10px">+ أضف ملفات من جهازك</button>`:''}
 <div class="musq">${MUS.q.length?MUS.q.map((t,i)=>`<div class="musrow ${i===MUS.i?'cur':''}" data-i="${i}"><span class="eq ${i===MUS.i&&MUS.playing?'on':''}"><i></i><i></i><i></i></span><b>${esc(t.name)}</b>${own?`<button class="musx" data-x="${i}">✕</button>`:''}</div>`).join(''):'<p class="muted">القائمة فارغة — أضف ملفات MP3 من جهازك</p>'}</div>
 ${MUS.q.length?`<div class="musctl"><button id="mprv">⏮</button><button id="mpl" class="big">${MUS.playing?'⏸':'▶'}</button><button id="mnxt">⏭</button></div>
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
// cleanup on room leave
const _musLeave=()=>{if(MUS.q.length){musEl().pause();MUS.playing=false;MUS.q.forEach(t=>URL.revokeObjectURL(t.url));MUS.q=[];MUS.i=-1;musPublish(false);const m=document.getElementById('musmini');if(m)m.remove()}};
setInterval(()=>{if(!rid&&(MUS.q.length||document.getElementById('musmini')))_musLeave()},3000);

// VIP tiered entrance — full-width art banner + synth fanfare (overrides store.js playEnter2)
const ENTART=lv=>lv>=5?('https://farag22.github.io/zaat-live-assets/art/gifts/anim/v_dragon.webp'):lv>=3?('https://farag22.github.io/zaat-live-assets/art/gifts/anim/v_lion.webp'):('https://farag22.github.io/zaat-live-assets/art/gifts/anim/crown.webp');
function playEnter2(m){const lv=m.vip||0;window.__fxUntil=Date.now()+(m.veh?4700:(lv>=1?3500:3000));if(m.veh)vehSound(m.veh);else if(m.en||lv>=2)enterSound(lv); /* default join chime silenced (Atef, 2026-12-10): premium entrances only */const fx=$('#fx');const _tmp=n=>{if(!n)return;setTimeout(()=>{n.style.transition='opacity .35s,transform .35s';n.style.opacity='0';n.style.transform='translateY(-8px)';setTimeout(()=>{n.remove();const ch=$('#chat');if(ch)ch.scrollTop=ch.scrollHeight},400)},lv>=1?3500:3000)};
 if(m.veh&&VEH[m.veh]&&fx){const big=!!m.veh;const v=document.createElement('div');v.className='veh'+(big?' big':'');v.innerHTML=`<div class="vt"></div>${VEH[m.veh](1)}`;fx.appendChild(v);setTimeout(()=>v.remove(),big?4700:3600)}
 if(!window.chatNote)return;
 if(lv>=1){_tmp(chatNote(`<div class="vxent vt${lv>=5?'3':lv>=3?'2':'1'}"><div class="veflash"></div><div class="veart"><img src="${ENTART(lv)}" alt="" onerror="this.parentNode.style.display='none'"></div><div class="vetxt"><small>${lv>=5?((typeof CFG!=='undefined'&&CFG&&CFG.ents&&CFG.ents.t3)||'دخول إمبراطوري'):lv>=3?((typeof CFG!=='undefined'&&CFG&&CFG.ents&&CFG.ents.t2)||'دخول ملكي'):((typeof CFG!=='undefined'&&CFG&&CFG.ents&&CFG.ents.t1)||'دخول مميز')}</small><b>${esc(m.name)}</b><span>VIP${lv} · دخل الغرفة</span></div><div class="vepart">${'<i></i>'.repeat(8)}</div>`));return}
 _tmp(chatNote(`<div class="ent2 ${m.en||'en_default'}"><b>${esc(m.name)}</b><span>دخل الغرفة</span><i class="p1"></i><i class="p2"></i><i class="p3"></i></div>`))}
