/* tema automático (segue o aparelho) com botão para trocar. Voltar ao tema do aparelho retoma o automático.
   Carregado no <head> para a página não piscar. */
{
const raiz=document.documentElement;let escolha='';
try{escolha=localStorage.getItem('tema')||''}catch{}
if(escolha==='light'||escolha==='dark')raiz.dataset.theme=escolha;
const noite=matchMedia('(prefers-color-scheme:dark)');
addEventListener('DOMContentLoaded',()=>{
  const botao=document.getElementById('tema');
  const escuro=()=>raiz.dataset.theme?raiz.dataset.theme==='dark':noite.matches;
  const mostra=()=>botao.setAttribute('aria-pressed',escuro());
  botao.onclick=()=>{
    const quer=!escuro(),auto=quer===noite.matches;
    if(auto)delete raiz.dataset.theme;else raiz.dataset.theme=quer?'dark':'light';
    try{auto?localStorage.removeItem('tema'):localStorage.setItem('tema',raiz.dataset.theme)}catch{}
    mostra();
  };
  noite.addEventListener('change',mostra);mostra();
});
}
