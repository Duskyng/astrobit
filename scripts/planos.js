{
/* ---------- planos ---------- */
/* Hospedagem, por mês. Ao reajustar, confira também os valores escritos em index.html. */
const SITE=50,EMAIL={3:39,5:59,10:89},DOMINIO=40;
/* abas: o painel novo entra pelo lado da aba escolhida e a altura acompanha */
const abas=$$('[role=tab]'),paineis=$('.paineis'),painel=a=>document.getElementById(a.getAttribute('aria-controls'));
const abre=(aba,foca)=>{
  if(foca)aba.focus();
  const antes=abas.findIndex(a=>a.getAttribute('aria-selected')==='true'),i=abas.indexOf(aba);if(i===antes)return;
  const h0=paineis.offsetHeight;
  for(const a of abas){const v=a===aba;a.setAttribute('aria-selected',v);a.tabIndex=v?0:-1;painel(a).hidden=!v}
  if(calmo.matches)return;
  const ease='cubic-bezier(.2,.8,.2,1)',lado=i>antes?1:-1;
  paineis.animate([{height:h0+'px'},{height:paineis.offsetHeight+'px'}],{duration:450,easing:ease});
  painel(aba).animate([{opacity:0,transform:`translateX(${40*lado}px)`},{opacity:1,transform:'none'}],{duration:450,easing:ease});
};
for(const a of abas){
  a.onclick=()=>abre(a);
  a.onkeydown=e=>{const i=abas.indexOf(a),n=abas.length,p={ArrowRight:(i+1)%n,ArrowLeft:(i+n-1)%n,Home:0,End:n-1}[e.key];if(p!==undefined){e.preventDefault();abre(abas[p],true)}};
}
/* hospedagem: soma do que foi marcado */
const fmt=n=>n.toLocaleString('pt-BR'),val=$('#v-host');let atual=0,rodada=0,fala;
const conta=ate=>{const de=atual,r=++rodada;atual=ate;if(calmo.matches||de===ate){val.textContent=fmt(ate);return}
  const t0=performance.now(),q=t=>{if(r!==rodada)return;const k=Math.max(0,Math.min(1,(t-t0)/400));val.textContent=fmt(Math.round(de+(ate-de)*(1-(1-k)**3)));if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const soma=inicio=>{
  const site=$('#h-site').checked,mail=$('#h-email').checked,migra=$('#h-migra').checked,n=+$('.contas input:checked').value,mais=n>10;
  $('#f-contas').classList.toggle('open',mail);
  const algo=site||mail,v=algo&&!(mail&&mais)?(site?SITE:0)+(mail?EMAIL[n]:0):0,ct=mais?'Mais de 10 contas de e-mail':`${n} contas de e-mail, com 3 GB cada`;
  const nome=site&&mail?'Site e e-mail':site?'Site':mail?'E-mail':'Sua hospedagem';
  $('#t-host').textContent=nome;$('#preco-host').hidden=$('#per-host').hidden=!v;$('#orc-host').hidden=!algo||!!v;$('#levar').hidden=!algo;
  if(v)conta(v);else{rodada++;atual=0}
  const itens=[...(site?['Hospedagem de site','30 minutos de ajustes por mês']:[]),...(mail?[ct]:[]),...(algo?['Resposta em até 4 horas úteis']:[])];
  $('#itens-host').replaceChildren(...itens.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
  const nota=!algo?'Selecione os serviços para ver o valor mensal.':[mail&&!site?`Registro de domínio novo: R$\u00a0${DOMINIO} por ano.`:'',migra?'Migração: pagamento único, sob orçamento.':''].filter(Boolean).join(' ');
  $('#nota-host').textContent=nota;$('#nota-host').hidden=!nota;
  $('#levar').dataset.pedido=`Hospedagem de ${nome.toLowerCase()}${mail?` (${ct.toLowerCase().replace('gb','GB')})`:''}: ${v?`R$\u00a0${v} por mês`:'solicito um orçamento'}.${migra?' Também solicito orçamento de migração.':''}`;
  clearTimeout(fala);if(!inicio)fala=setTimeout(()=>{$('#plano-status').textContent=`${nome}. ${v?`${v} reais por mês.`:algo?'Sob orçamento.':''} ${nota}`},600);
};
$('#monta').addEventListener('input',()=>soma());$('#monta').addEventListener('submit',e=>e.preventDefault());soma(true);
/* leva a escolha para o formulário sem apagar o que a pessoa escreveu */
let levado='';
for(const b of $$('.planos a[href="#contato"]'))b.addEventListener('click',()=>{
  const m=$('#mensagem'),t=b.dataset.pedido;
  m.value=!m.value||m.value===levado?t:levado&&m.value.includes(levado)?m.value.replace(levado,t):m.value+'\n'+t;levado=t;m.dispatchEvent(new Event('input',{bubbles:true}));
});
}
