/* Visual-only mic combo strip.
   Draws the panel's own approved strip for the gift send that is already live. It never contacts the
   server for a quote, never submits a batch and never sends anything itself: one press stays the
   panel's own ws {t:'gift'}, one press one send.

   The strip is the panel's own node (#micComboStrip, the .zlcv root with the strip and the Go wrap
   inside it) and it keeps the panel's own CSS: right:10px, top:52%, width 252, the zlcv-open arrival
   slide, the Go wrap at bottom:114px. Nothing about its look or position is overridden here.

   The only thing this shim does to it is move that root out of the gift sheet and into a fixed host,
   because the sheet fades to opacity 0 on suspend and would take the strip and the Go with it. The
   panel still owns the lifetime: show() with until = now + WINDOW_MS suspends the sheet, and the
   panel's own clean() removes the root (wherever it now lives) and brings the sheet back.

   Combo ring (visual only): a gold ring drawn around the Go for the same window the strip already
   lives for. It shows the active window; it never gates a send. The Go keeps sending exactly as it
   did, one press one send, for as long as the ring has anything left.

   Approved mockup (Dec 18): the first press fills the ring and the whole button grows 6% and STAYS
   grown while the ring drains, then returns to its own size the moment the ring is empty. Ring
   geometry from the mockup: radius 50, stroke 6.5 (was 48.5 / 7). */
