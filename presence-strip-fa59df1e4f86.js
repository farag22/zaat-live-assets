/* Presence strip under the mics (Atef's request, approved by Farag 2026-12-18).
   Shows the people in the room who are present but not seated on a mic, plus the room total on the
   physical left in RTL. Read-only: it draws from window.__st (the same room state the «المتواجدون»
   sheet reads) and from /api/blocks, and it touches no other control or permission.
   Visibility: a user I blocked is never drawn and never counted. The server already removes
   kicked/banned users from the room, so they cannot appear here either. */
(()=>{
 if(window.__zlPres)return;window.__zlPres=1;
 const css=document.createElement('style');css.id='zlpres-css';
 css.textContent=[
  '#zlpres{display:flex;align-items:center;gap:8px;margin:6px 10px 2px;padding:4px 8px;border-radius:999px;background:linear-gradient(180deg,rgba(30,20,10,.6),rgba(10,7,4,.6));border:1px solid rgba(255,205,120,.28);backdrop-filter:blur(6px);position:relative;direction:rtl;z-index:2}',
  '#zlpres .zp-avs{display:flex;flex-direction:row;gap:4px;overflow:hidden;flex:1 1 auto;align-items:center;min-height:26px;padding-left:54px}',
  '#zlpres .zp-a{width:26px;height:26px;border-radius:50%;overflow:hidden;flex:0 0 auto;border:1px solid rgba(255,205,120,.45);background:#241a10}',
  '#zlpres .zp-a>*{width:100%;height:100%;display:block;object-fit:cover}',
  '#zlpres .zp-n{font:600 11px/1 system-ui,sans-serif;color:#ffe6b8;padding:3px 7px;border-radius:999px;background:rgba(0,0,0,.4);white-space:nowrap}',
  '#zlpres .zp-c{position:absolute;left:9px;top:50%;transform:translateY(-50%);display:flex;align-items:center;gap:4px;font:700 12px/1 system-ui,sans-serif;color:#ffd98a}',
  '#zlpres .zp-c svg{width:14px;height:14px;display:block;fill:#ffd98a}'
 ].join('');
 document.head.appendChild(css);
 const el=document.createElement('div');el.id='zlpres';el.setAttribute('aria-label','الحضور');
 const icon='<svg viewBox="0 0 24 24"><path d="M16 11c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 3-1.34 3-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5C15 14.17 10.33 13 8 13zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>';
 let blocked=new Set(),lastLoad=0;
 const loadBlocks=()=>{lastLoad=Date.now();
  try{fetch('/api/blocks',{credentials:'include'}).then(r=>r.ok?r.json():[]).then(a=>{blocked=new Set((Array.isArray(a)?a:[]).map(x=>+x.b).filter(Boolean))}).catch(()=>{})}catch(e){}};
 loadBlocks();
 const render=()=>{
  const st=window.__st,seats=document.getElementById('seats');
  if(!seats||!seats.parentElement){if(el.parentElement)el.remove();return}
  if(!st){if(el.parentElement)el.remove();return}
  if(Date.now()-lastLoad>60000)loadBlocks();
  const seated=new Set((st.seats||[]).map(s=>s.uid));
  const mine=(st.users||[]).filter(u=>!blocked.has(+u.id));
  const present=mine.filter(u=>!seated.has(u.id));
  const total=mine.length;
  const avs=present.slice(0,8).map(u=>`<span class="zp-a" title="${(u.name||'').replace(/"/g,'')}">${typeof uav==='function'?uav(u.id,26):''}</span>`).join('');
  const more=present.length>8?`<span class="zp-n">+${present.length-8}</span>`:'';
  el.innerHTML=`<span class="zp-avs">${avs||'<span class="zp-n">لا أحد في الجمهور</span>'}${more}</span><span class="zp-c">${icon}${total}</span>`;
  if(el.previousElementSibling!==seats)seats.after(el);
 };
 render();setInterval(render,700);
})();
