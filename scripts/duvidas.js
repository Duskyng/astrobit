{
/* ---------- dúvidas ---------- */
$('#acc').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',v);document.getElementById(b.getAttribute('aria-controls')).classList.toggle('open',v)});
}
