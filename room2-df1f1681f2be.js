// ---- room extras: exit/minimize, hourly rank, sender spotlight ----
let MIN=null;const realLeave=leaveRoom;
const minBgProps=['--zlbg','--zlbg-base','--zlbg-scrim'];
function clearMinBg(){const b=document.body;b.dataset.theme='';b.style.removeProperty('background');for(const k of minBgProps)b.style.removeProperty(k);window.__zlbg=null}
let guardedMinBg;
function bindMinBg(){
 const render=window.zlBg;if(typeof render!=='function'||render===guardedMinBg)return;
 window.zlBg=guardedMinBg=function(m){
  if(!MIN)return render.apply(this,arguments);
  MIN.bgState=m;MIN.hasBgState=true;MIN.theme=document.body.dataset.theme||'night';clearMinBg();
 };
}
leaveRoom=function(){clearMinBg();if(MIN)return;realLeave()};
function dropMin(){if(!MIN)return;const m=MIN;MIN=null;window.__zlMin=0;clearMinBg();m.hold.remove();const b=document.querySelector('.minb');if(b)b.remove();realLeave()}
function minimizeRoom(noNav){if(MIN)return;const title=(document.querySelector('.rt b')||{}).textContent||'';const hold=document.createElement('div');hold.id='minroom';hold.hidden=true;while(app.firstChild)hold.appendChild(app.firstChild);document.body.appendChild(hold);const bStyle=document.body.style;MIN={hold,id:rid,title,theme:document.body.dataset.theme||'',bg:minBgProps.map(k=>bStyle.getPropertyValue(k)),inlineBg:bStyle.getPropertyValue('background'),inlinePriority:bStyle.getPropertyPriority('background'),bgCache:window.__zlbg};window.__zlMin=1;bindMinBg();clearMinBg();
 const b=document.createElement('div');b.className='minb';b.innerHTML=`<button class="mbc" aria-label="العودة للغرفة"><i class="mr"></i>${ic('mic')}<span class="eq"><u></u><u></u><u></u></span></button><div class="mt">${esc(title)}</div><button class="mx" aria-label="إغلاق الغرفة">${ic('x')}</button>`;document.body.appendChild(b);
 let bx=0,by=0,sx=0,sy=0,ox=0,oy=0,dr=false,moved=false;
 const place=()=>{b.style.transform='translate3d('+bx+'px,'+by+'px,0)'};
 const W=()=>Math.max(4,innerWidth-b.offsetWidth-6),H=()=>Math.max(64,innerHeight-b.offsetHeight-90);
 bx=W();by=Math.round(innerHeight*0.42);place();
 b.addEventListener('pointerdown',e=>{if(e.target.closest('.mx'))return;dr=true;moved=false;sx=e.clientX;sy=e.clientY;ox=bx;oy=by;try{(e.target.closest('.mbc')||b).setPointerCapture(e.pointerId)}catch(_){}});
 b.addEventListener('pointermove',e=>{if(!dr)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>6)moved=true;bx=Math.max(4,Math.min(W(),ox+dx));by=Math.max(64,Math.min(H(),oy+dy));place()});
 b.addEventListener('pointerup',()=>{if(!dr)return;dr=false;if(moved){bx=bx<innerWidth/2-b.offsetWidth/2?6:W();place()}});
 b.querySelector('.mbc').onclick=()=>{if(moved)return;restoreRoom()};b.querySelector('.mx').onclick=()=>dropMin();if(!noNav)home()}
