function drawCart(){const l=Cart.lines();document.getElementById('lines').innerHTML=l.map(x=>`<div class="line"><span><b>${x.q}× ${x.name}</b> <button data-remove="${x.id}">Remove</button></span><b>${money(x.q*x.cents)}</b></div>`).join('')||'<p>Your cup is waiting.</p>';
const t=totals();document.getElementById('sums').innerHTML=row('Subtotal',t.sub)+row('Tax (5% · SAMPLE)',t.tax)+row('Total',t.total,'total');document.getElementById('order').disabled=!l.length}
function redraw(){drawMenu();drawCart()}
document.addEventListener('click',e=>{const d=e.target.dataset;if(d.id)Cart.change(d.id,+d.n);else if(d.remove)Cart.remove(d.remove);else if(e.target.id==='clear')Cart.clear();else if(e.target.id==='order'){location.href='billing.html';return}else return;redraw()});
drawFilters();redraw();
