{
/* ---------- consulta de domínio (RDAP público: 404 = sem registro, 200 = registrado) ---------- */
const limpa=v=>semAcento(v.trim().toLowerCase()).replace(/^https?:\/\//,'').replace(/^www\./,'').replace(/^.*@/,'').split(/[/?#]/)[0].replace(/[^a-z0-9.-]/g,'').replace(/^[.-]+|[.-]+$/g,'');
const servidor=d=>d.endsWith('.br')?'https://rdap.registro.br/domain/':d.endsWith('.com')?'https://rdap.verisign.com/com/v1/domain/':d.endsWith('.net')?'https://rdap.verisign.com/net/v1/domain/':null;
const consulta=async d=>{
  const s=servidor(d); if(!s)return 'fora';
  try{const r=await fetch(s+d,{signal:AbortSignal.timeout(9000)});return r.status===404?'livre':r.ok?'ocupado':'erro'}catch{return 'erro'}
};
const txt={livre:'Livre',ocupado:'Já registrado',erro:'Sem resposta',fora:'Extensão não consultada aqui'};
const ico={livre:'M5 12l5 5 9-10',ocupado:'M6 6l12 12M18 6L6 18',erro:'M12 5v8M12 18v.5',fora:'M12 5v8M12 18v.5'};
const campo=$('#dominio'),lista=$('#resultados');let vez=0;
$('#busca').addEventListener('submit',async e=>{
  e.preventDefault();
  const v=limpa(campo.value),p=v.split('.'),nome=p[0],erro=$('#dominio-erro'),st=$('#dominio-status');
  const ok=/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])$/.test(nome)&&p.every(Boolean);
  erro.textContent=ok?'':'Digite um nome com pelo menos 2 letras ou números, como exemplo.';
  campo.setAttribute('aria-invalid',!ok); if(!ok){lista.hidden=true;$('#busca').classList.remove('temres');campo.focus();return}
  const alvo=p.length>1?v:nome+'.com.br', doms=[...new Set([alvo,nome+'.com.br',nome+'.com'])], b=e.submitter||$('#busca button'),n=++vez;
  $('#eco').textContent=alvo;
  b.textContent='Consultando…';st.textContent='Consultando';
  const res=await Promise.all(doms.map(consulta)); if(n!==vez)return;
  b.textContent='Consultar';
  lista.replaceChildren(...doms.map((d,i)=>{
    const li=document.createElement('li');li.className=res[i];
    const nm=document.createElement('b');nm.textContent=d;
    const t=document.createElement('span');t.className='tag';t.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ico[res[i]]}"/></svg>`;t.append(txt[res[i]]);
    li.append(nm,' ',t);return li}));
  const nota=document.createElement('li');nota.className='nota';
  const falhou=res.every(r=>r==='erro');
  nota.append(falhou?'A consulta não respondeu. Tente de novo ou veja direto no ':'Confirme antes de registrar no ');
  const a=document.createElement('a');a.href='https://registro.br/';a.target='_blank';a.rel='noopener';a.textContent='Registro.br (abre em nova aba)';nota.append(a,'.');lista.append(nota);
  lista.hidden=false;$('#busca').classList.add('temres');lista.style.animation='none';lista.offsetWidth;lista.style.animation='';
  lista.scrollIntoView({block:'nearest'});
  st.textContent=doms.map((d,i)=>`${d}: ${txt[res[i]]}`).join('. ')+'.';
});
}
