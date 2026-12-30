const cats=['All Items','Espresso','Ice Blended','Tea','Bakery'];let current=cats[0];
function drawFilters(){document.getElementById('filters').innerHTML=cats.map(x=>`<button class="${x===current?'solid':''}">${x}</button>`).join('')}
document.getElementById('filters').onclick=e=>{if(e.target.tagName==='BUTTON'){current=e.target.textContent;drawFilters();drawMenu()}};
