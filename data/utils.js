const money=c=>(c<0?'-':'')+'$'+(Math.abs(c)/100).toFixed(2);
const row=(a,c,k='')=>`<div class="line ${k}"><span>${a}</span><span>${money(c)}</span></div>`;
const thumb=m=>`<span class="thumb">${m.icon}<img src="images/${m.id}.jpg" alt="" onerror="this.remove()"></span>`;
