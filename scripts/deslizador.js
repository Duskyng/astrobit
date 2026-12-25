{
/* ---------- indicador ativo que corre entre as opções (navbar, abas e contas) ---------- */
/* grupo: elemento com position:relative; ativo: função que devolve a opção atual */
const corre=(grupo,ativo)=>{
  const m=document.createElement('span');m.className='corre';m.setAttribute('aria-hidden','true');grupo.prepend(m);let pronto=false;
  const vai=()=>{
    const a=ativo();if(!a||!grupo.offsetWidth){m.style.setProperty('--w','0px');pronto=false;m.classList.remove('pronto-corre');return}
    const g=grupo.getBoundingClientRect(),r=a.getBoundingClientRect(),p=(k,v)=>m.style.setProperty(k,v+'px');
    p('--x',r.left-g.left);p('--y',r.top-g.top);p('--w',r.width);p('--h',r.height);
    if(!pronto){pronto=true;m.offsetWidth;requestAnimationFrame(()=>m.classList.add('pronto-corre'))} // a primeira posição não anima
  };
  new MutationObserver(vai).observe(grupo,{subtree:true,attributes:true,attributeFilter:['aria-current','aria-selected']});
  grupo.addEventListener('change',vai);new ResizeObserver(vai).observe(grupo);document.fonts.ready.then(vai);vai();
};
corre($('#links ul'),()=>$('#links [aria-current] span'));
corre($('.tabs'),()=>$('.tabs [aria-selected=true]'));
corre($('.contas div'),()=>$('.contas input:checked+span'));
}
