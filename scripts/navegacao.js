{
/* ---------- navegação ---------- */
const menu=$('#menu'),links=$('#links');
const abreMenu=v=>{menu.setAttribute('aria-expanded',v);links.classList.toggle('open',v)};
menu.onclick=()=>abreMenu(menu.getAttribute('aria-expanded')!=='true');
links.addEventListener('click',e=>{if(e.target.closest('a'))abreMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&links.classList.contains('open')){abreMenu(false);menu.focus()}});
document.addEventListener('pointerdown',e=>{if(!e.target.closest('#nav'))abreMenu(false)});
const secoes=$$('main section'),itens=$$('#links a');
const marca=()=>{
  const y=innerHeight*.4; let a=''; for(const s of secoes)if(s.getBoundingClientRect().top<=y)a=s.id;
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)a='contato';
  for(const i of itens)i.hash==='#'+a?i.setAttribute('aria-current','true'):i.removeAttribute('aria-current');
};

/* ---------- texto que ganha tinta no scroll ---------- */
const ink=$('#ink');
const frase=ink.textContent; ink.textContent='';
const lida=document.createElement('span');lida.className='sr';lida.style.color='inherit';lida.textContent=frase;
const vista=document.createElement('span');vista.setAttribute('aria-hidden','true');vista.style.color='inherit';
const pal=frase.split(' ').map(p=>{const s=document.createElement('span');s.textContent=p;vista.append(s,' ');return s});
ink.append(lida,vista);
const tinge=()=>{const r=ink.getBoundingClientRect(),p=(innerHeight*.88-r.top)/(r.height+innerHeight*.3);pal.forEach((s,i)=>s.classList.toggle('on',calmo.matches||p>i/pal.length))};
let fila=0;const nav=$('#nav'),rola=()=>{if(!fila)fila=requestAnimationFrame(()=>{fila=0;nav.classList.toggle('topo',scrollY<8);marca();tinge()})};
addEventListener('scroll',rola,{passive:true});addEventListener('resize',rola);rola();
}
