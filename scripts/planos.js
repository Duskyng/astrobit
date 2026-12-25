{
/* ---------- planos ---------- */
/* Tabela de preços. Ao reajustar, mude aqui e confira os valores escritos em index.html. */
const SITE=50,EMAIL={3:39,5:59,10:89}; // hospedagem, por mês
const abas=$$('[role=tab]');
const abre=(aba,foca)=>{for(const a of abas){const v=a===aba;a.setAttribute('aria-selected',v);a.tabIndex=v?0:-1;document.getElementById(a.getAttribute('aria-controls')).hidden=!v}if(foca)aba.focus()};
for(const a of abas){
  a.onclick=()=>abre(a);
  a.onkeydown=e=>{const i=abas.indexOf(a),n=abas.length,p={ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1}[e.key];if(p!==undefined){e.preventDefault();abre(abas[p],true)}};
}
for(const b of $$('[data-aba]'))b.onclick=()=>{abre(document.getElementById(b.dataset.aba),true);abas[0].parentElement.scrollIntoView({block:'center'})};
/* número de contas muda o preço do cartão */
for(const p of $$('[data-base]')){
  const base=+p.dataset.base,pinta=fala=>{
    const n=+p.querySelector('input:checked').value,v=base*SITE+EMAIL[n];
    p.querySelector('.valor').textContent=v;p.querySelector('.n').textContent=n;
    p.querySelector('.btn').dataset.pedido=`Quero o plano ${base?'Site e e-mail':'E-mail'} com ${n} contas de 3 GB cada: R$ ${v} por mês.`;
    if(fala)$('#plano-status').textContent=`${base?'Site e e-mail':'E-mail'} com ${n} contas: ${v} reais por mês.`;
  };
  p.addEventListener('change',()=>pinta(true));pinta();
}
/* leva a escolha para o formulário sem apagar o que a pessoa escreveu */
let levado='';
for(const b of $$('.planos a[href="#contato"]'))b.addEventListener('click',()=>{
  const m=$('#mensagem'),t=b.dataset.pedido;
  m.value=!m.value||m.value===levado?t:levado&&m.value.includes(levado)?m.value.replace(levado,t):m.value+'\n'+t;levado=t;m.dispatchEvent(new Event('input',{bubbles:true}));
});
}
