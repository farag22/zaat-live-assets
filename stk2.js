// Original vector sticker packs (own art) for seat reactions. ids: <pack letter><index> e.g. w3, c5.
(function(){
const E=['laugh','love','kiss','cool','wow','cry','angry','sleep','wink','party','shy','think'];
const eyes=(t,c)=>{c=c||'#3b2412';const L=(x)=>x;
 switch(t){
 case'love':return [23,41].map(x=>`<path d="M${x} 36c-6-4-8-9-4-11 2-1 4 0 4 2 0-2 2-3 4-2 4 2 2 7-4 11z" fill="#ef2d56" transform="translate(0 -1)"/>`).join('');
 case'cool':return `<rect x="14" y="26" width="16" height="10" rx="4" fill="#161236"/><rect x="34" y="26" width="16" height="10" rx="4" fill="#161236"/><path d="M30 30h4" stroke="#161236" stroke-width="2.5"/><path d="M17 28l5 0" stroke="#fff" stroke-opacity=".6" stroke-width="1.6"/>`;
 case'wow':return [23,41].map(x=>`<circle cx="${x}" cy="30" r="5.5" fill="#fff"/><circle cx="${x}" cy="30" r="3" fill="${c}"/>`).join('');
 case'cry':return [23,41].map(x=>`<path d="M${x-4} 30q4 3 8 0" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`).join('')+`<path d="M19 34q-3 6-1 9a3 3 0 0 0 5 0q1-4-4-9z" fill="#4cc3ff"/><path d="M45 34q3 6 1 9a3 3 0 0 1-5 0q-1-4 4-9z" fill="#4cc3ff"/>`;
 case'angry':return `<path d="M16 24l12 5M48 24l-12 5" stroke="#7a1010" stroke-width="3.4" stroke-linecap="round"/>`+[23,41].map(x=>`<circle cx="${x}" cy="32" r="3" fill="${c}"/>`).join('');
 case'sleep':return [23,41].map(x=>`<path d="M${x-4} 31q4 3 8 0" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`).join('')+`<text x="46" y="18" font-size="11" font-weight="800" fill="#7dd3fc" font-family="NA,sans-serif">z</text><text x="52" y="11" font-size="8" font-weight="800" fill="#7dd3fc" font-family="NA,sans-serif">z</text>`;
 case'wink':return `<circle cx="23" cy="30" r="3.4" fill="${c}"/><path d="M37 30q4-4 8 0" stroke="${c}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
 case'kiss':return `<path d="M19 30q4-4 8 0M37 30q4-4 8 0" stroke="${c}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
 case'laugh':return `<path d="M18 31q5-7 10 0M36 31q5-7 10 0" stroke="${c}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
 case'shy':return [23,41].map(x=>`<circle cx="${x}" cy="30" r="3.2" fill="${c}"/>`).join('')+`<ellipse cx="15" cy="38" rx="5" ry="3" fill="#ff7a9a" opacity=".85"/><ellipse cx="49" cy="38" rx="5" ry="3" fill="#ff7a9a" opacity=".85"/>`;
 case'party':return `<path d="M18 31q5-7 10 0M36 31q5-7 10 0" stroke="${c}" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
 case'think':return `<circle cx="23" cy="30" r="3.2" fill="${c}"/><circle cx="41" cy="30" r="3.2" fill="${c}"/><path d="M34 23l10-3" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/>`;
 }};
const mouth=t=>{switch(t){
 case'laugh':return `<path d="M20 38q12 16 24 0z" fill="#7a1f1f"/><path d="M24 45q8 5 16 0" fill="#ff6b81"/>`;
 case'love':return `<path d="M24 41q8 8 16 0" stroke="#7a1f1f" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
 case'kiss':return `<path d="M29 40q3-2 6 0-1 2-3 2.5 2 .5 3 2.5-3 2-6 0 1-2 3-2.5-2-.5-3-2.5z" fill="#ff4d7a"/><path d="M44 36c-3-2-4-5-2-6 1-.5 2 0 2 1 0-1 1-1.500 2-1 2 1 1 4-2 6z" fill="#ef2d56" transform="translate(4 -6) scale(.8)"/>`;
 case'cool':return `<path d="M24 42q8 7 16 0" stroke="#7a1f1f" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
 case'wow':return `<ellipse cx="32" cy="46" rx="4.5" ry="6" fill="#7a1f1f"/>`;
 case'cry':return `<path d="M25 47q7-6 14 0" stroke="#7a1f1f" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;
 case'angry':return `<path d="M24 47q8-7 16 0" stroke="#7a1f1f" stroke-width="3" fill="none" stroke-linecap="round"/>`;
 case'sleep':return `<ellipse cx="32" cy="45" rx="3" ry="3.5" fill="#7a1f1f"/>`;
 case'wink':return `<path d="M22 40q10 10 20 0" stroke="#7a1f1f" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M42 41l4 3" stroke="#e08a1a" stroke-width="0"/>`;
 case'party':return `<path d="M22 39q10 12 20 0z" fill="#7a1f1f"/>`;
 case'shy':return `<path d="M26 43q6 4 12 0" stroke="#7a1f1f" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
 case'think':return `<path d="M26 44h12" stroke="#7a1f1f" stroke-width="2.8" stroke-linecap="round"/>`;
 }};
const extra=t=>t==='party'?`<path d="M32 2l9 18H23z" fill="#a855f7"/><circle cx="32" cy="3" r="3" fill="#fbbf24"/><path d="M26 14h12" stroke="#fde047" stroke-width="2"/><circle cx="10" cy="14" r="2" fill="#38bdf8"/><circle cx="54" cy="16" r="2" fill="#f472b6"/><rect x="50" y="26" width="4" height="4" fill="#4ade80"/>`:t==='angry'?`<circle cx="48" cy="14" r="5" fill="none" stroke="#ef4444" stroke-width="2.4"/>`:t==='love'?`<path d="M52 12c-4-3-6-7-3-8 1.500-.5 3 .5 3 2 0-1.500 1.500-2.500 3-2 3 1 1 5-3 8z" fill="#ef2d56"/>`:'';
const defs=`<defs><radialGradient id="zy" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff9c4"/><stop offset=".4" stop-color="#ffd93b"/><stop offset=".85" stop-color="#f5a21b"/><stop offset="1" stop-color="#d9800c"/></radialGradient><radialGradient id="zw" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9dcef"/></radialGradient><radialGradient id="zc" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#f4f4fb"/><stop offset="1" stop-color="#aeb0c8"/></radialGradient><radialGradient id="zs" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#ffe6d6"/><stop offset="1" stop-color="#f4b99a"/></radialGradient></defs>`;
const PACK={
 w:{n:'وجوه',head:()=>`<circle cx="32" cy="34" r="27" fill="url(#zy)" stroke="#d98a12" stroke-width="1.5"/>`,cheek:0},
 c:{n:'قطة',head:()=>`<path d="M8 30L10 4l16 12zM56 30L54 4 38 16z" fill="url(#zc)" stroke="#8d8fae" stroke-width="1.5"/><path d="M12 24L13 10l9 7zM52 24L51 10l-9 7z" fill="#f7a8c0"/><circle cx="32" cy="35" r="26" fill="url(#zc)" stroke="#8d8fae" stroke-width="1.5"/><path d="M4 38l12 2M4 45l12-3M60 38l-12 2M60 45l-12-3" stroke="#8d8fae" stroke-width="1.6" stroke-linecap="round"/><path d="M29 38l3 3 3-3z" fill="#f7a8c0"/>`},
 d:{n:'بطة',head:()=>`<path d="M26 10q6-10 10 0" stroke="#d9dcef" stroke-width="3" fill="none"/><circle cx="32" cy="34" r="27" fill="url(#zw)" stroke="#b9bdd8" stroke-width="1.5"/>`,beak:1},
 g:{n:'بنت',head:()=>`<path d="M6 36q-2-32 26-31 28-1 26 31 0 14-8 18H14q-8-4-8-18z" fill="#b24fd9"/><circle cx="32" cy="35" r="23" fill="url(#zs)" stroke="#d98a6a" stroke-width="1.5"/><path d="M12 24q20-14 40 0" stroke="#ffd23f" stroke-width="4" fill="none"/><circle cx="32" cy="17" r="3.2" fill="#2dd4bf"/>`}
};
function face(pk,t){const P=PACK[pk];let m=mouth(t);if(P.beak){const open=(t==='laugh'||t==='wow'||t==='party');m=open?`<path d="M18 40q14-5 28 0q-3 12-14 12t-14-12z" fill="#ff9a1f" stroke="#d97706" stroke-width="1.5"/><path d="M22 46q10 6 20 0" fill="#e0475b"/>`:`<path d="M18 41q14-6 28 0q-4 8-14 8t-14-8z" fill="#ff9a1f" stroke="#d97706" stroke-width="1.5"/>`}
 const gl=`<ellipse cx="23" cy="15" rx="12" ry="6" fill="#fff" opacity=".38" transform="rotate(-22 23 15)"/>`;const fl=t==='love'?`<g class="zf"><path d="M10 20c-3-2-4-5-2-6 1-.5 2 0 2 1 0-1 1-1.500 2-1 2 1 1 4-2 6z" fill="#ff4d7a"/></g><g class="zf2"><path d="M54 24c-3-2-4-5-2-6 1-.5 2 0 2 1 0-1 1-1.500 2-1 2 1 1 4-2 6z" fill="#ff4d7a"/></g>`:'';
 return `<svg viewBox="0 0 64 64">${defs}<g class="zb">${P.head()}${gl}<g class="zk">${eyes(t,pk==='w'||pk==='g'?null:'#2a2140')}</g><g class="zm">${m}</g>${extra(t)}${fl}</g></svg>`}
const hs=(inner,bg)=>`<svg viewBox="0 0 64 64">${defs}<g class="zb">${bg||''}${inner}</g></svg>`;
const HEART='M32 54C10 38 6 22 16 14c7-5 14-1 16 6 2-7 9-11 16-6 10 8 6 24-16 40z';
const PH=[
 ['heart',hs(`<path d="${HEART}" fill="#ef2d56" stroke="#a3112f" stroke-width="2"/><path d="M18 20q4-6 10-4" stroke="#fff" stroke-opacity=".7" stroke-width="3" fill="none" stroke-linecap="round"/>`)],
 ['broken',hs(`<path d="${HEART}" fill="#ef2d56" stroke="#a3112f" stroke-width="2"/><path d="M32 20l-6 10 8 6-6 10 4 8" stroke="#2a0a14" stroke-width="3" fill="none" stroke-linejoin="round"/>`)],
 ['thumb',hs(`<path d="M12 28h10v26H12z" fill="#4c7cf0"/><path d="M24 30l10-18q5-1 5 5l-2 10h14q6 1 5 6l-3 18q-1 5-6 5H24z" fill="url(#zy)" stroke="#d98a12" stroke-width="2" stroke-linejoin="round"/>`)],
 ['clap',hs(`<g transform="rotate(-18 32 36)"><rect x="14" y="20" width="22" height="30" rx="10" fill="url(#zy)" stroke="#d98a12" stroke-width="2"/></g><g transform="rotate(18 32 36)"><rect x="28" y="20" width="22" height="30" rx="10" fill="url(#zy)" stroke="#d98a12" stroke-width="2"/></g><path d="M8 14l5 5M56 14l-5 5M32 4v8" stroke="#fbbf24" stroke-width="3" stroke-linecap="round"/>`)],
 ['fire',hs(`<path d="M32 4c2 12 16 16 16 34a16 16 0 0 1-32 0c0-8 4-12 8-16 0 6 3 8 5 8-2-10 0-18 3-26z" fill="#ff7a18" stroke="#c2410c" stroke-width="2"/><path d="M32 30c3 6 8 8 8 15a8 8 0 0 1-16 0c0-4 3-6 5-8 1 3 2 3 3 3z" fill="#ffd23f"/>`)],
 ['star',hs(`<path d="M32 4l8 18 20 2-15 13 5 20-18-10-18 10 5-20L4 24l20-2z" fill="url(#zy)" stroke="#d98a12" stroke-width="2.5" stroke-linejoin="round"/>`)],
 ['crown',hs(`<path d="M8 48V18l14 14 10-20 10 20 14-14v30z" fill="url(#zy)" stroke="#d98a12" stroke-width="2.5" stroke-linejoin="round"/><circle cx="8" cy="16" r="3.5" fill="#ef2d56"/><circle cx="32" cy="10" r="3.5" fill="#38bdf8"/><circle cx="56" cy="16" r="3.5" fill="#ef2d56"/><rect x="8" y="48" width="48" height="6" rx="2" fill="#d98a12"/>`)],
 ['trophy',hs(`<path d="M18 8h28v18a14 14 0 0 1-28 0z" fill="url(#zy)" stroke="#d98a12" stroke-width="2.5"/><path d="M18 12H8q0 14 12 16M46 12h10q0 14-12 16" stroke="#d98a12" stroke-width="3" fill="none"/><rect x="28" y="38" width="8" height="10" fill="#d98a12"/><rect x="18" y="48" width="28" height="8" rx="2" fill="#a96a0c"/>`)],
 ['rose',hs(`<path d="M32 30v28" stroke="#22a05a" stroke-width="4"/><path d="M32 46q-12-2-14-10 10 0 14 10zM32 50q10-2 12-9-9 0-12 9z" fill="#22c55e"/><circle cx="32" cy="20" r="14" fill="#e11d48"/><path d="M26 20a6 6 0 1 1 8 5M32 12q8 2 8 9" stroke="#9f1239" stroke-width="2.4" fill="none" stroke-linecap="round"/>`)],
 ['h100',hs(`<text x="32" y="38" text-anchor="middle" font-size="26" font-weight="800" fill="#ef2d56" stroke="#7a0f26" stroke-width="1.2" font-family="NA,sans-serif">100</text><path d="M8 46h48M12 52h40" stroke="#ef2d56" stroke-width="3.5" stroke-linecap="round"/>`)],
 ['pop',hs(`<path d="M10 58L24 22l18 18z" fill="#fbbf24" stroke="#d98a12" stroke-width="2" stroke-linejoin="round"/><path d="M28 12l2 7M46 24l7-2M40 6v7M52 38l6 3" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/><circle cx="48" cy="12" r="3" fill="#f472b6"/><circle cx="56" cy="30" r="2.5" fill="#4ade80"/><circle cx="34" cy="8" r="2.5" fill="#a855f7"/>`)],
 ['spark',hs(`<path d="M28 6l5 17 17 5-17 5-5 17-5-17-17-5 17-5z" fill="#fde047" stroke="#d98a12" stroke-width="2" stroke-linejoin="round"/><path d="M50 36l2.500 7 7 2.500-7 2.500-2.500 7-2.500-7-7-2.500 7-2.500z" fill="#fff3a0"/>`)]
];
const AR=(txt,col,bg)=>hs(`<rect x="3" y="14" width="58" height="36" rx="10" fill="${bg}" stroke="#fff" stroke-width="2.500"/><text x="32" y="38" text-anchor="middle" font-size="${txt.length>4?15:19}" font-weight="800" fill="${col}" font-family="NA,sans-serif">${txt}</text>`);
const PF=[
 ['goal',AR('هدف!','#fff','#16a34a')],
 ['yc',hs(`<rect x="16" y="6" width="32" height="46" rx="5" fill="#facc15" stroke="#a16207" stroke-width="2.500" transform="rotate(-8 32 30)"/>`)],
 ['rc',hs(`<rect x="16" y="6" width="32" height="46" rx="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="2.500" transform="rotate(8 32 30)"/>`)],
 ['ball',hs(`<circle cx="32" cy="32" r="26" fill="#fff" stroke="#1f2937" stroke-width="2.500"/><path d="M32 18l10 7-4 12H26l-4-12z" fill="#1f2937"/><path d="M32 18V8M42 25l10-4M38 37l6 10M26 37l-6 10M22 25L12 21" stroke="#1f2937" stroke-width="2.500"/>`)],
 ['whistle',hs(`<circle cx="22" cy="38" r="15" fill="#9ca3af" stroke="#4b5563" stroke-width="2.500"/><circle cx="22" cy="38" r="6" fill="#1f2937"/><path d="M30 26h26v10H34z" fill="#9ca3af" stroke="#4b5563" stroke-width="2.500" stroke-linejoin="round"/>`)],
 ['cup',hs(`<path d="M18 8h28v18a14 14 0 0 1-28 0z" fill="url(#zy)" stroke="#d98a12" stroke-width="2.500"/><rect x="28" y="38" width="8" height="10" fill="#d98a12"/><rect x="18" y="48" width="28" height="8" rx="2" fill="#a96a0c"/><circle cx="32" cy="22" r="6" fill="#fff" opacity=".85"/>`)],
 ['var',AR('VAR','#fde047','#1e1b4b')],
 ['win',AR('فوز','#fff','#7c3aed')]
];
const REACT=['laugh','heart','fire','party','sunglasses','surprised','unamused','kiss','hearteyes','clap','savoring','blowkiss','hookah'];
const RTILE=id=>`<img src="https://farag22.github.io/zaat-live-assets/art/react/poster/${id}.png?v=2" alt="" aria-hidden="true" width="34" height="34" loading="lazy" decoding="async">`;
const PACKS=[['x','تفاعلات',REACT.map(id=>[id,RTILE(id)])],['w','وجوه',E.map((t,i)=>['w'+i,face('w',t)])],['c','قطة',E.map((t,i)=>['c'+i,face('c',t)])],['d','بطة',E.map((t,i)=>['d'+i,face('d',t)])],['g','بنت',E.map((t,i)=>['g'+i,face('g',t)])],['h','قلوب',PH.map((x,i)=>['h'+i,x[1]])],['f','كورة',PF.map((x,i)=>['f'+i,x[1]])]];
const ART={};PACKS.forEach(p=>p[2].forEach(s=>ART[s[0]]=s[1]));
window.ZSTK={PACKS,ART};
window.zlStickerSheet=function(sock){
 const old=document.querySelector('.stksh');if(old){old.remove();return}
 // v598: the sheet offers the reaction set only. The sticker packs above stay in the code
 // untouched (art, ids and server-side handling), so this is a reversible UI change, not a deletion.
 const RX=PACKS[0];
 const sh=document.createElement('div');sh.className='sheet stksh';
 const render=()=>{sh.innerHTML=`<div class="sbox stkbox"><div class="stkgrid rgrid">${RX[2].map(s=>`<button class="stkx" data-id="${s[0]}">${s[1]}</button>`).join('')}</div></div>`;
  sh.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{sock.send(JSON.stringify({t:'react',id:b.dataset.id}));sh.remove()})};
 render();document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()}};
window.reactTray=function(sock){window.zlStickerSheet(sock)};
const oldShow=window.showReact;
window.showReact=function(m){if(REACT.indexOf(m.id)>=0){const el0=document.querySelector('.seat[data-uid="'+m.uid+'"]');if(!el0)return;
 el0.querySelectorAll('.seatstk').forEach(e=>e.remove());el0.classList.add('stkon');
 const d0=document.createElement('div');d0.className='seatstk';const im=document.createElement('img');im.alt='';im.setAttribute('aria-hidden','true');im.src='https://farag22.github.io/zaat-live-assets/art/react/'+m.id+'.webp?v=2';d0.appendChild(im);el0.appendChild(d0);
 clearTimeout(el0._stkT);el0._stkT=setTimeout(()=>{d0.remove();el0.classList.remove('stkon')},2600);return}
 const a=ART[m.id];if(!a)return oldShow&&oldShow(m);
 const el=document.querySelector('.seat[data-uid="'+m.uid+'"]');if(!el)return;
 el.querySelectorAll('.seatstk').forEach(e=>e.remove());el.classList.add('stkon');
 const d=document.createElement('div');d.className='seatstk';d.innerHTML=a;el.appendChild(d);
 clearTimeout(el._stkT);el._stkT=setTimeout(()=>{d.remove();el.classList.remove('stkon')},2600)};
})();