function restoreRoom(){if(!MIN)return;const m=MIN;MIN=null;const b=document.querySelector('.minb');if(b)b.remove();setNav(null);app.innerHTML='';while(m.hold.firstChild)app.appendChild(m.hold.firstChild);m.hold.remove();app.classList.add('inroom');window.__zlMin=0;scr='room';try{document.body.dataset.theme=m.theme;if(m.hasBgState&&typeof window.zlBg==='function'){window.zlBg(m.bgState)}else{const s=document.body.style;minBgProps.forEach((k,i)=>{if(m.bg[i])s.setProperty(k,m.bg[i])});if(m.inlineBg)s.setProperty('background',m.inlineBg,m.inlinePriority);window.__zlbg=m.bgCache}}catch(_){clearMinBg()}pushed()}
function exitSheet(){try{window.__hPrefetch&&window.__hPrefetch()}catch(e){}const sh=document.createElement('div');sh.className='sheet';sh.innerHTML=`<div class="sbox exs"><div class="top"><b>مغادرة الغرفة</b></div><button class="exb" id="xo"><span class="ei">${ic('out')}</span><div><b>خروج</b><small>اترك الغرفة وأوقف الصوت</small></div></button><button class="exb" id="xm"><span class="ei m">${ic('min')}</span><div><b>تقليل</b><small>ابقَ في الغرفة كفقاعة وتصفّح التطبيق</small></div></button><button class="btn g" id="xc">إلغاء</button></div>`;
 document.body.appendChild(sh);const cl=()=>sh.remove();sh.onclick=e=>{if(e.target===sh)cl()};sh.querySelector('#xc').onclick=cl;sh.querySelector('#xo').onclick=()=>{cl();home()};sh.querySelector('#xm').onclick=()=>{cl();(window.zlMini||minimizeRoom)()}}
IC.min='<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 14h8M12 10v4"/>';IC.x='<path d="M6 6l12 12M18 6L6 18"/>';
(function(){const oe=window.enter;window.enter=async function(id){if(MIN){if(MIN.id===id){restoreRoom();return}dropMin()}await oe(id);const h=document.querySelector('.rhead .rh1'),sh=h&&h.querySelector('#shr');if(sh&&!document.getElementById('cupb')){sh.insertAdjacentHTML('beforebegin','<button class="cupbtn" id="cupb" aria-label="ترتيب الداعمين">'+CUPSVG+'</button>');document.getElementById('cupb').onclick=()=>rankSheet()}}})();
(function(){const og=playGift;playGift=function(m){og(m);
 if(m.toId){window.__sg=window.__sg||{};window.__sg[m.toId]={t:Date.now(),gift:m.gift};attachSeatGifts()}}})();
window.attachSeatGifts=function(){const map=window.__sg||{};document.querySelectorAll('#seats .seatgift').forEach(e=>e.remove());const now=Date.now();Object.keys(map).forEach(uid=>{const it=map[uid];if(now-it.t>2400){delete map[uid];return}const se=document.querySelector(`#seats .seat[data-uid="${uid}"]`);if(!se){delete map[uid];return}const f=document.createElement('div');f.className='seatgift';f.innerHTML=giftArt(it.gift)||gsvg('box');se.appendChild(f)})};
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.rhead #bk');if(b){e.preventDefault();e.stopImmediatePropagation();(window.zlRoomBack?zlRoomBack():exitSheet())}},true);

