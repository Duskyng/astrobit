/* claro, escuro ou automático (segue o aparelho). Carregado no <head> para a página não piscar. */
{
const raiz=document.documentElement,guarda=v=>{try{v?localStorage.setItem('tema',v):localStorage.removeItem('tema')}catch{}};
let escolha='';try{escolha=localStorage.getItem('tema')||''}catch{}
if(escolha!=='light'&&escolha!=='dark')escolha='';
if(escolha)raiz.dataset.theme=escolha;
const noite=matchMedia('(prefers-color-scheme:dark)');
addEventListener('DOMContentLoaded',()=>{
  const botao=document.getElementById('tema'),radios=[...document.querySelectorAll('[name=aparencia]')];
  const escuro=()=>raiz.dataset.theme?raiz.dataset.theme==='dark':noite.matches;
  const mostra=()=>{botao.setAttribute('aria-pressed',escuro());for(const r of radios)r.checked=r.value===escolha};
  const muda=v=>{escolha=v;if(v)raiz.dataset.theme=v;else delete raiz.dataset.theme;guarda(v);mostra()};
  botao.onclick=()=>muda(escuro()?'light':'dark');
  for(const r of radios)r.onchange=()=>muda(r.value);
  noite.addEventListener('change',mostra);mostra();
});
}
