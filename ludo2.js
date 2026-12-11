// ---- Ludo polish: SVG dice, glossy pawns, framed board, avatars ----
const PIPS={1:[[50,50]],2:[[28,28],[72,72]],3:[[28,28],[50,50],[72,72]],4:[[28,28],[72,28],[28,72],[72,72]],5:[[28,28],[72,28],[50,50],[28,72],[72,72]],6:[[28,24],[72,24],[28,50],[72,50],[28,76],[72,76]]};
const diceSVG=n=>`<svg viewBox="0 0 100 100" class="dsv"><rect x="4" y="4" width="92" height="92" rx="20" fill="#fff" stroke="#c4b5fd" stroke-width="4"/>${(PIPS[n]||[]).map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8.500" fill="#1d1450"/>`).join('')}</svg>`;
const diceIcon='<svg viewBox="0 0 24 24" class="dic"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="8.500" cy="8.500" r="1.500" fill="currentColor"/><circle cx="15.500" cy="15.500" r="1.500" fill="currentColor"/><circle cx="12" cy="12" r="1.500" fill="currentColor"/></svg>';
(function(){const orl=window.renderLudo;window.renderLudo=function(g){orl.apply(this,arguments);const o=document.getElementById('ludo');if(!o||!g)return;
 const t=o.querySelector('.top b');if(t)t.innerHTML=diceIcon+' لودو';
 const d=o.querySelector('.dice');if(d){d.innerHTML=g.lastRoll?diceSVG(g.lastRoll):diceSVG(0).replace(/<circle[^>]*>/g,'');d.classList.toggle('rolled',!!g.lastRoll)}
 const lr=o.querySelector('#lr');if(lr)lr.innerHTML=diceIcon+' ارمِ النرد';
 const gt=o.querySelector('.gtxt');if(gt)gt.innerHTML=gt.innerHTML.trim()+'<br><span class="trf"><svg viewBox="0 0 64 64" width="56"><path d="M16 8h32v12c0 10-7 18-16 18S16 30 16 20z" fill="#fbbf24"/><rect x="26" y="38" width="12" height="10" fill="#f59e0b"/><rect x="18" y="48" width="28" height="8" rx="3" fill="#b45309"/></svg></span>';
 o.querySelectorAll('.chips .chip').forEach((c,i)=>{const p=g.players[i];if(p&&!c.querySelector('.cav'))c.insertAdjacentHTML('afterbegin',`<span class="cav">${av(p.uid,22)}</span>`)});
 const lj=o.querySelector('#lj');const jb=[...o.querySelectorAll('.muted')].find(x=>x.textContent.includes('بانتظار'));if(jb)jb.insertAdjacentHTML('beforebegin','<div class="lobbyd">'+diceSVG(6)+'</div>')}})();