// ---- v503: room gift ranking (cup button + sheet, real data from /api/rooms/:id/ranking) ----
const CUPSVG='<img src="https://farag22.github.io/zaat-live-assets/art/cup32.png" srcset="https://farag22.github.io/zaat-live-assets/art/cup32.png 1x,https://farag22.github.io/zaat-live-assets/art/cup64.png 2x,https://farag22.github.io/zaat-live-assets/art/cup96.png 3x" width="32" height="37" alt="" draggable="false">';
async function rankSheet(){const rid2=window.__roomId;if(!rid2)return;const old=document.getElementById('rks');if(old)old.remove();
 const sh=document.createElement('div');sh.className='sheet';sh.id='rks';const TABS=[['day','اليوم'],['week','الأسبوع'],['month','الشهر']];
 sh.innerHTML=`<div class="sbox rks"><div class="gtop"><b style="font-size:17px;color:#fbbf24">ترتيب الداعمين</b><button class="rkx" id="rkx" aria-label="إغلاق">×</button></div><div class="mtabs">${TABS.map((t,i)=>`<button data-p="${t[0]}"${i?'':' class="on"'}>${t[1]}</button>`).join('')}</div><div id="rklist" class="rklist"></div></div>`;
 document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};sh.querySelector('#rkx').onclick=()=>sh.remove();
 let seq=0;const load=async p=>{const my=++seq;sh.querySelectorAll('[data-p]').forEach(b=>b.classList.toggle('on',b.dataset.p===p));const L=sh.querySelector('#rklist');L.innerHTML='<div class="muted" style="text-align:center;padding:18px">جار التحميل...</div>';
  let d;try{d=await api('rooms/'+rid2+'/ranking?p='+p)}catch(e){if(my===seq)L.innerHTML='<div class="muted" style="text-align:center;padding:18px">تعذر التحميل، حاول مرة أخرى</div>';return}
  if(my!==seq||!document.body.contains(sh))return;const rows=d.rows||[];
  if(!rows.length){L.innerHTML='<div class="muted" style="text-align:center;padding:22px">لا توجد هدايا في هذه الفترة بعد، كن أول الداعمين</div>';return}
  const FR=[{n:'1st',W:170.3,H:164.3,cx:85.5,cy:83.8,or:47.9,pr:59.4,dy:-2,ph:0,w:[170,341,511]},{n:'2nd',W:129,H:124.5,cx:64.8,cy:63.5,or:36.2,pr:45,dy:-1.5,ph:2.1,w:[129,258,387]},{n:'3rd',W:129,H:124.5,cx:64.8,cy:63.5,or:36.2,pr:45,dy:-1.5,ph:4.2,w:[129,258,387]}];
  const KW=(sh.querySelector('.rks').clientWidth||320)-28;const K=Math.min(1,(KW-14)/(170.3+129*2));window.__rkK=K;
  const pod=o=>{const r=rows[o];if(!r)return'<div class="rkpod e"></div>';const f=FR[o],q=v=>(v*K).toFixed(2),pd=Math.round(f.pr*2*K),pcx=f.cx*K,pcy=(f.cy+f.dy)*K,gw=f.or*.68*K,gr=f.or*1.13*K;
   const fr=`<div class="rkfr" style="width:${q(f.W)}px;height:${q(f.H)}px"><div class="rkph" style="left:${(pcx-f.pr*K).toFixed(2)}px;top:${(pcy-f.pr*K).toFixed(2)}px;width:${(f.pr*2*K).toFixed(2)}px;height:${(f.pr*2*K).toFixed(2)}px">${uav(r.id,pd)}</div><img class="rkfi" src="https://farag22.github.io/zaat-live-assets/art/rk/frame_${f.n}_1x.png" srcset="https://farag22.github.io/zaat-live-assets/art/rk/frame_${f.n}_1x.png ${f.w[0]}w,https://farag22.github.io/zaat-live-assets/art/rk/frame_${f.n}_2x.png ${f.w[1]}w,https://farag22.github.io/zaat-live-assets/art/rk/frame_${f.n}_3x.png ${f.w[2]}w" sizes="${q(f.W)}px" alt="" draggable="false"><span class="rkgo" style="left:${(f.cx*K).toFixed(2)}px;top:${(f.cy*K).toFixed(2)}px;animation-delay:-${(f.ph/6.2832*6).toFixed(2)}s"><img class="rkgl" src="https://farag22.github.io/zaat-live-assets/art/rk/glint_sprite.png" alt="" style="width:${gw.toFixed(2)}px;left:${(-gw/2).toFixed(2)}px;top:${(-gr-gw/2).toFixed(2)}px"></span></div>`;
   return`<div class="rkpod rp${o+1} rkf" data-u="${r.id}" style="width:${q(f.W)}px">${fr}<b>${esc(r.name)}</b><span>${COIN} ${nf(r.v)}</span><div class="rkpst"><i></i><span class="rkn">${o+1}</span><i></i></div></div>`};
  L.innerHTML=`<div class="rkpodium">${pod(1)}${pod(0)}${pod(2)}</div>`+rows.slice(3).map((r,i)=>`<div class="rkrow" data-u="${r.id}"><em>${i+4}</em>${uav(r.id,36)}<b>${esc(r.name)}</b><span>${COIN} ${nf(r.v)}</span></div>`).join('');
  L.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{sh.remove();if(typeof userCard==='function')userCard(+b.dataset.u)})};
 sh.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>load(b.dataset.p));load('day')}
