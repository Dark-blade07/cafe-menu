let discount=0;const form=document.getElementById('form'),$=id=>document.getElementById(id);
function bill(){const l=Cart.lines(),tip=+document.querySelector('[name=tip]:checked').value,t=totals(tip,discount);
$('lines').innerHTML=l.map(x=>`<div class="line"><span><b>${x.name}</b><br>${x.q}× · ${money(x.cents)} each</span><b>${money(x.q*x.cents)}</b></div>`).join('')||'<p>Your bill is empty. <a href="menu.html">Return to menu</a></p>';
$('sums').innerHTML=row('Subtotal',t.sub)+(t.off?row('Discount',-t.off):'')+row('Tax (5% · SAMPLE)',t.tax)+row('Tip',t.tip)+row('Total',t.total,'total');
$('pay').textContent='Place Sample Order · '+money(t.total);$('pay').disabled=!l.length}
document.querySelectorAll('[name=tip]').forEach(x=>x.onchange=bill);
$('apply').onclick=()=>{discount=$('code').value.trim().toUpperCase()==='COFFEE10'?10:0;$('promo').textContent=discount?'10% off applied':'Code not recognised';bill()};
form.addEventListener('change',e=>{if(e.target.name==='method')$('cardbox').hidden=e.target.value!=='Card'});
form.onsubmit=e=>{e.preventDefault();showReceipt($('name').value,totals(+document.querySelector('[name=tip]:checked').value,discount).total);Cart.clear()};
bill();
