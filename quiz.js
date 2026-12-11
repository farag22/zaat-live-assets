// ---- group trivia quiz: original questions, fixed test-coin prize, no gambling ----
(function(){
let QZ=null,qt=null;
const wrap=()=>{const og=window.gamesSheet;if(!og)return setTimeout(wrap,100);return; // Farag 2026-12-03: games menu keeps only rocket/cat/slot — quiz button hidden (code kept)
 window.gamesSheet=function(getSt,sock){og(getSt,sock);const g=[...document.querySelectorAll('.sheet .fggrid')].pop();if(!g)return;
 const b=document.createElement('button');b.className='fgc';b.innerHTML=`<i class="fgt hot">جديد</i><svg viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#4c1d95"/><circle cx="32" cy="26" r="13" fill="none" stroke="#c4b5fd" stroke-width="5"/><path d="M27 23a5.5 5.5 0 119 4.5c-2 1.5-4 2-4 5" fill="none" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="42" r="3" fill="#fbbf24"/><rect x="14" y="50" width="36" height="6" rx="3" fill="#8b5cf6"/></svg><b>أسئلة جماعية</b>`;
 g.appendChild(b);b.onclick=()=>{const sh=b.closest('.sheet');if(sh)sh.remove();sock.send(JSON.stringify({t:'quiz_start'}));toast('بدأ سؤال جماعي، أسرع إجابة صحيحة تربح 50 عملة')}};
 wrap._done=true};
wrap();
const card=()=>{const sd=document.getElementById('seats');if(!sd)return null;let d=document.getElementById('qzb');if(!d){d=document.createElement('div');d.id='qzb';sd.parentNode.insertBefore(d,sd.nextSibling)}return d};
window.quizMsg=function(m){
 if(m.t==='quiz'){QZ=m;const d=card();if(!d)return;
  d.innerHTML=`<div class="qzx"><div class="qzh"><b>سؤال جماعي · أسرع إجابة تربح 50 عملة</b><span class="qzt" id="qzt">30</span></div><div class="qzq">${esc(m.q)}</div><div class="qzg">${m.opts.map((o,i)=>`<button class="qzo" data-i="${i}">${esc(o)}</button>`).join('')}</div></div>`;
  d.querySelectorAll('.qzo').forEach(b=>b.onclick=()=>{b.classList.add('pk');ws.send(JSON.stringify({t:'quiz_a',i:+b.dataset.i}))});
  clearInterval(qt);qt=setInterval(()=>{const r=Math.max(0,Math.ceil((m.end-Date.now())/1000));const e=document.getElementById('qzt');if(e)e.textContent=r;if(r<=0)clearInterval(qt)},500)}
 else if(m.t==='quiz_end'){clearInterval(qt);const d=document.getElementById('qzb');if(!d)return;const ansTxt=QZ&&QZ.opts?QZ.opts[m.ans]:'';
  d.innerHTML=`<div class="qzx"><div class="qzw">${m.winner?`<svg viewBox="0 0 48 48" style="width:26px;height:26px"><path d="M14 6h20v12c0 8-4 12-10 12S14 26 14 18z" fill="#fbbf24" stroke="#b45309" stroke-width="2"/><path d="M14 10H6c0 8 3 11 8 12M34 10h8c0 8-3 11-8 12" fill="none" stroke="#fbbf24" stroke-width="3"/><rect x="20" y="32" width="8" height="6" fill="#d97706"/><rect x="15" y="38" width="18" height="5" rx="2" fill="#fbbf24"/></svg> <b>${esc(m.winner)}</b> أجاب صحيحاً وربح ${m.prize} عملة`:'انتهى الوقت بدون إجابة صحيحة'}</div><div class="qza">الإجابة الصحيحة: <b>${esc(ansTxt)}</b></div></div>`;
  if(m.winnerId===(me&&me.id)){api('me').then(u=>syncCoins(u.coins)).catch(()=>{})}
  setTimeout(()=>{const d2=document.getElementById('qzb');if(d2)d2.remove();QZ=null},6000)}
 else if(m.t==='quiz_wrong'){toast('إجابة خاطئة');const d=document.getElementById('qzb');if(d){const b=d.querySelector('.qzo.pk');if(b){b.classList.remove('pk');b.classList.add('wr');b.disabled=true}}}}})();
