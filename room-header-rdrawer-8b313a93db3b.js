// Back inside a room: side drawer (minimize / exit + trending rooms). Opened by Android Back via zlRoomBack().
(function(){
let dr=null;
const SVG_MIN='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14h6v6M20 10h-6V4M10 14l-7 7M14 10l7-7"/></svg>';
const SVG_OUT='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v9M6.4 6.6a8 8 0 1 0 11.2 0"/></svg>';
function close(){if(dr){dr.remove();dr=null}}
async function open(){
 dr=document.createElement('div');dr.id='rdr';
 dr.innerHTML=`<div class="rdbk"></div><div class="rdp"><div class="rdb"><button id="rdx"><i>${SVG_OUT}</i><span>خروج</span></button><button id="rdm"><i>${SVG_MIN}</i><span>تصغير</span></button></div><div class="rdt">${ic('flame')}<span>شائع</span></div><div class="rdl" id="rdl"></div></div>`;
 document.body.appendChild(dr);
 dr.querySelector('.rdbk').onclick=close;
 dr.querySelector('#rdm').onclick=()=>{close();zlMini()};
 dr.querySelector('#rdx').onclick=()=>{close();home()};
 try{
  const rs=await api('rooms');if(!dr)return;
  const cur=window.__roomId;
  const list=rs.filter(r=>r.id!==cur&&!r.mine).sort((a,b)=>(b.online||0)-(a.online||0)).slice(0,8);
  dr.querySelector('#rdl').innerHTML=list.length?list.map(r=>`<button class="rcard2 rdc" data-dr="${r.id}"><div class="rcov">${covH(r)}${r.locked?'<span class="pkt" style="background:#f59e0b">'+ic('lock')+'</span>':''}<span class="vws">${ic('flame')}${nf(r.online)}</span></div><div class="rin rdo"><span class="rdav">${uav(r.owner_id,36,{})}</span><div class="rdn"><div class="tt">${esc(r.title)}</div><div class="rmeta">${flagImg(r.country)}<b>${esc(r.owner)}</b></div></div></div></button>`).join(''):'<div class="muted" style="padding:14px;text-align:center">لا توجد غرف أخرى الآن</div>';
  dr.querySelectorAll('[data-dr]').forEach(b=>b.onclick=()=>{const id=+b.dataset.dr;close();enter(id)});
 }catch(e){}
}
async function zlMini(){
 const id=rid,ttl=(window.__room&&window.__room.title)||'';minimizeRoom();
 const b=document.querySelector('.minb');if(!b)return;
 b.classList.add('rb2');
 const c=b.querySelector('.mbc');
 c.insertAdjacentHTML('beforeend','<em class="mcn" id="mcn"></em>');
 const upd=()=>{const n=document.getElementById('cnt'),m=document.getElementById('mcn');if(!document.body.contains(b)){clearInterval(t);return}if(n&&m)m.textContent=((n.textContent||'').match(/\d+/)||[''])[0]};
 upd();const t=setInterval(upd,2000);
 {const tt=ttl;if(!(b.querySelector('.mt')||{}).textContent&&b.querySelector('.mt'))b.querySelector('.mt').textContent=ttl;const d=document.createElement('div');d.className='mav mlt';d.textContent=[...tt.trim()][0]||'';c.insertBefore(d,c.firstChild)}
 try{const rs=await api('rooms');const r=rs.find(x=>x.id===id);if(r&&r.cover&&document.body.contains(b)){const d=document.createElement('div');d.className='mav';d.innerHTML=covH(r);const o=c.querySelector('.mlt');if(o)o.remove();c.insertBefore(d,c.firstChild)}}catch(e){}
}
window.zlMini=zlMini;
window.zlRoomBack=function(){
 if(dr){close();return true}
 const lb=document.getElementById('zlpv');if(lb){lb.remove();return true}
 const shs=document.querySelectorAll('.sheet');if(shs.length){shs[shs.length-1].remove();return true}
 if(typeof MIN!=='undefined'&&MIN)return false;
 if(typeof rid!=='undefined'&&rid&&document.querySelector('.rhead')){open();return true}
 return false};

// Tap the photo in a user card: big photo inside the room (no page change, room stays as is).
const ouc0=window.userCard;
if(typeof ouc0==='function')window.userCard=function(id){ouc0(id);const sh=[...document.querySelectorAll('.sheet')].pop();if(!sh)return;try{const sb0=sh.querySelector('.sbox'),u0=window.__st&&window.__st.users.find(x=>x.id===id);if(sb0&&u0&&u0.vip>0&&localStorage.zlLowgfx!=='1'){const L=Math.min(u0.vip,6);sb0.classList.add('vct','vct'+L);let sp='';for(let k=0;k<(L>=5?8:L>=3?5:3);k++)sp+='<i class="vct-sp" style="left:'+(6+((k*37+id*13)%88))+'%;top:'+(8+((k*53+id*7)%70))+'%;animation-delay:'+((k*0.37)%1.8).toFixed(2)+'s"></i>';sb0.insertAdjacentHTML('afterbegin','<div class="vct-fx"><i class="vct-sh"></i>'+sp+(L>=6?'<i class="vct-em e1"></i><i class="vct-em e2"></i><i class="vct-em e3"></i><i class="vct-em e4"></i>':'')+'</div>')}}catch(e){}
const av=sh.querySelector('.sbox .av');if(!av)return;av.style.cursor='pointer';av.onclick=e=>{e.stopPropagation();sh.remove();try{if(typeof rid!=='undefined'&&rid&&document.querySelector('.rhead')&&!(typeof MIN!=='undefined'&&MIN))minimizeRoom()}catch(x){}if(me.pid===100000+id||me.id===id)profile(false);else pubProfile(id)}};

// Public profile page of another user (opened from the photo in a user card; the room waits in the bubble).
window.pubProfile=async function(id){setNav(null);scr='pub';pushed();let u;try{u=await api('user/'+(100000+id))}catch(e){toast(e.message);return home()}
 const CV=coverStyle(u,id);const fr=(u.eq&&u.eq.frame)||'';
 app.innerHTML=`<div class="top"><button class="rb" id="bk" aria-label="رجوع">${ic('back')}</button><b>الملف الشخصي</b><span style="width:38px"></span></div><div class="cover ${CV.cls}" style="${CV.style}">${CV.art||''}<div class="pav">${uav(id,96,{fr})}</div></div>
 <div class="pname">${esc(u.name)}</div><div class="pbadges pbart">${vipB(u.vip)}${lvB(u.lvl||1)}${clvB(u.clvl||1)}${gdB(u.gender)}</div><div class="pid">ID: ${u.sp||u.pid}</div>
 <div class="stats fs"><div class="stat"><b id="pf1">${nf(u.fans)}</b><span>معجبون</span></div><div class="stat"><b>${nf(u.fol)}</b><span>تابع</span></div><div class="stat"><b>${nf(u.friends)}</b><span>أصدقاء</span></div></div>
 <div style="padding:0 16px"><button class="btn ${u.isf?'g':''}" id="pfl" style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%">${ic('heart')} ${u.isf?'إلغاء المتابعة':'متابعة'}</button><button class="btn g" id="pdm" style="display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:8px">${ic('msg')} رسالة</button></div><div id="bdg"></div>`;
 app.querySelector('#bk').onclick=()=>home();
 document.getElementById('pfl').onclick=async()=>{try{const r=await api('follow',{pid:u.pid});const b=document.getElementById('pfl');b.className='btn '+(r.following?'g':'');b.innerHTML=ic('heart')+' '+(r.following?'إلغاء المتابعة':'متابعة');document.getElementById('pf1').textContent=nf(r.fans)}catch(e){toast(e.message)}};
 document.getElementById('pdm').onclick=()=>{if(typeof dmThread==='function')dmThread(u.pid)};
 api('users/'+id+'/badges').then(b=>{if(!b.earned.length)return;const r=document.createElement('div');r.className='ubadges';r.style.margin='10px 16px';r.innerHTML=b.earned.slice(0,8).map(d=>`<span class="ub">${badgeArt(d.id)}${d.name}</span>`).join('');const t=document.getElementById('bdg');if(t)t.appendChild(r)}).catch(()=>{})}

// Room picture inside the room header (owner taps to change it, everyone else taps to see it big).
async function paintRoomImg(){
 const h=document.querySelector('.rhead .rh1');const id=window.__roomId;if(!h||!id)return;
 const header=h.querySelector('#rimg.hdr-cover');
 if(header){header.onclick=()=>{const st=window.__st;const own=st?+st.owner===+me.id:+window.__room?.owner_id===+me.id;if(own&&typeof roomCoverSheet==='function')return roomCoverSheet();const img=header.querySelector('img');if(!img||!img.complete||!img.naturalWidth)return;const lb=document.createElement('div');lb.id='zlpv';const large=new Image();large.alt='';large.src=img.src;lb.appendChild(large);lb.onclick=()=>lb.remove();document.body.appendChild(lb)};return;}
 let r;try{const rs=await api('rooms');r=rs.find(x=>x.id===id)}catch(e){return}
 if(!r||!document.querySelector('.rhead .rh1')||window.__roomId!==id)return;
 if(window.__room&&window.__room.cover!==undefined)r=Object.assign({},r,{cover:window.__room.cover});
 let b=document.getElementById('rimg');
 if(!b){b=document.createElement('button');b.id='rimg';b.className='rimg';b.setAttribute('aria-label','صورة الغرفة');const bk=h.querySelector('#bk');if(bk)bk.insertAdjacentElement('afterend',b);else h.insertAdjacentElement('afterbegin',b)}
 b.innerHTML=covH(r).replace('/roomcover/'+id,'/roomcover/'+id+'?t='+Date.now());
 b.onclick=()=>{const st=window.__st;if(st&&st.owner===me.id&&typeof roomCoverSheet==='function')return roomCoverSheet();const im=b.querySelector('img');if(!im)return;const lb=document.createElement('div');lb.id='zlpv';lb.innerHTML='<img src="'+im.src+'" alt="">';lb.onclick=()=>lb.remove();document.body.appendChild(lb)}}
const oen=window.enter;
if(typeof oen==='function')window.enter=async function(id){await oen(id);paintRoomImg()};
const orc=window.roomCoverSheet;
if(typeof orc==='function')window.roomCoverSheet=function(){orc();const sh=[...document.querySelectorAll('.sheet')].pop();if(!sh)return;const ob=new MutationObserver(()=>{if(!document.body.contains(sh)){ob.disconnect();setTimeout(paintRoomImg,500)}});ob.observe(document.body,{childList:true})};
})();
