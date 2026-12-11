/* ZAYROX private chat: one component used by the Messages page and the in-room sheet */
(function(){
const S=(p,x)=>`<svg viewBox="0 0 24 24" ${x||''}>${p}</svg>`;
const PI={
 back:S('<path d="M9 5l7 7-7 7" transform="translate(24 0) scale(-1 1)"/>','fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"'),
 dots:S('<circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/>','fill="currentColor"'),
 lock:S('<rect x="4" y="10" width="16" height="11" rx="3" fill="#d8b4fe"/><path d="M8 10V7a4 4 0 018 0v3" stroke="#d8b4fe" stroke-width="2.4" fill="none"/><circle cx="12" cy="15.5" r="1.6" fill="#4c1d95"/>'),
 smile:S('<circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2.5 4 2.5S16 14 16 14M9 9.5h.01M15 9.5h.01"/>','fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"'),
 img:S('<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M4 18l5-5 4 4 3-3 4 4"/>','fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"'),
 mic:S('<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>','fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"'),
 send:S('<path d="M2.5 11.2L21 3l-4.2 18-5.2-6.4-4.4 3.2 1.3-5.6z"/>','fill="currentColor"'),
 play:S('<path d="M8 5v14l11-7z"/>','fill="currentColor"'),
 pause:S('<path d="M7 5h4v14H7zM13 5h4v14h-4z"/>','fill="currentColor"'),
 trash:S('<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>','fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"'),
 tk2:S('<path d="M2 12.5l4 4L13 7M9 15.5l1 1L18 7"/>','fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"'),
 tk1:S('<path d="M4 12.5l4 4L15 7"/>','fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"')
};
const EMO=['😊','😂','😍','😘','😎','🥰','😢','😡','😮','🤔','👍','👏','🙏','❤️','🔥','🎉','🌹','🎙️','💯','😴','🤝','✨','😉','🥳'];
const clock=t=>{const d=new Date(t);let h=d.getHours();const m=String(d.getMinutes()).padStart(2,'0');const ap=h>=12?'م':'ص';h=h%12||12;return h+':'+m+' '+ap};
window.pvtChat=async function(root,pid,o){o=o||{};let r;try{r=await api('dms/'+pid)}catch(e){toast(e.message);if(o.back)o.back();return}
 let cur=null,rec=null,rchunks=[],rtimer=null,rsec=0,tray=false;
 const VRF='<svg class="vrf" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#3b82f6"/><path d="M8 12.5l2.5 2.5L16 9.5" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
 const ring=(id,cls,dot,eid)=>`<div ${eid?`id="${eid}"`:''} class="pring ${cls}">${av(id,cls==='l'?52:44)}${dot?'<i class="pdot"></i>':''}</div>`;
 const BAR=()=>`<div class="pvbar"><div class="pin2"><button class="psnd" id="psend" aria-label="إرسال">${PI.mic}</button><input id="di" placeholder="اكتب رسالتك..." maxlength="500" enterkeyhint="send" autocomplete="off"><button class="prb" id="pemo" aria-label="إيموجي">${PI.smile}</button><button class="prb" id="dimg" aria-label="صورة">${PI.img}</button></div></div>`;
 root.classList.add('pvt');
 root.innerHTML=`<div class="ptop"><div class="pin2"><button class="pbk" id="pback" aria-label="رجوع">${PI.back}</button>${ring(r.user.uid,'l',r.user.online,'phav')}<div class="pnm"><b>${esc(r.user.name)}${r.user.official?VRF:''}</b>${r.user.online?'<s><u></u>متصل الآن</s>':''}</div><button class="pfollow" id="pfollow" aria-label="الانتقال إلى غرفته"><i class="pch u"></i><i class="pch d"></i></button></div></div><div class="ppriv"><span>رسالة خاصة ${PI.lock}</span></div><div class="ppn">هذه محادثة خاصة بينك وبين ${esc(r.user.name)}</div><div class="pmsgs" id="dl"></div><div class="petray" id="petray" hidden>${EMO.map(e=>`<button data-e="${e}">${e}</button>`).join('')}</div><div id="dbar">${BAR()}</div><input type="file" id="df" accept="image/*" hidden>`;
 const $r=s=>root.querySelector(s);
 const fmtT=t=>{t=Math.max(0,Math.round(t||0));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
 const bars=id=>{let h='',x=id*7919+13;for(let i=0;i<22;i++){x=(x*1103515245+12345)&0x7fffffff;h+=`<i style="height:${5+(x%17)}px"></i>`}return h};
 const tick=x=>x.mine?`<em class="ptk ${x.seen?'rd':''}">${x.seen?PI.tk2:PI.tk1}</em>`:'';
 const mb=x=>{const tm=`<div class="ptm">${clock(x.created)} ${tick(x)}</div>`;let b;
  if(x.kind==='image'&&x.media)b=`<div class="pb im"><img src="${x.media}" loading="lazy" data-vf="${x.media}" alt=""></div>`;
  else if(x.kind==='voice'&&x.media)b=`<div class="pb vc" data-vm="${x.media}" data-vd="${x.dur||0}"><button class="vplay" aria-label="تشغيل">${PI.play}</button><div class="vbars">${bars(x.id)}</div><em class="vdur">${fmtT(x.dur)}</em></div>`;
  else b=`<div class="pb"><span>${esc(x.body)}</span></div>`;
  return `<div class="prow ${x.mine?'me':'th'}">${ring(x.mine?me.id:r.user.uid,'s')}<div class="pcol">${b}${tm}</div></div>`};
 const draw=m=>{const dl=$r('#dl');if(!dl)return;dl.innerHTML=m.length?m.map(mb).join(''):'<div class="ppn" style="margin:auto">ابدأ المحادثة</div>';dl.scrollTop=1e9};draw(r.msgs);
 $r('#pback').onclick=()=>{if(cur)cur.pause();o.back&&o.back()};
 const _hav=$r('#phav');if(_hav){_hav.style.cursor='pointer';_hav.onclick=()=>{if(window.pvtProfile)window.pvtProfile(pid,{back:()=>pvtChat(root,pid,{back:o.back})})}}
 const fb=$r('#pfollow');if(fb){fb.hidden=true;
  const fchk=async()=>{if(!root.isConnected){clearInterval(fin);return}try{const j=await api('users/'+pid+'/inroom');const inR=!!(j&&j.room);fb.hidden=!inR;fb.dataset.r=inR?j.room:''}catch(e){}};
  const fin=setInterval(fchk,25000);fchk();
  fb.onclick=()=>{const r2=+fb.dataset.r;if(r2){fb.classList.add('done');enter(r2)}};}
 const sig=a=>a.map(x=>x.id+(x.seen?'s':'')).join(',');
 const refresh=async()=>{const n=await api('dms/'+pid);if(sig(n.msgs)!==sig(r.msgs)){const dl=$r('#dl');const bot=!dl||dl.scrollHeight-dl.clientHeight-dl.scrollTop<60;r.msgs=n.msgs;draw(n.msgs);if(!bot&&dl)dl.scrollTop=dl.scrollHeight}if(o.onread)o.onread()};
 root._refresh=refresh;
 const send=async()=>{const i=$r('#di');if(!i||!i.value.trim())return;const v=i.value;i.value='';syncBtn();try{await api('dms/'+pid,{body:v});await refresh()}catch(e){toast(e.message);i.value=v;syncBtn()}};
 const syncBtn=()=>{const i=$r('#di'),b=$r('#psend');if(!i||!b)return;const has=!!i.value.trim();b.innerHTML=has?PI.send:PI.mic;b.dataset.m=has?'s':'v'};
 const pickImage=()=>{const f=$r('#df');if(f)f.click()};
 const startVoice=async()=>{if(rec)return;let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){return toast('اسمح بالوصول للمايكروفون من إعدادات المتصفح')}
  try{rchunks=[];rec=new MediaRecorder(st);rec._st=st;rec.ondataavailable=e=>{if(e.data.size)rchunks.push(e.data)};rec.start(250)}catch(e){st.getTracks().forEach(t=>t.stop());rec=null;return toast('التسجيل غير مدعوم على هذا الجهاز')}
  rsec=0;$r('#dbar').innerHTML=`<div class="pvbar"><div class="pin2"><button class="psnd" id="rs" aria-label="إرسال">${PI.send}</button><div class="prec"><i class="rdot"></i><b id="rt">0:00</b><div class="vbars rec">${bars(Date.now()%997)}</div></div><button class="prb" id="rc" aria-label="إلغاء">${PI.trash}</button></div></div>`;
  rtimer=setInterval(()=>{rsec++;const t=$r('#rt');if(t)t.textContent=fmtT(rsec);if(rsec>=45)doneRec(true)},1000);
  $r('#rc').onclick=()=>doneRec(false);$r('#rs').onclick=()=>doneRec(true)};
 const doneRec=sendIt=>{if(!rec)return;const rr=rec;rec=null;clearInterval(rtimer);const dur=rsec;
  rr.onstop=async()=>{try{rr._st.getTracks().forEach(t=>t.stop())}catch(e){}
   if(sendIt){const blob=new Blob(rchunks,{type:(rr.mimeType||'audio/webm').split(';')[0]});rchunks=[];
    if(blob.size>310000){toast('التسجيل طويل جدًا')}
    else{const ab=await blob.arrayBuffer();const u8=new Uint8Array(ab);let bin='';for(let i=0;i<u8.length;i++)bin+=String.fromCharCode(u8[i]);
     try{await api('dms/'+pid,{kind:'voice',mime:blob.type,media:btoa(bin),dur});await refresh()}catch(e){toast(e.message)}}}};
  if(rr.state!=='inactive')rr.stop();else rr.onstop();
  restoreBar()};
 const restoreBar=()=>{if(!root.isConnected)return;$r('#dbar').innerHTML=BAR();wireBar()};
 const wireBar=()=>{const i=$r('#di');$r('#psend').onclick=()=>{if($r('#psend').dataset.m==='s')send();else startVoice()};$r('#dimg').onclick=pickImage;
  $r('#pemo').onclick=()=>{tray=!tray;$r('#petray').hidden=!tray};
  i.oninput=syncBtn;i.onkeydown=e=>{if(e.key==='Enter')send()};syncBtn()};
 $r('#petray').onclick=e=>{const b=e.target.closest('[data-e]');if(!b)return;const i=$r('#di');if(!i)return;i.value+=b.dataset.e;syncBtn()};
 wireBar();
 $r('#df').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{
  const bmp=await createImageBitmap(f);const M=900,sc=Math.min(1,M/Math.max(bmp.width,bmp.height));const cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(bmp.width*sc));cv.height=Math.max(1,Math.round(bmp.height*sc));cv.getContext('2d').drawImage(bmp,0,0,cv.width,cv.height);
  let q=.8,b64='';for(let t=0;t<4;t++){b64=cv.toDataURL('image/webp',q).split(',')[1];if(b64.length<=400000)break;q-=.15}
  if(b64.length>420000)return toast('الصورة كبيرة جدًا');
  const ov=document.createElement('div');ov.className='imgv';ov.innerHTML=`<div class="dprev"><img src="data:image/webp;base64,${b64}"><div class="dprow"><button class="btn" id="ps">إرسال</button><button class="btn g" id="pc">إلغاء</button></div></div>`;document.body.appendChild(ov);
  ov.querySelector('#pc').onclick=()=>ov.remove();
  ov.querySelector('#ps').onclick=async()=>{const b=ov.querySelector('#ps');b.disabled=1;b.textContent='جارٍ الإرسال...';try{await api('dms/'+pid,{kind:'image',mime:'image/webp',media:b64});ov.remove();await refresh()}catch(err){b.disabled=0;b.textContent='إرسال';toast(err.message)}};
 }catch(err){toast('تعذر فتح الصورة')}};
 $r('#dl').addEventListener('click',e=>{
  const img=e.target.closest('[data-vf]');if(img){const ov=document.createElement('div');ov.className='imgv';ov.innerHTML=`<img src="${img.dataset.vf}">`;ov.onclick=()=>ov.remove();document.body.appendChild(ov);return}
  const vb=e.target.closest('.pb.vc');if(!vb)return;const btn=vb.querySelector('.vplay');
  if(!vb._au){const au=new Audio(vb.dataset.vm);vb._au=au;au.ontimeupdate=()=>{const d=vb.querySelector('.vdur');if(d)d.textContent=fmtT(au.currentTime)};au.onended=()=>{vb.classList.remove('on');btn.innerHTML=PI.play;const d=vb.querySelector('.vdur');if(d)d.textContent=fmtT(+vb.dataset.vd)}}
  const au=vb._au;
  if(au.paused){root.querySelectorAll('.pb.vc.on').forEach(x=>{if(x!==vb){x.classList.remove('on');x.querySelector('.vplay').innerHTML=PI.play;if(x._au)x._au.pause()}});au.play();vb.classList.add('on');btn.innerHTML=PI.pause;cur=au}
  else{au.pause();vb.classList.remove('on');btn.innerHTML=PI.play}});
 const t=setInterval(async()=>{if(!root.isConnected){clearInterval(t);if(cur)cur.pause();return}if(rec)return;try{await refresh()}catch{}},4000);
 if(o.onread)o.onread();
};
window.pvtList=async function(root,o){o=o||{};let r={list:[]};try{r=await api('dms')}catch(e){}
 const ago=t=>{const s=(Date.now()-new Date(t))/1000;return s<60?'الآن':s<3600?Math.floor(s/60)+' د':s<86400?Math.floor(s/3600)+' س':Math.floor(s/86400)+' ي'};
 const un=r.list.reduce((a,d)=>a+(d.unread||0),0);
 const rows=r.list.map(d=>`<div class="plrow ${d.unread?'new':''}" data-u="${d.pid}"><div class="pring l">${av(d.uid,52)}</div><div class="plt"><b>${esc(d.name)} ${vipB(d.vip)}${d.sp?' '+spidH(d.sp,d.spk,d.vip,''):''}${d.official?' <span class="offb">رسمي</span>':''}${d.sup?' <span class="offb">⭐ أولوية</span>':''}</b><p>${d.mine?'أنت: ':''}${esc(d.body)}</p></div><div class="plr"><span>${ago(d.created)}</span>${d.unread?`<i class="plb">${d.unread}</i>`:''}</div></div>`).join('');
 root.classList.add('pvt');
 root.innerHTML=`<div class="ptop"><div class="pin2"><button class="pbk" id="pback" aria-label="رجوع">${PI.back}</button><div class="pnm" style="text-align:center"><b style="justify-content:center">الرسائل</b><s style="justify-content:center">${un?un+' غير مقروءة':'لا رسائل جديدة'}</s></div>${o.onNew?`<button class="psnd" id="pnew" style="width:40px;height:40px" aria-label="رسالة جديدة"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button>`:'<span class="pbk"></span>'}</div></div><div class="pmsgs plist">${rows||'<div class="ppn" style="margin:30px auto;max-width:260px">لا توجد رسائل بعد. افتح ملف أي شخص من داخل الغرفة وأرسل له رسالة</div>'}</div>`;
 root.querySelector('#pback').onclick=()=>o.back&&o.back();
 if(o.onNew)root.querySelector('#pnew').onclick=o.onNew;
 root.querySelectorAll('[data-u]').forEach(x=>x.onclick=()=>o.open(+x.dataset.u));
 if(o.onread)o.onread(un);return un};

})();