(()=>{

 // The combo window the strip lives for, and the length of one full ring.
 // 3000 before this change; the ring is the same window, so it is one constant.
 const WINDOW_MS=3000;

 const painters=new WeakMap();
 const nameOf=id=>{try{return ((window.__st&&window.__st.users)||[]).find(u=>u.id===id)?.name||''}catch(e){return ''}};
 const giftName=ctx=>{try{return (ctx&&ctx.g&&ctx.g.name)||''}catch(e){return ''}};

 let host=null, sent=0, windowEnd=0;
 let sendFn=null, lastIds=null, lastCtx=null;

 const hostOf=()=>{
  if(host&&host.isConnected)return host;
  host=document.createElement('div');
  host.id='zlcv-host';
  host.setAttribute('style','position:fixed!important;inset:0!important;pointer-events:none!important;z-index:2147483000!important');
  document.body.appendChild(host);
  return host;
 };
 const adopt=()=>{ // keep the panel's own root outside the fading sheet, once per root
  try{
   const root=document.getElementById('micComboStrip');
   if(!root)return;
   const h=hostOf();
   if(root.parentElement!==h)h.appendChild(root);
  }catch(e){}
 };

 // ---------------------------------------------------------------- ring
 const NS='http://www.w3.org/2000/svg';
 const RING_R=50, RING_SW=6.5, RING_BOX=108, RING_C=2*Math.PI*RING_R;

 let ringSvg=null, ringArc=null, ringRaf=0;

 const ringCss=()=>{
  if(document.getElementById('zlcv-ring-css'))return;
  const st=document.createElement('style');
  st.id='zlcv-ring-css';
  st.textContent=[
   '#micComboStrip .zlcv-ring{position:absolute;left:-2px;top:-2px;width:'+RING_BOX+'px;height:'+RING_BOX+'px;overflow:visible;pointer-events:none}',
   '#micComboStrip .zlcv-ring-track{fill:none;stroke:#4a3118;stroke-width:'+RING_SW+';opacity:.92}',
   '#micComboStrip .zlcv-ring-arc{fill:none;stroke:url(#zlcvRingG);stroke-width:'+RING_SW+';stroke-linecap:round;filter:drop-shadow(0 0 4px rgba(255,184,74,.6))}',
   '#micComboStrip .zlcv-go-wrap{transition:transform .18s ease-out}',
   /* grown for the whole ring window, back to its own size when the ring is empty */
   '#micComboStrip .zlcv-go-wrap.zlcv-on{transform:translateX(-50%) scale(1.06)}',
   '@media (prefers-reduced-motion:reduce){#micComboStrip .zlcv-go-wrap{transition:none}}'
  ].join('');
  document.head.appendChild(st);
 };

 const ringOf=()=>{
  const wrap=document.querySelector('#micComboStrip .zlcv-go-wrap');
  if(!wrap)return null;
  if(ringSvg&&ringSvg.isConnected&&ringSvg.parentElement===wrap)return wrap;
  ringCss();
  if(ringSvg)ringSvg.remove();
  const svg=document.createElementNS(NS,'svg');
  svg.setAttribute('class','zlcv-ring');
  svg.setAttribute('viewBox','0 0 '+RING_BOX+' '+RING_BOX);
  svg.setAttribute('aria-hidden','true');
  const mid=RING_BOX/2;
  const defs=document.createElementNS(NS,'defs');
  const grad=document.createElementNS(NS,'linearGradient');
  grad.setAttribute('id','zlcvRingG');
  grad.setAttribute('x1','0');grad.setAttribute('y1','0');
  grad.setAttribute('x2','1');grad.setAttribute('y2','1');
  [['0','#ffe9b8'],['.45','#f2b64f'],['1','#c9862b']].forEach(([o,c])=>{
   const s=document.createElementNS(NS,'stop');
   s.setAttribute('offset',o);s.setAttribute('stop-color',c);
   grad.appendChild(s);
  });
  defs.appendChild(grad);
  const track=document.createElementNS(NS,'circle');
  track.setAttribute('class','zlcv-ring-track');
  track.setAttribute('cx',String(mid));track.setAttribute('cy',String(mid));track.setAttribute('r',String(RING_R));
  const arc=document.createElementNS(NS,'circle');
  arc.setAttribute('class','zlcv-ring-arc');
  arc.setAttribute('cx',String(mid));arc.setAttribute('cy',String(mid));arc.setAttribute('r',String(RING_R));
  arc.setAttribute('transform','rotate(-90 '+mid+' '+mid+')');
  arc.setAttribute('stroke-dasharray',String(RING_C));
  arc.setAttribute('stroke-dashoffset','0');
  svg.appendChild(defs);svg.appendChild(track);svg.appendChild(arc);
  wrap.insertBefore(svg,wrap.firstChild);
  ringSvg=svg;ringArc=arc;
  return wrap;
 };

 // The button and its ring grow once, on the press that starts the window, and stay grown until the
 // ring runs out (approved mockup, Dec 18). Nothing here gates a send.
 // No gold Go on screen (a gift the panel does not offer as a combo) means no ring either: an empty
 // ring around nothing is what Farag saw on his phone.
 const goShown=()=>{try{const b=document.querySelector('#micComboStrip .zlcv-go');return !!b&&getComputedStyle(b).display!=='none'}catch(e){return false}};
 const grow=()=>{try{if(!goShown())return;const wrap=ringOf();if(wrap)wrap.classList.add('zlcv-on')}catch(e){}};
 const shrink=()=>{try{const wrap=document.querySelector('#micComboStrip .zlcv-go-wrap');if(wrap)wrap.classList.remove('zlcv-on')}catch(e){}};

 const drain=(end)=>{
  try{
   if(!goShown()){if(ringSvg)ringSvg.remove();ringSvg=null;ringArc=null;return}
   const wrap=ringOf();
   if(!wrap||!ringArc)return;
   cancelAnimationFrame(ringRaf);
   const arc=ringArc, C=RING_C;
   const tick=()=>{
    try{
     const left=Math.max(0,end-performance.now());
     const p=Math.min(1,left/WINDOW_MS);
     arc.setAttribute('stroke-dashoffset',String(C*(1-p)));
     if(left>0)ringRaf=requestAnimationFrame(tick);
     else shrink(); // ring empty: the button returns to its own size
    }catch(e){}
   };
   arc.setAttribute('stroke-dashoffset','0');
   ringRaf=requestAnimationFrame(tick);
  }catch(e){}
 };

 // One place that paints the strip for one send: same display the panel already gets, with the
 // window the ring counts down. Every send (the panel's send button or the Go) starts a full ring.
 const push=(sh,ctx,count)=>{
  try{
   const paint=painters.get(sh);if(!paint)return false;
   const ids=((ctx.recipients&&ctx.recipients())||[]).filter(x=>x!=null);
   if(!ids.length)return false;
   lastIds=ids.slice();
   const one=ids.length===1;
   const until=performance.now()+WINDOW_MS;
   windowEnd=until;
   const shown=paint.show({mode:one?'single':'mic-only',gift:ctx.sel,title:giftName(ctx),recipient:one?nameOf(ids[0]):'',ids:ids.slice(),count:count,until:until});
   if(shown===false)return false;
   adopt();grow();drain(until);
   return true;
  }catch(e){return false}
 };

 const bump=()=>{const now=performance.now();sent = now>windowEnd ? 1 : sent+1;return sent;};

 window.micCombo={
  adapter(sh){return {
   connect(api){try{painters.set(sh,api)}catch(e){}},
   onGo(){ // every press counts: no time lock, one press one send
    try{if(typeof sendFn==='function'&&Array.isArray(lastIds)&&lastIds.length)sendFn(lastIds.slice())}catch(e){}
    try{if(lastCtx)push(sh,lastCtx,bump())}catch(e){}
   }
  };},

  mount(sh,ctx){
   try{
    sendFn=(ctx&&typeof ctx.go==='function')?ctx.go:null;
    lastCtx=ctx||null;
    const btn=sh.querySelector('[data-mic-send]')||sh.querySelector('#sg');
    if(!btn||btn.dataset.zlVis==='1')return;
    btn.dataset.zlVis='1';
    btn.addEventListener('click',()=>{
     const count=bump();
     setTimeout(()=>{try{push(sh,ctx,count)}catch(e){}},0);
    });
   }catch(e){}
  },

  packet(){return false;}
 };
})();
