const Cart={mem:{},
get(){try{return JSON.parse(localStorage.getItem('cart'))||{}}catch(e){return this.mem}},
save(q){this.mem=q;try{localStorage.setItem('cart',JSON.stringify(q))}catch(e){}},
change(id,n){const q=this.get();q[id]=(q[id]||0)+n;if(q[id]<1)delete q[id];this.save(q)},
remove(id){const q=this.get();delete q[id];this.save(q)},
clear(){this.save({})},
lines(){const q=this.get();return MENU.filter(m=>q[m.id]).map(m=>({...m,q:q[m.id]}))}};
function totals(tipPct=0,offPct=0){const sub=Cart.lines().reduce((s,x)=>s+x.q*x.cents,0),off=Math.round(sub*offPct/100),tax=Math.round((sub-off)*.05),tip=Math.round((sub-off)*tipPct/100);return{sub,off,tax,tip,total:sub-off+tax+tip}}
