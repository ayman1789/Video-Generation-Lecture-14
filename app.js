
const S=[...document.querySelectorAll('.slide')],st=document.getElementById('stage');let i=0;
function fit(){const k=Math.min(innerWidth/1920,innerHeight/1080);st.style.transform=`translate(-50%,-50%) scale(${k})`}
addEventListener('resize',fit);fit();
function go(n){i=Math.max(0,Math.min(S.length-1,n));S.forEach((s,j)=>s.classList.toggle('on',j===i));
 document.getElementById('count').textContent=(i+1)+' / '+S.length;document.getElementById('prog').style.width=((i+1)/S.length*100)+'%';
 S[i].querySelectorAll('.ga').forEach(a=>{try{a.beginElement()}catch(e){}});try{history.replaceState(null,'','#'+(i+1))}catch(e){}}
document.getElementById('nx').onclick=()=>go(i+1);document.getElementById('pv').onclick=()=>go(i-1);
document.getElementById('fs').onclick=()=>{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})};
addEventListener('keydown',e=>{if(['ArrowLeft','PageDown',' ','Enter'].includes(e.key)){e.preventDefault();go(i+1)}else if(['ArrowRight','PageUp','Backspace'].includes(e.key)){e.preventDefault();go(i-1)}else if(e.key==='Home')go(0);else if(e.key==='End')go(S.length-1)});
let tx=null;addEventListener('touchstart',e=>tx=e.touches[0].clientX);addEventListener('touchend',e=>{if(tx==null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)go(i+(d>0?1:-1));tx=null});
document.querySelectorAll('[data-q]').forEach(q=>q.querySelectorAll('.qopt').forEach(o=>o.onclick=e=>{e.stopPropagation();q.querySelectorAll('.qopt').forEach(x=>x.classList.add(x.dataset.a==='1'?'ok':'no'));q.nextElementSibling.classList.add('show')}));
go((parseInt(location.hash.slice(1))||1)-1);
