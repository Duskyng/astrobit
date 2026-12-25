{
/* ---------- contato ---------- */
const form=$('#form'),msgs={nome:'Escreva seu nome.',empresa:'Escreva o nome da empresa.',retorno:'Digite um telefone com DDD ou um e-mail completo.',mensagem:'Descreva em uma frase o que você precisa.'};
const valido=c=>c.id==='retorno'?/^\S+@\S+\.\S+$/.test(c.value.trim())||c.value.replace(/\D/g,'').length>=10:!!c.value.trim();
const checa=c=>{const ok=valido(c);c.setAttribute('aria-invalid',!ok);$('#e-'+c.id).textContent=ok?'':msgs[c.id];return ok};
const campos=Object.keys(msgs).map(i=>document.getElementById(i));
form.addEventListener('input',e=>{if(e.target.getAttribute('aria-invalid')==='true')checa(e.target)});
form.addEventListener('submit',e=>{
  e.preventDefault();const ruins=campos.filter(c=>!checa(c));if(ruins.length){ruins[0].focus();return}
  const [n,m,r,t]=campos.map(c=>c.value.trim());
  $('#texto').textContent=`Olá! Sou ${n}, da ${m}.\n${t}\nMeu contato: ${r}`;
  location.href=`mailto:contato@astrobit.com.br?subject=${encodeURIComponent('Contato pelo site: '+m)}&body=${encodeURIComponent($('#texto').textContent.replace(/\n/g,'\r\n'))}`;
  const p=$('#pronto');p.hidden=false;$('#copiado').textContent='';p.focus({preventScroll:true});p.scrollIntoView({block:'nearest'});
});
$('#copiar').onclick=async()=>{try{await navigator.clipboard.writeText($('#texto').textContent);$('#copiado').textContent='Copiado'}catch{$('#copiado').textContent='Selecione o texto e copie'}};
}
