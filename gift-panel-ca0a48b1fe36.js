// ---- gift art, gift panel, quantity, lucky + football ----
(function(){
const G=(id,a,b,v)=>`<linearGradient id="${id}" x1="${v?0:0}" y1="0" x2="${v?0:1}" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const D=s=>`<defs>${s}</defs>`;
GART.balloon=D(G('b1','#f9a8d4','#be185d')+G('b2','#93c5fd','#1d4ed8')+G('b3','#fde68a','#d97706'))+`<path d="M32 58c-1-8 3-12 0-20M20 56c0-8 6-10 6-16M44 56c0-8-6-10-6-16" fill="none" stroke="#e2e8f0" stroke-width="1.6"/><ellipse cx="32" cy="22" rx="12" ry="15" fill="url(#b1)"/><ellipse cx="17" cy="30" rx="9" ry="12" fill="url(#b2)"/><ellipse cx="47" cy="30" rx="9" ry="12" fill="url(#b3)"/><ellipse cx="28" cy="16" rx="3" ry="5" fill="#fff" opacity=".5"/>`;
GART.cake=D(G('k1','#fbcfe8','#ec4899')+G('k2','#fde68a','#f59e0b'))+`<rect x="10" y="34" width="44" height="20" rx="5" fill="url(#k2)"/><rect x="14" y="22" width="36" height="16" rx="5" fill="url(#k1)"/><path d="M14 30q4 6 8 0t8 0 8 0 8 0 6 0" fill="#fff" opacity=".8"/><rect x="30" y="10" width="4" height="12" rx="2" fill="#60a5fa"/><path d="M32 3c3 3 3 6 0 7-3-1-3-4 0-7z" fill="#fbbf24"/>`;
GART.box=D(G('x1','#a78bfa','#6d28d9'))+`<rect x="9" y="26" width="46" height="30" rx="4" fill="url(#x1)"/><rect x="6" y="20" width="52" height="11" rx="3" fill="#8b5cf6"/><rect x="28" y="20" width="8" height="36" fill="#fde68a"/><path d="M32 20c-8-12-18-6-12 0M32 20c8-12 18-6 12 0" fill="none" stroke="#fde68a" stroke-width="4" stroke-linecap="round"/>`;
GART.firework=`<g stroke-linecap="round" stroke-width="3.5"><path d="M32 6v12M32 46v12M6 32h12M46 32h12M14 14l8 8M42 42l8 8M50 14l-8 8M22 42l-8 8" stroke="#fbbf24"/><path d="M32 22v6M32 36v6M22 32h6M36 32h6" stroke="#f472b6"/></g><circle cx="32" cy="32" r="4" fill="#fff"/><g fill="#22d3ee"><circle cx="10" cy="10" r="2.5"/><circle cx="54" cy="12" r="2.5"/><circle cx="54" cy="54" r="2.5"/><circle cx="9" cy="54" r="2.5"/></g>`;
GART.ring=D(G('r1','#fde68a','#b45309')+G('r2','#e0f2fe','#38bdf8'))+`<circle cx="32" cy="40" r="16" fill="none" stroke="url(#r1)" stroke-width="7"/><path d="M24 20l5-8h6l5 8-8 10z" fill="url(#r2)" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/><path d="M24 20h16M32 30l-3-18M32 30l3-18" stroke="#fff" stroke-opacity=".7" fill="none"/>`;
GART.ball=`<circle cx="32" cy="32" r="24" fill="#fff" stroke="#1e293b" stroke-width="2.5"/><path d="M32 20l11 8-4 13H25l-4-13z" fill="#1e293b"/><path d="M32 20V8M43 28l12-4M39 41l7 10M25 41l-7 10M21 28L9 24" stroke="#1e293b" stroke-width="2.5" fill="none"/><ellipse cx="24" cy="18" rx="5" ry="3" fill="#fff" opacity=".6"/>`;
GART.whistle=D(G('w1','#fde68a','#f59e0b'))+`<circle cx="22" cy="38" r="15" fill="url(#w1)" stroke="#b45309" stroke-width="2"/><path d="M30 28L58 22v12L34 40z" fill="url(#w1)" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/><circle cx="22" cy="38" r="6" fill="#7c2d12"/><circle cx="46" cy="18" r="3" fill="#fff" opacity=".6"/>`;
GART.boots=D(G('s1','#fde68a','#d97706'))+`<path d="M10 14h16l2 18c6 2 12 4 22 8 6 2 6 10 0 10H10z" fill="url(#s1)" stroke="#92400e" stroke-width="2" stroke-linejoin="round"/><path d="M14 52v6M24 52v6M34 52v6M44 52v6" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M14 22h8M15 28h9" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>`;
GART.cup=D(G('p1','#fff3b0','#d97706'))+`<path d="M18 8h28v18c0 10-6 16-14 16s-14-6-14-16z" fill="url(#p1)" stroke="#b45309" stroke-width="2"/><path d="M18 14H8c0 10 4 14 11 15M46 14h10c0 10-4 14-11 15" fill="none" stroke="#f59e0b" stroke-width="3"/><rect x="28" y="42" width="8" height="8" fill="#d97706"/><rect x="18" y="50" width="28" height="8" rx="3" fill="url(#p1)" stroke="#b45309" stroke-width="2"/><path d="M26 14v14" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>`;
GART.stadium=D(G('t1','#4ade80','#15803d'))+`<ellipse cx="32" cy="38" rx="28" ry="16" fill="#334155"/><ellipse cx="32" cy="36" rx="22" ry="11" fill="url(#t1)"/><path d="M32 25v22M10 36h44" stroke="#fff" stroke-width="1.5" opacity=".7"/><circle cx="32" cy="36" r="5" fill="none" stroke="#fff" stroke-width="1.5"/><path d="M4 38V28M60 38V28M12 22v-8M52 22v-8" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/><circle cx="12" cy="12" r="3" fill="#fde68a"/><circle cx="52" cy="12" r="3" fill="#fde68a"/>`;
const flag=(a,b,c,x='')=>`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><g><rect x="14" y="10" width="40" height="11" fill="${a}"/><rect x="14" y="21" width="40" height="11" fill="${b}"/><rect x="14" y="32" width="40" height="11" fill="${c}"/>${x}</g><rect x="14" y="10" width="40" height="33" fill="none" stroke="#0003"/>`;
GART.c_eg=flag('#ce1126','#fff','#111','<circle cx="34" cy="26.5" r="4" fill="#c09300"/>');
GART.c_ae=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="14" y="10" width="40" height="11" fill="#00732f"/><rect x="14" y="21" width="40" height="11" fill="#fff"/><rect x="14" y="32" width="40" height="11" fill="#111"/><rect x="14" y="10" width="11" height="33" fill="#ce1126"/>`;
GART.c_ma=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="14" y="10" width="40" height="33" fill="#c1272d"/><path d="M34 18l3 9-8-5.500h10L31 27z" fill="none" stroke="#006233" stroke-width="2" stroke-linejoin="round"/>`;
GART.c_jo=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="14" y="10" width="40" height="11" fill="#111"/><rect x="14" y="21" width="40" height="11" fill="#fff"/><rect x="14" y="32" width="40" height="11" fill="#007a3d"/><path d="M14 10l20 16.500L14 43z" fill="#ce1126"/><path d="M20 26.500l1.500 1.500" stroke="#fff" stroke-width="2"/>`;
GART.c_sa=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="14" y="10" width="40" height="33" fill="#006c35"/><rect x="14" y="10" width="40" height="33" fill="none" stroke="#0003"/><path d="M34 22c-4-2-8 0-9 4 3-1 5 0 6 2-3 0-5 2-5 5 2-2 4-2 6-1v6h2v-6c2-1 4-1 6 1 0-3-2-5-5-5 1-2 3-3 6-2-1-4-5-6-9-4z" fill="#fff"/><path d="M20 40q14 6 28 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`;
GART.c_dz=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="14" y="10" width="20" height="33" fill="#006233"/><rect x="34" y="10" width="20" height="33" fill="#fff"/><path d="M36 22a8 8 0 100 12 6.5 6.5 0 110-12z" fill="#d21034"/><path d="M39 24.5l1.2 2.4 2.6.2-2 1.8.6 2.6-2.4-1.4-2.4 1.4.6-2.6-2-1.8 2.6-.2z" fill="#d21034"/>`;
GART.c_ps=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="14" y="10" width="40" height="11" fill="#000"/><rect x="14" y="21" width="40" height="11" fill="#fff"/><rect x="14" y="32" width="40" height="11" fill="#007a3d"/><path d="M14 10l16 16.5L14 43z" fill="#ce1126"/>`;
GART.c_sd=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="14" y="10" width="40" height="11" fill="#d21034"/><rect x="14" y="21" width="40" height="11" fill="#fff"/><rect x="14" y="32" width="40" height="11" fill="#000"/><path d="M14 10l16 16.5L14 43z" fill="#007229"/>`;
GART.c_tn=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="14" y="10" width="40" height="33" fill="#e70013"/><circle cx="34" cy="26" r="9" fill="#fff"/><path d="M34 20a6.5 6.5 0 100 12 5.2 5.2 0 110-12z" fill="#e70013"/><path d="M36.5 22.5l1 2 2.2.2-1.7 1.5.5 2.2-2-1.2-2 1.2.5-2.2-1.7-1.5 2.2-.2z" fill="#e70013"/>`;
GART.c_lb=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="14" y="10" width="40" height="9" fill="#ed1c24"/><rect x="14" y="19" width="40" height="15" fill="#fff"/><rect x="14" y="34" width="40" height="9" fill="#ed1c24"/><path d="M34 20l3 4h-2l3 4h-2l2 3h-8l2-3h-2l3-4h-2z" fill="#00a651"/>`;
GART.c_ye=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="14" y="10" width="40" height="11" fill="#ce1126"/><rect x="14" y="21" width="40" height="11" fill="#fff"/><rect x="14" y="32" width="40" height="11" fill="#000"/>`;
GART.c_om=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="22" y="10" width="32" height="11" fill="#fff"/><rect x="22" y="21" width="32" height="11" fill="#ef3340"/><rect x="22" y="32" width="32" height="11" fill="#009639"/><rect x="14" y="10" width="8" height="33" fill="#ef3340"/><path d="M18 13v6m-2-4h4" stroke="#fff" stroke-width="1.4"/>`;
GART.c_bh=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="14" y="10" width="40" height="33" fill="#ce1126"/><path d="M14 10h10l8 5.5-8 5.5 8 5.5-8 5.5 8 5.5-8 5.5H14z" fill="#fff"/>`;
GART.c_ly=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="14" y="10" width="40" height="9" fill="#e70013"/><rect x="14" y="19" width="40" height="15" fill="#000"/><rect x="14" y="34" width="40" height="9" fill="#239e46"/><path d="M37 22.5a5.5 5.5 0 100 9 4.4 4.4 0 110-9z" fill="#fff"/><path d="M38.5 24.5l.8 1.6 1.8.2-1.4 1.2.4 1.8-1.6-1-1.6 1 .4-1.8-1.4-1.2 1.8-.2z" fill="#fff"/>`;
GART.c_iq=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="14" y="10" width="40" height="11" fill="#ce1126"/><rect x="14" y="21" width="40" height="11" fill="#fff"/><rect x="14" y="32" width="40" height="11" fill="#000"/><path d="M24 24.5h3v5h-3zM29 24.5h2v5h-2zM33 27h7v2.5h-7zM38 24.5h2V27h-2z" fill="#007a3d"/>`;
GART.c_kw=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="14" y="10" width="40" height="11" fill="#007a3d"/><rect x="14" y="21" width="40" height="11" fill="#fff"/><rect x="14" y="32" width="40" height="11" fill="#ce1126"/><path d="M14 10l14 11v11L14 43z" fill="#111"/><rect x="14" y="10" width="40" height="33" fill="none" stroke="#0003"/>`;
GART.c_qa=`<path d="M12 8v50" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/><rect x="14" y="10" width="40" height="33" fill="#8a1538"/><path d="M14 10h12l-5 2.062 5 2.063-5 2.062 5 2.063-5 2.062 5 2.063-5 2.062 5 2.063-5 2.062 5 2.063-5 2.062 5 2.063-5 2.062 5 2.063-5 2.062 5 2.063-5 2.062H14z" fill="#fff"/><rect x="14" y="10" width="40" height="33" fill="none" stroke="#0003"/>`;
GART.falcon=D(G('f1','#e7e5e4','#78716c')+G('f2','#fde68a','#b45309'))+`<path d="M32 8c8 0 13 6 13 14 0 4-1 7-3 9 8 2 13 9 13 18 0 10-9 15-23 15s-23-5-23-15c0-9 5-16 13-18-2-2-3-5-3-9 0-8 5-14 13-14z" fill="url(#f1)" stroke="#44403c" stroke-width="1.5"/><circle cx="27" cy="18" r="2.2" fill="#1c1917"/><circle cx="37" cy="18" r="2.2" fill="#1c1917"/><path d="M30 22h4l-2 4z" fill="url(#f2)"/><path d="M14 40c-6 2-9 6-9 11M50 40c6 2 9 6 9 11" stroke="url(#f1)" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M32 46v10M28 58h8" stroke="url(#f2)" stroke-width="3" stroke-linecap="round"/>`;
GART.lntr=D(G('ln1','#fbbf24','#b45309')+G('ln2','#fde68a','#f59e0b'))+`<path d="M32 6c1.5 2 1.5 3.5 0 5" stroke="url(#ln1)" stroke-width="2" fill="none"/><circle cx="32" cy="13" r="2" fill="url(#ln1)"/><path d="M24 20c0-4 3.5-7 8-7s8 3 8 7z" fill="url(#ln1)" stroke="#92400e" stroke-width="1"/><path d="M22 20h20v4H22z" fill="url(#ln2)" stroke="#92400e" stroke-width="1"/><path d="M20 24h24v6l-2 2H22l-2-2z" fill="url(#ln1)" stroke="#92400e" stroke-width="1"/><path d="M22 32h20v16l-3 4H25l-3-4z" fill="url(#ln2)" stroke="#92400e" stroke-width="1"/><path d="M25 34h4v12h-4zM30 34h4v12h-4zM35 34h4v12h-4z" fill="#fff7ed" opacity=".85"/><path d="M24 52h16v4H24z" fill="url(#ln1)" stroke="#92400e" stroke-width="1"/><circle cx="32" cy="40" r="2.5" fill="#fff" opacity=".9"/>`;
GART.trsr=D(G('tr1','#fbbf24','#92400e')+G('tr2','#fde68a','#d97706'))+`<path d="M12 26h40v22c0 4-3 6-6 6H18c-3 0-6-2-6-6z" fill="url(#tr1)" stroke="#78350f" stroke-width="1.5"/><path d="M12 26c0-8 9-14 20-14s20 6 20 14z" fill="url(#tr2)" stroke="#78350f" stroke-width="1.5"/><path d="M12 26h40v6H12z" fill="#78350f"/><rect x="28" y="28" width="8" height="10" rx="2" fill="url(#tr2)" stroke="#78350f"/><circle cx="32" cy="33" r="1.8" fill="#78350f"/><path d="M18 40l3-3 3 3-3 3zM43 40l3-3 3 3-3 3z" fill="#f87171"/><circle cx="26" cy="46" r="2.2" fill="#34d399"/><circle cx="38" cy="46" r="2.2" fill="#60a5fa"/>`;
GART.gcoin=D(G('gc1','#fde68a','#b45309'))+`<circle cx="32" cy="32" r="24" fill="url(#gc1)" stroke="#92400e" stroke-width="2"/><circle cx="32" cy="32" r="19" fill="none" stroke="#92400e" stroke-width="1.5" opacity=".6"/><path d="M32 22c2 3 6 3 8 1 1 3-1 6-3 7 3 1 5 4 4 7-3 1-6-1-7-3v6h-4v-6c-1 2-4 4-7 3-1-3 1-6 4-7-2-1-4-4-3-7 2 2 6 2 8-1z" fill="#92400e"/><path d="M32 40v6" stroke="#92400e" stroke-width="2" stroke-linecap="round"/><circle cx="32" cy="32" r="24" fill="none" stroke="#fff" stroke-width="1" opacity=".35"/>`;
GART.carpet=D(G('cp1','#b91c1c','#7c2d12')+G('cp2','#fbbf24','#d97706'))+`<path d="M8 22c8-6 40-6 48 0l-4 22c-10 5-30 5-40 0z" fill="url(#cp1)" stroke="url(#cp2)" stroke-width="2"/><path d="M14 24c7-4 29-4 36 0l-3 16c-8 4-22 4-30 0z" fill="none" stroke="url(#cp2)" stroke-width="1.5"/><path d="M32 26l4 6-4 6-4-6z" fill="url(#cp2)"/><path d="M8 22l-3-3M56 22l3-3M12 44l-2 4M52 44l2 4" stroke="url(#cp2)" stroke-width="2.5" stroke-linecap="round"/><circle cx="20" cy="30" r="1.5" fill="#fde68a"/><circle cx="44" cy="30" r="1.5" fill="#fde68a"/>`;
GART.watch=D(G('wa1','#fde68a','#b45309')+G('wa2','#10b981','#065f46'))+`<rect x="24" y="6" width="16" height="52" rx="6" fill="url(#wa1)" stroke="#92400e" stroke-width="1.5"/><circle cx="32" cy="32" r="16" fill="url(#wa2)" stroke="url(#wa1)" stroke-width="4"/><path d="M32 22v10l7 5" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M32 20v3M32 41v3M20 32h3M41 32h3" stroke="#fde68a" stroke-width="2" stroke-linecap="round"/><path d="M28 8l1 2M36 8l-1 2" stroke="#b45309" stroke-width="1.5"/>`;
GART.prfm=D(G('pf1','#c084fc','#6b21a8')+G('pf2','#fde68a','#b45309'))+`<path d="M26 18h12v8l6 8c3 4 4 7 4 11 0 10-7 16-16 16s-16-6-16-16c0-4 1-7 4-11l6-8z" fill="url(#pf1)" stroke="#4c1d95" stroke-width="2"/><path d="M24 16c0-2 2-3 4-3h8c2 0 4 1 4 3v3H24z" fill="url(#pf2)" stroke="#92400e" stroke-width="1.5"/><circle cx="32" cy="10" r="4" fill="url(#pf2)" stroke="#92400e" stroke-width="1.5"/><path d="M30 10l1-3h2l1 3" fill="#fde68a"/><path d="M26 26h12" stroke="url(#pf2)" stroke-width="3"/><path d="M24 40l4-6M36 46l5-7" stroke="#e9d5ff" stroke-width="2" stroke-linecap="round" opacity=".8"/><path d="M50 30l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#fde68a"/>`;
GART.shoe=D(G('h1','#fde68a','#b45309'))+`<path d="M18 12h10v14c0 10 3 16 4 16s4-6 4-16V12h10v14c0 16-6 26-14 26S18 42 18 26z" fill="none" stroke="url(#h1)" stroke-width="9" stroke-linejoin="round"/><g fill="url(#h1)"><rect x="16" y="8" width="14" height="8" rx="2"/><rect x="34" y="8" width="14" height="8" rx="2"/><circle cx="21" cy="30" r="2.5"/><circle cx="43" cy="30" r="2.5"/><circle cx="24" cy="42" r="2.5"/><circle cx="40" cy="42" r="2.5"/></g><path d="M32 20l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5z" fill="#10b981"/>`;
GART.teddy=D(G('t1','#d4a26a','#8b5a2b')+G('t2','#f87171','#b91c1c'))+`<g fill="url(#t1)" stroke="#6b4423" stroke-width="2"><circle cx="20" cy="14" r="6"/><circle cx="44" cy="14" r="6"/><circle cx="32" cy="26" r="15"/><ellipse cx="32" cy="50" rx="13" ry="11"/></g><circle cx="26" cy="24" r="2" fill="#3b2512"/><circle cx="38" cy="24" r="2" fill="#3b2512"/><ellipse cx="32" cy="30" rx="5" ry="4" fill="#e8c9a0"/><ellipse cx="32" cy="29" rx="2" ry="1.5" fill="#3b2512"/><path d="M32 47c-4-5-12-3-12 3 0 5 7 9 12 12 5-3 12-7 12-12 0-6-8-8-12-3z" fill="url(#t2)" stroke="#7f1d1d" stroke-width="1.5"/><path d="M28 42l-4-4M36 42l4-4" stroke="#fde68a" stroke-width="2.5" stroke-linecap="round"/>`;
GART.bqt=D(G('q1','#f87171','#b91c1c')+G('q2','#fde68a','#d97706'))+`<path d="M32 62c-10-8-18-14-18-24l8-2c2 8 5 12 10 16 5-4 8-8 10-16l8 2c0 10-8 16-18 24z" fill="#7f1d1d"/><path d="M32 58v6" stroke="url(#q2)" stroke-width="5" stroke-linecap="round"/><path d="M26 62q6 4 12 0l-2 6h-8z" fill="url(#q2)"/><g fill="url(#q1)" stroke="#7f1d1d" stroke-width="1.5"><circle cx="20" cy="26" r="8"/><circle cx="32" cy="18" r="9"/><circle cx="44" cy="26" r="8"/><circle cx="26" cy="36" r="7"/><circle cx="38" cy="36" r="7"/></g><g fill="#fecaca"><circle cx="20" cy="24" r="2.5"/><circle cx="32" cy="16" r="3"/><circle cx="44" cy="24" r="2.5"/></g><path d="M12 30q-4 2-4 6M52 30q4 2 4 6" stroke="#166534" stroke-width="2.5" fill="none" stroke-linecap="round"/><ellipse cx="14" cy="38" rx="3" ry="5" fill="#16a34a"/><ellipse cx="50" cy="38" rx="3" ry="5" fill="#16a34a"/>`;
GART.clover=D(G('l1','#86efac','#15803d'))+`<g fill="url(#l1)" stroke="#166534" stroke-width="1.5"><circle cx="24" cy="22" r="10"/><circle cx="40" cy="22" r="10"/><circle cx="24" cy="38" r="10"/><circle cx="40" cy="38" r="10"/></g><path d="M32 32q-2 16 6 24" fill="none" stroke="#166534" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="30" r="3" fill="#bbf7d0"/>`;
GART.lstar=D(G('y1','#fff3b0','#f59e0b'))+`<path d="M32 4l8.500 17.500 19 2.500-14 13 3.500 19L32 47.500 14.500 56l3.500-19-14-13 19-2.500z" fill="url(#y1)" stroke="#b45309" stroke-width="2" stroke-linejoin="round"/><path d="M32 14l4 9" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/>`;
GART.fb_lucky=GART.ball;GART.custom=GART.heart;
GART.v_jet=D(G('j1','#e0f2fe','#38bdf8')+G('j2','#a78bfa','#4c1d95'))+`<path d="M6 36l22-6 10-22h8l-4 22 14 2 8-6 4 2-6 10 6 10-4 2-8-6-14 2 4 22h-8l-10-22-22-6z" fill="url(#j1)" stroke="#0369a1" stroke-width="2" stroke-linejoin="round" transform="rotate(-20 32 32) scale(.9) translate(4 4)"/><circle cx="50" cy="20" r="3" fill="#fde68a"/>`;
GART.v_yacht=D(G('h1','#fff','#cbd5e1')+G('h2','#1e3a8a','#1e40af'))+`<path d="M4 40h56l-8 14H14z" fill="url(#h2)" stroke="#bfdbfe" stroke-width="2" stroke-linejoin="round"/><path d="M14 40V28h30l8 12z" fill="url(#h1)" stroke="#64748b" stroke-width="1.5"/><rect x="20" y="31" width="5" height="5" rx="1" fill="#38bdf8"/><rect x="29" y="31" width="5" height="5" rx="1" fill="#38bdf8"/><rect x="38" y="31" width="5" height="5" rx="1" fill="#38bdf8"/><path d="M28 28V12l12 16" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/><path d="M2 58q6-4 12 0t12 0 12 0 12 0 12 0" fill="none" stroke="#38bdf8" stroke-width="2.5"/>`;
GART.v_dragon=D(G('d1','#86efac','#047857')+G('d2','#fde68a','#ea580c'))+`<path d="M8 50c10-4 10-18 20-18s8 14 18 10c8-4 6-18-4-22" fill="none" stroke="url(#d1)" stroke-width="9" stroke-linecap="round"/><path d="M42 20l4-12 6 8z" fill="url(#d2)"/><circle cx="46" cy="18" r="3.500" fill="#fde68a"/><circle cx="46" cy="18" r="1.500" fill="#111"/><path d="M12 46l-6 8M22 36l-2-8M32 38l2 8" stroke="url(#d2)" stroke-width="3" stroke-linecap="round"/>`;
GART.v_planet=D(G('q1','#c4b5fd','#4c1d95'))+`<ellipse cx="32" cy="34" rx="30" ry="9" fill="none" stroke="#fbbf24" stroke-width="3" transform="rotate(-18 32 34)" opacity=".8"/><circle cx="32" cy="32" r="18" fill="url(#q1)"/><path d="M18 26q14 6 28-2M16 38q16 6 32 0" stroke="#fff" stroke-opacity=".35" stroke-width="3" fill="none"/><path d="M4 40q28 14 56-12" fill="none" stroke="#fbbf24" stroke-width="3" transform="rotate(-18 32 34)" stroke-linecap="round" clip-path="inset(50% 0 0 0)"/>`;
// ---- panel ----
const TABS=[['event','حدث'],['hot','رائج'],['football','كرة القدم'],['country','الدولة'],['luck','حظ'],['vip','VIP'],['custom','مخصص'],['split','قسمة']];
const FBT=[[250,500,'ball','هدية الحظ'],[10000,1000,'cup','هدية الحظ الكبرى']];
// Scoped gift-sheet presentation; the existing target and send paths below stay intact.
const giftZ=`<svg class="gift-z" viewBox="0 0 14 14" aria-hidden="true" focusable="false"><circle cx="7" cy="7" r="6.1" fill="none" stroke="currentColor" stroke-width="1.2"/><path fill="currentColor" d="M3.5 5.7 4.5 4h5.8L5.9 9.3h2.5l1.5-.8-.9 1.8H3.6l4.3-5.1H5.8ZM3.8 6.3l.7.7-.7.7-.7-.7Zm6.4-.8.7.7-.7.7-.7-.7Z"/></svg>`;
const giftMoney=(amount,id='')=>`<span class="gift-money" dir="ltr">${giftZ}<span${id?' id="'+id+'"':''}>${nf(amount)}</span></span>`;
function bindGiftRecipients(rail,more){
 const update=()=>{if(!more)return;const bounds=rail.getBoundingClientRect();const hidden=[...rail.children].filter(x=>x.getBoundingClientRect().right>bounds.right+1).length;more.hidden=!hidden;more.textContent='+'+hidden;};
 rail.addEventListener('scroll',update,{passive:true});
 if(more){more.onclick=()=>rail.scrollBy({left:Math.max(48,rail.clientWidth-48),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});requestAnimationFrame(update);}
 let moved=false;
 rail.addEventListener('pointerdown',e=>{
  moved=false;if(e.pointerType!=='mouse'||e.button!==0)return;
  const {clientX:x,pointerId:id}=e,left=rail.scrollLeft,stop=new AbortController();
  const opts={signal:stop.signal};
  window.addEventListener('pointermove',p=>{if(p.pointerId!==id)return;const delta=p.clientX-x;if(!moved&&Math.abs(delta)<6)return;moved=true;rail.classList.add('dragging');rail.scrollLeft=left-delta;},opts);
  const done=p=>{if(p.pointerId!==id)return;stop.abort();rail.classList.remove('dragging');};
  window.addEventListener('pointerup',done,opts);window.addEventListener('pointercancel',done,opts);
  window.addEventListener('blur',()=>{stop.abort();rail.classList.remove('dragging');},opts);
 });
 rail.addEventListener('dragstart',e=>e.preventDefault());
 rail.addEventListener('click',e=>{if(moved&&e.detail){e.preventDefault();e.stopImmediatePropagation();moved=false;}},true);
}
// Sender-side combo strip and Go visuals. Paints only from the server's own state; no transport here.
function paintComboStrip(sh,sender,selection,adapter){
 if(!adapter||typeof adapter.connect!=='function')return;
 if(!Number.isSafeInteger(+sender.id)||+sender.id<1)return;
 let root=null,timer,count=0,active=null,until=0;
 const clean=()=>{clearTimeout(timer);root?.remove();root=null;active=null;count=0;until=0;sh.classList.remove('zlcv-suspended');};
 const text=(q,value)=>{root.querySelector(q).textContent=String(value??'');};
 const key=x=>JSON.stringify([x?.mode,x?.gift,x?.recipient,Array.isArray(x?.ids)?x.ids:[]]);
 function show(display){
  if(!sh.isConnected||!['single','mic-only'].includes(display?.mode))return false;
  if(!display.gift||!(display.mode==='single'?display.recipient:Array.isArray(display.ids)&&display.ids.length))return false;
  if(active&&key(display)!==key(active))clean();
  active=display;
  if(!root){
   root=document.createElement('div');root.className='zlcv';root.id='micComboStrip';
   root.innerHTML=`<div class="zlcv-strip" dir="ltr"><div class="zlcv-count" aria-live="polite"></div><div class="zlcv-art" aria-hidden="true"></div><div class="zlcv-gift" dir="auto"></div><div class="zlcv-box" aria-hidden="true"><svg viewBox="0 0 48 48"><defs><linearGradient id="zlcBoxA" x2=".8" y2="1"><stop stop-color="#ff9fce"/><stop offset="1" stop-color="#982754"/></linearGradient><linearGradient id="zlcBoxB" x2=".5" y2="1"><stop stop-color="#d76b9b"/><stop offset="1" stop-color="#68173f"/></linearGradient><linearGradient id="zlcBoxR" x2="1" y2="1"><stop stop-color="#fff2a8"/><stop offset="1" stop-color="#e3a03c"/></linearGradient></defs><path d="M5 18 25 22 25 44 7 37Z" fill="url(#zlcBoxA)"/><path d="M25 22 43 15 41 34 25 44Z" fill="url(#zlcBoxB)"/><path d="M3 15 21 8 45 13 25 22Z" fill="#ffd2e8"/><path d="M3 15 25 22 25 28 3 21Z" fill="#e686b5"/><path d="M25 22 45 13 45 19 25 28Z" fill="#b54c83"/><path d="M13 18 32 10 37 11 18 20 18 41 13 39ZM32 19 32 40 36 38 36 17Z" fill="url(#zlcBoxR)"/><path d="M24 14C6 12 9 2 15 4c4 1 7 7 9 10zm0 0C25 2 34 0 36 4c1 4-5 7-12 10z" fill="none" stroke="#ffe19a" stroke-width="3.5" stroke-linejoin="round"/><circle cx="24" cy="14" r="2" fill="#fff2bb"/></svg></div><div class="zlcv-names" dir="rtl"><b class="zlcv-sender" dir="auto"></b><div class="zlcv-to"><span class="zlcv-prefix"></span><b class="zlcv-recipient" dir="auto"></b></div></div><div class="zlcv-avatar" aria-hidden="true">${av(+sender.id,43)}</div></div><div class="zlcv-go-wrap"><i aria-hidden="true"></i><i aria-hidden="true"></i><button type="button" class="zlcv-go" disabled><span>Go</span></button></div>`;
   sh.classList.add('zlcv-suspended');sh.append(root);
   root.querySelector('.zlcv-go').onclick=e=>{e.stopPropagation();if(!count||!active||performance.now()>=until)return;adapter.onGo?.();};
  }
  count=Number.isSafeInteger(display.count)&&display.count>0?display.count:0;until=Number.isFinite(display.until)?display.until:0;clearTimeout(timer);if(until>performance.now())timer=setTimeout(clean,until-performance.now());
  root.classList.toggle('zlcv-mics',display.mode==='mic-only');
  // The combo button is the approved gold Go for every gift, not only lucky ones (Farag, Dec 18:
  // "the combo button must look like the approved mockup"). The send path is goSend, unchanged:
  // same validation, same one press one send, same charge.
  const go=root.querySelector('.zlcv-go');go.style.display='';go.disabled=!count||performance.now()>=until||typeof adapter.onGo!=='function';
  root.querySelector('.zlcv-art').innerHTML=giftArt(display.gift,'zlcv-gift-thumb')||gsvg('box','zlcv-gift-thumb');
  text('.zlcv-count',count||'');text('.zlcv-gift',display.title);text('.zlcv-sender',sender.name);
  text('.zlcv-prefix',display.mode==='single'?'يرسل إلى':'');
  text('.zlcv-recipient',display.mode==='single'?display.recipient:'يرسل الكل المايكات');
  return true;
 }
 // This adapter is supplied only by the offline fixture. Never synthesize acceptance from a click.
 let confirmation=null;
 function confirmSingle(display,onOk){
  if(!sh.isConnected||!['single','mic-only'].includes(display?.mode))return false;
  if(display.mode==='single'&&(typeof display.recipient!=='string'||!display.recipient.trim()))return false;
  const sheet=sh.querySelector('.sbox');if(!sheet)return false;
  confirmation?.close();
  const modal=document.createElement('dialog');modal.className='zlcv-confirm';modal.dir='rtl';
  modal.setAttribute('aria-labelledby','zlcv-confirm-heading');
  modal.innerHTML=`<h2 id="zlcv-confirm-heading">تأكيد إرسال الهدية</h2><dl><dt>المستلم</dt><dd class="zlcv-confirm-recipient" dir="auto"></dd></dl><footer><button type="button" class="zlcv-confirm-cancel">إلغاء</button><button type="button" class="zlcv-confirm-action" disabled>تأكيد الإرسال</button></footer>`;
  modal.querySelector('dt').textContent=display.mode==='single'?'المستلم':'الجمهور';
  modal.querySelector('dd').textContent=display.mode==='single'?display.recipient:'كل المايكات';
  const okBtn=modal.querySelector('.zlcv-confirm-action');okBtn.disabled=false;
  okBtn.onclick=()=>{modal.close();try{onOk&&onOk()}catch(e){}};
  modal.addEventListener('close',()=>{modal.remove();if(confirmation===modal)confirmation=null;},{once:true});
  modal.querySelector('.zlcv-confirm-cancel').onclick=()=>modal.close();
  confirmation=modal;sh.append(modal);modal.showModal();return true;
 }
 // The fixture confirmation cannot commit or send; no product caller gets this adapter.
 adapter.connect({show,confirmSingle,reset:()=>{confirmation?.close();clean();},selection});
}
window.giftSheet=async function(getSt,sock,pre,visualFixture){const c=await cfg();try{me=await api('me')}catch{}const snapshot=state=>state?{users:(state.users||[]).map(u=>({...u})),seats:(state.seats||[]).map(seat=>({...seat}))}:null;let st=snapshot(getSt());let others=(st?.users||[]).filter(u=>+u.id!==+me.id);
 const seatsL=((st&&st.seats)||[]).filter(s=>s.uid&&s.uid!==me.id);
 const seatedOthers=()=>(((st&&st.seats)||[]).filter(s=>s.uid&&s.uid!==me.id).map(s=>+s.uid)).filter(id=>others.some(u=>+u.id===id));
 let selAll=false;const selS=new Set(pre?(+pre===+me.id?[me.id]:[pre]):(seatsL.length?[seatsL[0].uid]:[me.id]));
 const targets=()=>selAll?[...others.map(u=>u.id),me.id]:[...selS];
 let tab=window.__gtab||'hot',sel=null,qty=1,qopen=false,side='a',amt=100,fbamt=250;const vl=me.vip||0;let page=0,pend=0;const PS=()=>tab==='football'?4:8;
 const sh=document.createElement('div');sh.className='sheet gsheet gift-cinema';
 const person=(id,label,size,seat)=>`<button type="button" class="gift-person ${id===me.id?'own':''}" data-u="${id}" aria-pressed="${!selAll&&selS.has(id)&&!(micModeVisual&&implicitRecipient&&id===me.id)}" aria-checked="${!selAll&&selS.has(id)&&!(micModeVisual&&implicitRecipient&&id===me.id)}" aria-label="${esc(label)}${seat?'، مايك '+seat:''}"><span class="gift-face">${av(id,size)}${seat?`<span aria-hidden="true" class="gift-seat">${seat}</span>`:''}</span><span class="gift-name">${esc(label)}</span></button>`;
 const allChip=(cls)=>others.length?`<button type="button" class="${cls}" data-u="all" aria-pressed="${selAll}" aria-label="الجميع، ${others.length+1} في الغرفة">${cls==='gift-all-off'?'كل':'الكل'}</button>`:'';
 let implicitRecipient=!pre, recipientNotice='', pendingGift=null, micModeVisual=false;
 const newRid=()=>{try{return (crypto.randomUUID?crypto.randomUUID():('r'+Date.now().toString(36)+Math.random().toString(36).slice(2,10))).replace(/-/g,'')}catch(e){return 'r'+Date.now().toString(36)+Math.random().toString(36).slice(2,10)}};
 const eligibleIds=(state)=>new Set([+me.id,...(Array.isArray(state?.users)?state.users.map(u=>+u.id):(state?.seats||[]).filter(s=>+s.uid>0).map(s=>+s.uid))]);
 const sameIds=(a,b)=>a.size===b.size&&[...a].every(id=>b.has(id));
 const otherIds=(users)=>new Set((users||[]).filter(u=>+u.id!==+me.id).map(u=>+u.id));
 const validateRecipients=(mode,ids)=>{
  const fresh=getSt();
  const eligible=eligibleIds(fresh), nextOthers=otherIds(fresh?.users);
  const changed=!Array.isArray(fresh?.users)||(mode==='group'?!sameIds(otherIds(others),nextOthers):ids.some(id=>!eligible.has(+id)));
  if(!changed)return true;
  clearTimeout(window.__lpt);pend=0;pendingGift=null;
  st=snapshot(fresh);others=(st?.users||[]).filter(u=>+u.id!==+me.id);
  for(const id of selS)if(!eligible.has(+id))selS.delete(id);
  implicitRecipient=false;
  recipientNotice=!Array.isArray(fresh?.users)?'تعذّر التحقق من الموجودين في الغرفة. لم يتم الإرسال.':'تغيّر المستلمون. لم يتم الإرسال. راجع القائمة والإجمالي قبل إعادة الإرسال.';
  render();return false;
 };
 const selectedCount=()=>targets().length;
 const showTotal=(n)=>{const el=sh.querySelector('#gift-total-value');if(el)el.textContent=nf(n);};
 const gl=()=>c.gifts.filter(g=>g.cat===tab);
 const render=()=>{const oldRail=sh.querySelector('.gift-rail');const prior=oldRail?oldRail.scrollLeft:0;
  const tabsLeft=sh.querySelector('.gtabs')?.scrollLeft||0;
  const focus=sh.contains(document.activeElement)?document.activeElement:null;
  const focusKey=focus&&['id','data-u','data-t','data-g','data-q','data-fb','data-side','data-amt'].map(a=>[a,focus.getAttribute(a)]).find(([,v])=>v);
  const live=(st||{}), eligible=eligibleIds(st), liveSeats=(live.seats||[]).filter(s=>Number(s.uid)>0&&eligible.has(+s.uid)).slice().sort((a,b)=>+a.seat-+b.seat);
  const onMic=liveSeats.some(s=>+s.uid===+me.id), seated=liveSeats.filter(s=>+s.uid!==+me.id), seatedIds=new Set(seated.map(s=>+s.uid));
  const present=live.users||[];
  const self=person(me.id,'أنا',onMic?46:34);
  const micPeople=seated.map(s=>person(+s.uid,s.name||'عضو',34,+s.seat+1)).join('');
  const listeners=present.filter(u=>+u.id!==+me.id&&!seatedIds.has(+u.id));
  // Keep a preselected listener visible even when opened from the profile card while seated.
  const audience=listeners.filter(u=>!onMic||selS.has(+u.id)).map(u=>person(+u.id,u.name||'عضو',34)).join('');
  const recipients=`<div class="gift-recipients ${onMic?'on-mic':'off-mic'}">${onMic?'':allChip('gift-all-off')}<div class="gift-rail" dir="${onMic?'rtl':'ltr'}" role="group" aria-label="مستلمو الهدية">${onMic?self+micPeople+audience+allChip('gift-all-on'):micPeople+audience+self}</div>${onMic?'':'<button type="button" class="gift-more" aria-label="عرض المزيد من المستلمين" hidden></button>'}</div>`;
  if(tab==='custom')sel='custom';else if(tab==='split')sel='__split';else if(tab==='football'){if(sel!=='fb_lucky'&&!gl().some(g=>g.id===sel))sel='fb_lucky'}else if(!sel||!gl().some(g=>g.id===sel))sel=(gl()[0]||{}).id;
  const g=c.gifts.find(x=>x.id===sel);const unit=sel==='custom'||sel==='__split'?amt:sel==='fb_lucky'?fbamt:(g?g.coins:0);const share=sel==='__split'?Math.floor(amt/Math.max(others.length,1)):0;const total=sel==='__split'?share*others.length:unit*(sel==='custom'?1:qty);
  const shownTotal=sel==='__split'?total:(sel==='custom'?amt:total)*selectedCount();
  sh.innerHTML=`<div class="sbox" role="dialog" aria-modal="true" aria-label="الهدايا"><div class="gmini"><span class="cchip"><span class="gift-money" dir="ltr">${giftZ}<span class="mbal">${nf(me.coins)}</span></span></span><button class="btn" id="sgm">إرسال</button><button class="gmx2" id="gex" aria-label="توسيع">⌃</button></div>
 ${recipients}
 <div class="gtop gift-meta"><button type="button" id="cg2" aria-label="إغلاق">×</button><label class="gift-pin"><input type="checkbox" id="gkeep" ${localStorage.zlGkeep==='1'?'checked':''}><span aria-hidden="true" class="sw sm ${localStorage.zlGkeep==='1'?'on':''}" id="gksw"><i></i></span> تثبيت اللوحة</label></div>
 <div class="gnxt" id="gnxt" hidden></div>
 <div class="gtabs">${TABS.map(t=>`<button data-t="${t[0]}" class="${t[0]===tab?'on':''}">${t[1]}</button>`).join('')}</div>
 ${tab==='football'?`<div class="fbl"><div class="fbr1"><button data-side="a" class="tm a ${side==='a'?'on':''}"><svg viewBox="0 0 48 48"><path d="M8 10l16-6 16 6v14c0 10-8 16-16 20C16 40 8 34 8 24z" fill="#ef4444" stroke="#fde68a" stroke-width="2"/><path d="M24 14l4 8h-8z" fill="#fde68a"/></svg><b>${c.teams.a}</b></button><span class="vs">VS</span><button data-side="b" class="tm b ${side==='b'?'on':''}"><svg viewBox="0 0 48 48"><path d="M8 10l16-6 16 6v14c0 10-8 16-16 20C16 40 8 34 8 24z" fill="#2563eb" stroke="#bae6fd" stroke-width="2"/><circle cx="24" cy="22" r="6" fill="#bae6fd"/></svg><b>${c.teams.b}</b></button></div><div class="fbr2">${FBT.map(t=>`<button class="fbc2 ${sel==='fb_lucky'&&fbamt===t[0]?'sel':''}" data-fb="${t[0]}"><span class="gift-art">${gsvg(t[2])}</span><b>${t[3]}</b><small>${giftMoney(t[0])} · ${nf(t[1])}X</small></button>`).join('')}</div><div class="fbtip">إن فاز فريقك تسترد قيمة الهدية وقد تُضاعف الجائزة</div></div>`:''}
 ${tab==='split'?`<div class="cust"><div class="muted">أرسل مبلغاً يُقسم بالتساوي على كل المتواجدين (${others.length})</div><input id="amt" inputmode="numeric" value="${amt}"><div class="chips">${[100,500,1000,5000,10000].map(v=>`<button class="chip" data-amt="${v}">${nf(v)}</button>`).join('')}</div><div class="spt"><b>${nf(share)}</b> عملة لكل شخص × ${others.length} = <b>${nf(total)}</b> عملة إجمالي</div></div>`:tab==='custom'?`<div class="cust"><div class="muted">اكتب قيمة الهدية بالعملات (10 إلى 100000)</div><input id="amt" inputmode="numeric" value="${amt}"><div class="chips">${[50,100,500,1000,5000].map(v=>`<button class="chip" data-amt="${v}">${nf(v)}</button>`).join('')}</div></div>`:`<div class="gswipe">${Array.from({length:Math.ceil(gl().length/PS())},(_,pg)=>`<div class="ggrid gpage">${gl().slice(pg*PS(),pg*PS()+PS()).map(g=>{const lock=g.vip&&vl<g.vip;return `<button class="gcell ${g.id===sel?'sel':''} ${lock?'lock':''}" data-g="${g.id}" aria-pressed="${g.id===sel}">${g.isNew?'<i class="gnew">NEW</i>':''}${g.lucky?'<i class="gluck">حظ</i>':''}<span class="gift-art">${giftArt(g.id)||gsvg('box')}</span>${g.vip?`<i class="gvb">V${g.vip}</i>`:''}${g.lucky?'<i class="gmx">×100</i>':''}<b>${g.name}</b><small>${lock?ic('lock')+' VIP'+g.vip+' · ':''}${giftMoney(g.coins,'gp-'+g.id)}</small></button>`}).join('')}</div>`).join('')}</div>${gl().length>PS()?`<div class="gpg">${Array.from({length:Math.ceil(gl().length/PS())},(_,i)=>`<i class="${i===page?'on':''}" data-pg="${i}"></i>`).join('')}<b class="gpgn">${page+1}/${Math.ceil(gl().length/PS())}</b></div>`:''}`}
 ${recipientNotice?`<div class="gift-recipient-notice" role="alert">${recipientNotice}</div>`:''}
 <div class="gift-total" role="status">الإجمالي ${giftMoney(shownTotal,'gift-total-value')}<span class="gift-count">${sel==='__split'?others.length:selectedCount()} مستلم</span></div>
 <div class="sendbar gift-footer"><div class="gift-send-group"><button type="button" class="btn" id="sg">إرسال</button><div class="qwrap">${qopen?`<div class="qpop">${c.qtys.map(q=>`<button type="button" data-q="${q}" class="${q===qty?'on':''}">${q}</button>`).join('')}</div>`:''}<button type="button" class="qb" id="qb" aria-label="الكمية: ${tab==='custom'||tab==='football'||tab==='split'?1:qty}" aria-expanded="${qopen}" ${tab==='custom'||tab==='football'||tab==='split'?'disabled':''}><i aria-hidden="true">▴</i>${tab==='custom'||tab==='football'||tab==='split'?1:qty}</button></div></div><button type="button" id="gift-recharge"><span aria-hidden="true">‹</span><span>الشحن</span>${giftMoney(me.coins,'bal')}</button></div></div>`;
  sh.micComboVisual=on=>{micModeVisual=!!on;sh.querySelectorAll('.gift-person[data-u]').forEach(b=>{const active=!selAll&&selS.has(+b.dataset.u)&&!(micModeVisual&&implicitRecipient&&+b.dataset.u===me.id);b.setAttribute('aria-pressed',String(active));b.setAttribute('aria-checked',String(active));});};
 window.micCombo?.mount(sh,{me,sock,sel,qty,tab,g,go:(ids)=>goSend(ids),recipients:()=>targets(),senderExplicit:()=>!implicitRecipient});
  const rail=sh.querySelector('.gift-rail');rail.scrollLeft=prior;bindGiftRecipients(rail,sh.querySelector('.gift-more'));sh.querySelector('.gtabs').scrollLeft=tabsLeft;
  if(focusKey){const [a,v]=focusKey;const next=sh.querySelector(`[${a}="${CSS.escape(v)}"]`)||(a==='data-q'?sh.querySelector('#qb'):null);if(next)next.focus({preventScroll:true});}
  {const box=sh.querySelector('#gnxt');const paint=d=>{if(!d||d.off||!sh.contains(box))return;const pct=d.max?100:Math.max(0,Math.min(100,+d.pct||0));const lv=Number(d.lv)||0;box.hidden=false;box.innerHTML=`<div class="gift-wealth-row"><b dir="ltr">Lv.${lv}</b><i class="gnb" role="progressbar" aria-label="تقدم مستوى الثروة" aria-valuenow="${pct}"><u style="width:${pct}%"></u></i></div><span>${d.max?'مستوى الثروة مكتمل':`تحتاج ${giftMoney(d.need)} عملة للوصول إلى المستوى ${lv+1}`}</span>`;};const cached=(window.__gnx=window.__gnx||{}).me;if(cached&&Date.now()-cached.t<20000)paint(cached.d);else api('lvnext/'+me.id+'?k=w').then(d=>{window.__gnx.me={t:Date.now(),d};paint(d)}).catch(()=>{});}
  sh.querySelectorAll('[data-u]').forEach(b=>b.onclick=()=>{recipientNotice='';if(b.dataset.u==='all'){if(micModeVisual){const keepMe=!implicitRecipient&&selS.has(me.id);selAll=false;selS.clear();for(const id of seatedOthers())selS.add(id);if(keepMe)selS.add(me.id);implicitRecipient=false}else{implicitRecipient=false;selAll=true;selS.clear()}}else{if(implicitRecipient){selS.clear();implicitRecipient=false;}selAll=false;const u2=+b.dataset.u;if(selS.has(u2)&&selS.size>1)selS.delete(u2);else selS.add(u2)}render()});sh.querySelectorAll('[data-fb]').forEach(b=>b.onclick=()=>{fbamt=+b.dataset.fb;sel='fb_lucky';render()});sh.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{const gg=c.gifts.find(x=>x.id===b.dataset.g);if(gg&&gg.vip&&vl<gg.vip){toast('تحتاج VIP '+gg.vip+' لإرسال هذه الهدية');return}sel=b.dataset.g;render()});
  sh.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=window.__gtab=b.dataset.t;sel=null;qopen=false;page=0;render()});
 const sw=sh.querySelector('.gswipe');
 if(sw){const rsign=()=>getComputedStyle(sw).direction==='rtl'?-1:1;sw.scrollLeft=rsign()*page*sw.clientWidth;sw.onscroll=()=>{const np=Math.round(Math.abs(sw.scrollLeft)/sw.clientWidth);if(np!==page){page=np;sh.querySelectorAll('.gpg i').forEach((d,i)=>d.classList.toggle('on',i===page));const n=sh.querySelector('.gpgn');if(n)n.textContent=(page+1)+'/'+Math.ceil(gl().length/PS())}};}
 sh.querySelectorAll('[data-pg]').forEach(b=>b.onclick=()=>{page=+b.dataset.pg;const sw2=sh.querySelector('.gswipe');if(sw2){const rs=getComputedStyle(sw2).direction==='rtl'?-1:1;sw2.scrollTo({left:rs*page*sw2.clientWidth,behavior:'smooth'})}sh.querySelectorAll('.gpg i').forEach((d,i)=>d.classList.toggle('on',i===page));const n=sh.querySelector('.gpgn');if(n)n.textContent=(page+1)+'/'+Math.ceil(gl().length/PS())});sh.querySelectorAll('[data-side]').forEach(b=>b.onclick=()=>{side=b.dataset.side;sel='fb_lucky';render()});
  sh.querySelectorAll('[data-amt]').forEach(b=>b.onclick=()=>{amt=+b.dataset.amt;render()});const ai=sh.querySelector('#amt');if(ai)ai.oninput=()=>{amt=Math.trunc(+ai.value)||0;if(tab==='split'){const q=Math.floor(amt/Math.max(others.length,1)),tt=q*others.length;const sd=sh.querySelector('.spt');if(sd)sd.innerHTML=`<b>${nf(q)}</b> عملة لكل شخص × ${others.length} = <b>${nf(tt)}</b> عملة إجمالي`;showTotal(tt)}else{showTotal(amt*selectedCount())}};
  sh.querySelector('#qb').onclick=()=>{qopen=!qopen;render()};sh.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{qty=+b.dataset.q;qopen=false;render()});
  let supClick=false;
 const doSend=()=>{if(!sel)return;if(supClick){supClick=false;return}sendGo()};
 sh.querySelector('#cg2').onclick=()=>sh.remove();sh.querySelector('#sg').onclick=doSend;
 sh.querySelector('#gift-recharge').onclick=()=>{sh.remove();if(typeof minimizeRoom==='function'&&document.querySelector('.rhead'))minimizeRoom(true);wallet();};
 // lucky tab only: press-and-hold keeps counting until the finger lifts; one batched result
 const sgb=sh.querySelector('#sg');
 if(tab==='luck'&&sgb){sgb.classList.add('hold');let hT=null,hI=null,ticks=0;
  const stopT=()=>{clearTimeout(hT);clearInterval(hI);hT=hI=null};
  const tick=()=>{if(!luckAcc(320,true)){stopT();sgb.classList.remove('holding');return}ticks++;sgb.classList.add('holding');clearInterval(hI);hI=setInterval(tick,Math.max(60,100-ticks*4))};
  sgb.addEventListener('pointerdown',()=>{if(!sel)return;ticks=0;hT=setTimeout(()=>{supClick=true;tick()},380)});
  const up=()=>{if(hT||hI){stopT();sgb.classList.remove('holding');if(supClick)setTimeout(()=>supClick=false,600)}};
  sgb.addEventListener('pointerup',up);sgb.addEventListener('pointercancel',up);sgb.addEventListener('pointerleave',up);
  sgb.addEventListener('contextmenu',e=>e.preventDefault())}
 const gm=sh.querySelector('#sgm');if(gm)gm.onclick=doSend;
 const gx=sh.querySelector('#gex');if(gx)gx.onclick=e=>{e.stopPropagation();clearTimeout(window.__gmt);sh.classList.remove('mini','gfxhide')};
 const gk=sh.querySelector('#gkeep');if(gk)gk.onchange=()=>{localStorage.zlGkeep=gk.checked?'1':'0';sh.querySelector('#gksw')?.classList.toggle('on',gk.checked)};
 const mini=()=>{sh.classList.add('mini','gfxhide');clearTimeout(window.__gmt);const re=()=>{if(!sh.isConnected)return;const left=Math.max(window.__gfxUntil||0,window.__fxUntil||0)-Date.now();if(left>0){window.__gmt=setTimeout(re,Math.min(left+120,600))}else{sh.classList.remove('mini','gfxhide')}};window.__gmt=setTimeout(re,900)};
 const luckAcc=(dl,quiet)=>{const gg2=c.gifts.find(x=>x.id===sel);if(!gg2||!gg2.lucky)return false;const tg2=targets(),mode=selAll?'group':'selected';if(!validateRecipients(mode,tg2))return false;if(!tg2.length){toast('اختر مقعدًا أو الجميع');return false}
  const giftId=sel,key=giftId+'|'+mode+'|'+tg2.join(',');if(pend&&pendingGift!==key){toast('انتظر انتهاء إرسال الهدية السابقة');return false}pendingGift=key;const unit3=gg2.coins;
  if(pend+qty>999){toast('وصلت للحد الأقصى ×999');return false}
  if(me.coins<unit3*(pend+qty)*tg2.length){toast('رصيدك لا يكفي');return false}
  pend+=qty;showTotal(unit3*pend*tg2.length);
  clearTimeout(window.__lpt);window.__lpt=setTimeout(()=>{const q2=pend;pend=0;pendingGift=null;supClick=false;if(!validateRecipients(mode,tg2))return;if(me.coins<unit3*q2*tg2.length){toast('رصيدك لا يكفي');render();return}sh.classList.add('nodim');tg2.forEach(u2=>(window.__gnx={},sock.send(JSON.stringify({t:'gift',rid:newRid(),gift:giftId,to:u2,qty:q2,...(mode==='selected'&&tg2.length===1?{avatarFlight:true}:{})}))));window.__gfxUntil=Math.max(window.__gfxUntil||0,Date.now()+3600);mini();setTimeout(()=>syncCoins(me.coins),700);render()},dl);
  if(!quiet)mini();return true};
 const goSend=(ids)=>{try{
   if(!Array.isArray(ids)||!ids.length)return false;
   if(!validateRecipients('selected',ids))return false;
   const gg=c.gifts.find(x=>x.id===sel);
   const unit2=sel==='custom'?amt:(gg?gg.coins:0);
   const fam=sel==='fb_lucky'?fbamt:amt;
   const cost=(sel==='custom'?fam:unit2*qty)*ids.length;
   if(me.coins<cost){toast('رصيدك لا يكفي');return false}
   const key=sel+'|selected|'+ids.join(',');
   if(pend&&pendingGift!==key){toast('انتظر انتهاء إرسال الهدية السابقة');return false}
   if(pend&&pendingGift===key){clearTimeout(window.__lpt);pend=0;} // one Go press = one message: drop the queued luck batch for this same gift+recipients
   pendingGift=key;
   ids.forEach(u2=>sock.send(JSON.stringify({t:'gift',rid:newRid(),gift:sel,to:u2,qty,amt:fam,side,...(ids.length===1?{avatarFlight:true}:{})})));
   window.__gfxUntil=Math.max(window.__gfxUntil||0,Date.now()+3600);
   setTimeout(()=>syncCoins(me.coins),700);
   setTimeout(()=>{if(pendingGift===key)pendingGift=null},1200);
   return true;
  }catch(e){return false}};
  const sendGo=()=>{if(!validateRecipients(tab==='split'||selAll?'group':'selected',targets()))return;recipientNotice='';sh.classList.add('nodim');if(tab==='split'){if(!(amt>=10&&amt<=1000000)){toast('اكتب مبلغاً بين 10 و1000000');return}if(share<1){toast('المبلغ أقل من عدد الموجودين');return}if(me.coins<total){toast('رصيدك لا يكفي');return}sock.send(JSON.stringify({t:'split',amt}));window.__gfxUntil=Math.max(window.__gfxUntil||0,Date.now()+3600);mini();setTimeout(()=>syncCoins(me.coins),600);return}
  const gg=c.gifts.find(x=>x.id===sel);const tg=targets();if(!tg.length){toast('اختر مقعدًا أو الجميع');return}
  const unit2=sel==='custom'?amt:(gg?gg.coins:0);
  if(gg&&gg.lucky){luckAcc(900);return}
  const fam=sel==='fb_lucky'?fbamt:amt;
  const cost=(sel==='custom'?fam:unit2*qty)*tg.length;
  if(me.coins<cost){toast('رصيدك لا يكفي');return}
  tg.forEach(u2=>sock.send(JSON.stringify({t:'gift',rid:newRid(),gift:sel,to:u2,qty,amt:fam,side,...(!selAll&&tg.length===1?{avatarFlight:true}:{})})));
  const gm2=(typeof giftMedia==='function'?giftMedia(sel):{})||{};const exp=sel==='v_whale'?6800:sel==='v_lion'?5200:(gm2.anim?(gm2.dur||4000)+1500:3000);
  window.__gfxUntil=Math.max(window.__gfxUntil||0,Date.now()+exp);
  if(!window.micCombo)mini(); // combo build: keep the sheet open so presses can repeat
  setTimeout(()=>syncCoins(me.coins),600)}};
 render();document.body.appendChild(sh);sh.onclick=e=>{if(e.target===sh)sh.remove()};
 const selection=()=>({gift:sel,title:c.gifts.find(g=>g.id===sel)?.name,qty});
 const adapter=window.micCombo?.adapter(sh,me);
 paintComboStrip(sh,me,selection,adapter);};
