const theme=document.getElementById('theme');
function setTheme(t){document.documentElement.dataset.theme=t;theme.textContent=t==='dark'?'☀ Light':'☾ Dark';try{localStorage.setItem('theme',t)}catch(e){}}
let saved='light';try{saved=localStorage.getItem('theme')||'light'}catch(e){}
setTheme(saved);
theme.onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');