// ---------- full profile page from private chat avatar (isolated) ----------
window.pvtProfile=function(pid,opt){opt=opt||{};if(!pid||pid<100000||pid>=1100000)return;const oldpg=document.querySelector('.pprof');if(oldpg)oldpg.remove();
 const pg=document.createElement('div');pg.className='pprof';
 pg.innerHTML='<div class="ppbg"><i></i><i></i></div><button class="ppbk" id="ppbk" aria-label="رجوع">'+ic('back')+'</button><div class="ppin" id="ppin"><div class="ppload">…</div></div>';
 document.body.appendChild(pg);pg.querySelector('#ppbk').onclick=()=>pg.remove();
 api('user/'+pid).then(u=>{if(!document.body.contains(pg))return;const id=u.id;let isf=!!u.isf,fans=+(u.fans||0);
  const box=pg.querySelector('#ppin');
  box.innerHTML='<div class="ppav">'+uav(id,120,{fr:u.eq&&u.eq.frame})+'</div>'
   +'<div class="ppname '+vipNc(u.vip)+'">'+esc(u.name)+'</div>'
   +'<button class="ppid" id="ppcp">ID: '+(u.sp||u.pid)+' '+ic('copy')+'</button>'
   +'<div class="ppbdg pbart">'+vipB(u.vip||0)+lvB(u.lvl||1)+(typeof clvB==='function'?clvB(u.clvl||1):'')+'</div>'
   +'<div class="ppstats"><div><b>'+nf(u.gifts||0)+'</b><span>الهدايا</span></div><div><b>'+nf(u.fol||0)+'</b><span>يتابع</span></div><div><b id="ppfans">'+nf(fans)+'</b><span>متابع</span></div></div>'
   +'<button class="ppfol'+(isf?' on':'')+'" id="ppfol">'+(isf?'✓ تتم المتابعة':'متابعة')+'</button>'
   +'<button class="ppgift" id="ppgift">'+ic('gift')+' إرسال هدية</button>';
  pg.querySelector('#ppcp').onclick=async()=>{try{await navigator.clipboard.writeText(String(u.sp||u.pid));toast('تم نسخ المعرف')}catch(e){toast('تعذر النسخ')}};
  const fb=pg.querySelector('#ppfol');
  fb.onclick=()=>{fb.disabled=true;api('follow',{pid}).then(r2=>{isf=!!r2.following;fans=+(r2.fans!=null?r2.fans:fans);fb.className='ppfol'+(isf?' on':'');fb.textContent=isf?'✓ تتم المتابعة':'متابعة';const f2=pg.querySelector('#ppfans');if(f2)f2.textContent=nf(fans);fb.disabled=false}).catch(e=>{fb.disabled=false;toast(e.message||'تعذر')})};
  pg.querySelector('#ppgift').onclick=()=>{if(typeof ws!=='undefined'&&ws&&window.__st&&window.__st.users){pg.remove();giftSheet(()=>window.__st,ws,id)}else toast('افتح غرفة لإرسال هدية')};
 }).catch(()=>{if(document.body.contains(pg))pg.querySelector('#ppin').innerHTML='<div class="ppload">تعذر تحميل الملف الشخصي</div>'});
};
