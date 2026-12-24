{
/* ---------- depoimentos ---------- */
const rail=$('#rail'),cards=[...rail.querySelectorAll('li')];
const anda=d=>rail.scrollBy({left:d*(cards[1].offsetLeft-cards[0].offsetLeft),behavior:calmo.matches?'auto':'smooth'});
$('#ant').onclick=()=>anda(-1);$('#prox').onclick=()=>anda(1);
const pontas=()=>{$('#ant').setAttribute('aria-disabled',rail.scrollLeft<4);$('#prox').setAttribute('aria-disabled',rail.scrollLeft+rail.clientWidth>rail.scrollWidth-4)};
rail.addEventListener('scroll',pontas,{passive:true});new ResizeObserver(pontas).observe(rail);
rail.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();anda(e.key==='ArrowRight'?1:-1)}});
}
