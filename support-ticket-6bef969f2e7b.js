/* Zaat Live — تذكرة الدعم: كل محادثة مع حساب الدعم الرسمي ليها رقم تذكرة وحالة ظاهرة للمستخدم،
   وممكن تتربط بمعاملة (شحن أو سحب) من آخر معاملاته. */
(function(){
 if(window.__zlSupportTicket)return;window.__zlSupportTicket=1;
 const esc2=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const ST={open:'مفتوحة',progress:'جاري',closed:'مقفولة'};
 const jpost=(p,b)=>fetch('/api/'+p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b||{})}).then(r=>r.json());
 const jget=p=>fetch('/api/'+p).then(r=>r.json());
 const txLabel=t=>t.tx_ref?(t.tx_kind==='topup'?'شحن ':'سحب ')+esc2(t.tx_ref):'';
 function bar(t,onLink){
  const d=document.createElement('div');
  d.id='zltk';
  d.setAttribute('dir','rtl');
  d.style.cssText='margin:8px 12px 0;padding:8px 12px;border-radius:12px;background:#1b0e47;border:1px solid #33206e;color:#d9ccff;font:600 13px system-ui,Tahoma,sans-serif;display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap';
  d.innerHTML=`<span>تذكرة <b style="color:#fbbf24">${esc2(t.ref)}</b> · <b style="color:#8f8bf0">${esc2(ST[t.status]||t.status)}</b>${t.tx_ref?` · ${txLabel(t)}`:''}</span>`+
   (t.tx_ref?'':`<button type="button" style="background:#24135c;border:1px solid #33206e;color:#c4b5fd;border-radius:10px;padding:5px 10px;font:inherit">ربط معاملة</button>`);
  const b=d.querySelector('button');
  if(b)b.onclick=onLink;
  return d;
 }
 async function pickTx(root,t){
  const x=await jget('support/txs');
  const rows=[...(x.topups||[]).map(v=>({k:'topup',ref:v.order_no||('T'+v.id),l:`شحن ${v.coins} عملة · ${v.status} · ${new Date(v.created).toLocaleDateString('ar-EG')}`})),
              ...(x.withdrawals||[]).map(v=>({k:'withdraw',ref:'W'+v.id,l:`سحب ${v.amount_egp||''} · ${v.status} · ${new Date(v.created).toLocaleDateString('ar-EG')}`}))];
  const o=document.createElement('div');
  o.setAttribute('dir','rtl');
  o.style.cssText='position:fixed;inset:0;background:#000a;z-index:99999;display:flex;align-items:flex-end';
  o.innerHTML=`<div style="width:100%;max-height:70%;overflow:auto;background:#150d33;border-radius:16px 16px 0 0;padding:14px;font:600 14px system-ui,Tahoma,sans-serif;color:#e9e7f4">
   <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px"><b>اختار المعاملة</b><button id="zlx" style="background:#24135c;border:1px solid #33206e;color:#c4b5fd;border-radius:10px;padding:6px 12px;font:inherit">إغلاق</button></div>
   ${rows.length?rows.map((r,i)=>`<button data-i="${i}" style="display:block;width:100%;text-align:start;background:#1b0e47;border:1px solid #33206e;color:#e9e7f4;border-radius:12px;padding:10px 12px;margin:6px 0;font:inherit">${esc2(r.l)}</button>`).join(''):'<div style="color:#a09cba">مفيش معاملات على حسابك لسه.</div>'}
  </div>`;
  document.body.appendChild(o);
  o.querySelector('#zlx').onclick=()=>o.remove();
  o.querySelectorAll('[data-i]').forEach(b=>b.onclick=async()=>{
   const r=rows[+b.dataset.i];
   const res=await jpost('support/ticket',{tx_kind:r.k,tx_ref:r.ref});
   o.remove();
   if(res&&res.ticket){const old=root.querySelector('#zltk');const nb=bar(res.ticket,()=>pickTx(root,res.ticket));if(old)old.replaceWith(nb);else root.insertBefore(nb,root.firstChild)}
  });
 }
 const orig=window.pvtChat;
 if(!orig)return;
 window.pvtChat=async function(root,pid,o){
  const p=orig.apply(this,arguments);
  try{
   const d=await jget('dms');
   const off=d&&d.official&&d.official.uid;
   if(off&&(+pid===+off||+pid-100000===+off)){
    const r=await jpost('support/ticket',{});
    if(r&&r.ticket){
     const node=bar(r.ticket,()=>pickTx(root,r.ticket));
     const priv=root.querySelector('.ppriv');
     if(priv&&priv.parentNode)priv.parentNode.insertBefore(node,priv.nextSibling);
     else root.insertBefore(node,root.firstChild);
    }
   }
  }catch(e){}
  return p;
 };
})();
