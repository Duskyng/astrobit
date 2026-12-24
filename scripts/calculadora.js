{
/* ---------- calculadora ---------- */
/* Tabela de preços: para reajustar, mude só estas quatro linhas (o domínio também aparece no texto do index.html). */
const SITE=50, EMAIL=[[3,39],[5,59],[10,89]]; // hospedagem, por mês: [até n contas, R$]
const DOMINIO=40;                                  // só e-mail sem domínio, por ano
const CRIACAO=[[1,490],[3,890],[5,1290],[10,2090]]; // site novo, pagamento único: [até n páginas, R$]
const fmt=n=>n.toLocaleString('pt-BR');let resumo='',tFala,rodada=0,atual=0;
const conta=(de,ate,el)=>{ // números correm até o novo valor
  const r=++rodada; if(calmo.matches||de===ate){el.textContent=fmt(ate);return}
  const t0=performance.now(),q=t=>{if(r!==rodada)return;const k=Math.max(0,Math.min(1,(t-t0)/420));el.textContent=fmt(Math.round(de+(ate-de)*(1-(1-k)**3)));if(k<1)requestAnimationFrame(q)};requestAnimationFrame(q)};
const marcado=n=>$(`[name=${n}]:checked`)?.value;
/* devolve o que o painel mostra; pronto = já dá para levar ao contato */
const estima=()=>{
  const rumo=marcado('rumo');
  if(!rumo)return {nome:'Sua estimativa',obs:'Escolha hospedagem ou desenvolvimento para começar.'};
  if(rumo==='hosp'){
    const site=$('#h-site').checked,mail=$('#h-email').checked,migra=$('#h-migra').checked,dom=mail&&!site&&$('#h-dom').checked,nm=+marcado('qtd');
    if(!site&&!mail)return {nome:'Hospedagem',obs:'Marque site, e-mail ou os dois para ver a mensalidade.'};
    const linha=EMAIL.find(([q])=>nm<=q),contas=nm>10?'mais de 10 contas de e-mail':`até ${nm} contas de e-mail`,pesado=site&&marcado('tipo')==='pesado';
    const valor=pesado||(mail&&!linha)?0:(site?SITE:0)+(mail?linha[1]:0);
    const inclui=[...(site?[pesado?'Hospedagem de loja ou aplicação web':'Hospedagem de site simples','30 min de ajustes por mês']:[]),...(mail?[contas[0].toUpperCase()+contas.slice(1)]:[]),'Primeira resposta em até 4 horas úteis'];
    const nome='Hospedagem de '+(site&&mail?'site e e-mail':site?'site':'e-mail');
    return {pronto:1,nome,valor,per:'por mês',inclui,obs:[dom?`Domínio: R$ ${DOMINIO} por ano, à parte da mensalidade.`:'',pesado?'Loja e aplicação consomem mais do servidor, por isso o valor varia.':'',migra?'Migração: pagamento único, sob orçamento, à parte da mensalidade.':''].filter(Boolean).join(' '),
      texto:`${nome}${pesado?' (loja ou aplicação web)':''}${mail?', '+contas:''}: ${valor?`R$ ${fmt(valor)} por mês`:'quero um orçamento'}.${dom?` Ainda não tenho domínio (R$ ${DOMINIO} por ano).`:''}${migra?' Quero orçamento para migrar o que já tenho.':''}`};
  }
  const dev=marcado('dev'),pag=marcado('pag');
  if(!dev)return {nome:'Desenvolvimento',obs:'Escolha site, aplicativo ou loja virtual.'};
  if(dev!=='Site')return {pronto:1,nome:dev,inclui:['Conversa para entender o projeto','Proposta por escrito'],obs:'A hospedagem é à parte e varia com o consumo do servidor.',texto:`Quero orçamento de desenvolvimento: ${dev.toLowerCase()}.`};
  if(!pag)return {nome:'Site',obs:'Diga se é uma página ou mais.'};
  const np=pag==='1'?1:+$('#paginas').value,qt=np>10?'mais de 10 páginas':np>1?`${np} páginas`:'uma página',valor=CRIACAO.find(([q])=>np<=q)?.[1];
  return {pronto:1,nome:`Site ${np>10?'com':'de'} ${qt}`,valor,per:'pagamento único',inclui:valor?['Desenho e montagem do site','Domínio incluído no primeiro ano','Adaptado a celular e computador','Publicação']:['Conversa para entender o projeto','Proposta por escrito','Domínio incluído no primeiro ano'],
    obs:`A hospedagem é à parte: R$ ${SITE} por mês para sites simples.`,texto:`Quero um site ${np>10?'com':'de'} ${qt}: ${valor?`R$ ${fmt(valor)}, pagamento único`:'quero um orçamento'}.`};
};
const calcula=inicio=>{
  const rumo=marcado('rumo'),abre=(id,v)=>$(id).classList.toggle('open',!!v);
  abre('#f-hosp',rumo==='hosp');abre('#f-dev',rumo==='dev');
  abre('#f-tipo',rumo==='hosp'&&$('#h-site').checked);abre('#f-num',rumo==='dev'&&marcado('dev')==='Site'&&marcado('pag')==='mais');
  const np=+$('#paginas').value;$('#o-pag').textContent=np>10?'10+':np;$('#paginas').style.setProperty('--p',(np-2)/9*100+'%');$('#paginas').setAttribute('aria-valuetext',np>10?'mais de 10 páginas':np+' páginas');
  abre('#f-dom',rumo==='hosp'&&$('#h-email').checked&&!$('#h-site').checked);
  abre('#f-qtd',rumo==='hosp'&&$('#h-email').checked);abre('#f-migra',rumo==='hosp'&&($('#h-site').checked||$('#h-email').checked));
  abre('#f-pag',rumo==='dev'&&marcado('dev')==='Site');
  const r=estima();
  $('#t-nome').innerHTML=r.nome.replace('e-mail','<span class="nb">e-mail</span>'); /* só textos fixos daqui */$('#valores').hidden=!r.valor;$('#orc').hidden=!r.pronto||!!r.valor;$('#levar').hidden=!r.pronto;
  if(r.valor){conta(atual,r.valor,$('#v-mes'));atual=r.valor}
  $('#per').textContent=' '+(r.per||'');$('#valores').classList.toggle('longo',r.valor>999);
  $('#inclui').replaceChildren(...(r.inclui||[]).map(t=>{const li=document.createElement('li');li.textContent=t;return li}));
  $('#obs').textContent=r.obs||'';$('#obs').hidden=!r.obs;resumo=r.texto||'';
  clearTimeout(tFala);if(!inicio)tFala=setTimeout(()=>{$('#calc-status').textContent=`${r.nome}. ${r.pronto?(r.valor?`${r.valor} reais, ${r.per}.`:'Sob orçamento.'):''} ${r.obs||''}`},700);
};
$('#calc').addEventListener('input',()=>calcula());$('#calc').addEventListener('submit',e=>e.preventDefault());calcula(true);
let levado='';
$('#levar').addEventListener('click',()=>{const m=$('#mensagem');m.value=!m.value||m.value===levado?resumo:levado&&m.value.includes(levado)?m.value.replace(levado,resumo):m.value+'\n'+resumo;levado=resumo;m.dispatchEvent(new Event('input',{bubbles:true}))});
}