window.fbStat=function(m){const sd=document.getElementById('seats');if(!sd)return;let b=document.getElementById('fbb');const f=m.fbs;
 if(!f||!(f.a+f.b)){if(b)b.remove();return}
 if(!b){b=document.createElement('div');b.id='fbb';sd.parentNode.insertBefore(b,sd.nextSibling)}
 const crest=(c1,c2)=>`<svg viewBox="0 0 48 48" style="width:26px;height:26px"><path d="M8 10l16-6 16 6v14c0 10-8 16-16 20C16 40 8 34 8 24z" fill="${c1}" stroke="${c2}" stroke-width="2"/></svg>`;
 b.innerHTML=`<div class="fbx">${crest('#ef4444','#fde68a')}<b>هدية كرة القدم الحظ</b>${crest('#2563eb','#bae6fd')}</div><div class="fbS"><span>مرة <b>${f.a+f.b}</b></span><span>فوز كبير <b>${f.w}</b></span><span>عملات رُبحت <b>${nf(f.c)}</b></span></div>`};
window.splitRes=function(m){const d=document.createElement('div');d.className='lres w';d.innerHTML=`<div class="lr-i"><svg viewBox="0 0 64 64">${GART.firework}</svg></div><b>${esc(m.from)} أهدى الجميع ${nf(m.total)} عملة</b><small style="color:#fde68a;display:block;margin-top:4px">قُسمت بالتساوي: ${nf(m.share)} عملة × ${m.n} أشخاص</small>`;document.body.appendChild(d);if(window.tone)tone([523,659,784,1047],.1);if(window.confetti)confetti(40);setTimeout(()=>d.remove(),3200)};
window.luckyRes=function(m){const d=document.createElement('div');d.className='lres '+(m.win>0?'w':'l');
 let t;if(m.fb){const wt=m.teams[m.winSide];t=m.win>0?`فاز فريق ${wt}! ربحت ${nf(m.win)} عملة`:`فاز فريق ${wt}. حظ أوفر المرة القادمة`}else t=m.win>0?`ربحت ${nf(m.win)} عملة (×${m.mult})`:'لم تربح هذه المرة. جرب مرة ثانية';
 d.innerHTML=`<div class="lr-i">${m.win>0?'<svg viewBox="0 0 64 64">'+GART.lstar+'</svg>':'<svg viewBox="0 0 64 64">'+GART.clover+'</svg>'}</div><b>${t}</b>${(m.qty||1)>1?`<small style="display:block;margin-top:4px;color:#c4b5fd">${esc(m.gname||'هدية الحظ')} ×${nf(m.qty)} · نتيجة واحدة للدفعة</small>`:''}`;document.body.appendChild(d);if(m.win>0){tone([523,659,784,1047,1319],.1);confetti(45)}setTimeout(()=>d.remove(),3200);setTimeout(()=>syncCoins(me.coins),700)};
})();
