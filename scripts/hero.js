{
/* ---------- título: cada linha ocupa exatamente a mesma largura ---------- */
const h1=$('h1'), linhas=$$('.l');
const ajusta=()=>{
  const w=h1.clientWidth;
  for(const l of linhas){l.style.fontSize='100px';l.style.fontSize=100*w/l.offsetWidth+'px'}
};
ajusta();
document.fonts.ready.then(()=>{ajusta();h1.classList.add('abre')});
addEventListener('resize',ajusta);

/* ---------- padrão geométrico animado ---------- */
let pausado=calmo.matches;
let noite=false;const leNoite=()=>{noite=getComputedStyle(document.documentElement).getPropertyValue('--noite').trim()==='1'};leNoite();
const telas=$$('.tiles').map(cv=>{
  const c=cv.getContext('2d'); let S,cols,rows,peças=[],vis=false;
  const verde='green' in cv.dataset;
  const monta=()=>{
    const r=cv.getBoundingClientRect(), d=Math.min(devicePixelRatio||1,2,Math.sqrt(2.6e6/(r.width*r.height))); // teto de pixels: leve em 4K e ultrawide
    cv.width=r.width*d; cv.height=r.height*d; c.setTransform(d,0,0,d,0,0);
    S=Math.max(76,Math.min(170,Math.sqrt(r.width*r.height)/9)); cols=Math.ceil(r.width/S); rows=Math.ceil(r.height/S);
    S=r.width/cols; rows=Math.ceil(r.height/S);
    const livres=[...cv.parentElement.querySelectorAll('[data-clear]')].map(e=>{const b=e.getBoundingClientRect();return [b.left-r.left-8,b.top-r.top-8,b.right-r.left+8,b.bottom-r.top+8]});
    peças=[];
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
      const n=(x*7+y*13+x*y*3)%11, bate=livres.some(b=>x*S<b[2]&&(x+1)*S>b[0]&&y*S<b[3]&&(y+1)*S>b[1]);
      /* verde só onde não há texto; o resto apenas escurece o magenta, então o contraste só sobe */
      peças.push({x,y,f:n%5,a:(x*3+y*5)%4,cor:verde&&!bate&&n%4===1?'#5BD100':n%3?`rgba(14,11,20,${noite?.42:.17})`:`rgba(14,11,20,${noite?.74:.36})`});
    }
  };
  const pinta=t=>{
    c.fillStyle='#C300D1'; c.fillRect(0,0,cols*S,rows*S);
    for(const p of peças){
      const f=t/2600-(p.x+p.y)*.09, i=Math.floor(f), k=Math.min(1,(f-i)*2.4), e=k<.5?4*k*k*k:1-((-2*k+2)**3)/2;
      c.save(); c.translate((p.x+.5)*S,(p.y+.5)*S); c.rotate((p.a+i+e)*Math.PI/2); c.fillStyle=p.cor; c.beginPath();
      const h=S/2;
      if(p.f===0){c.moveTo(-h,-h);c.arc(-h,-h,S,0,Math.PI/2)}
      else if(p.f===1){c.arc(-h,0,h,-Math.PI/2,Math.PI/2)}
      else if(p.f===2){c.moveTo(-h,-h);c.lineTo(h,-h);c.lineTo(-h,h)}
      else if(p.f===3){c.arc(0,0,h*.62,0,7)}
      else{c.moveTo(-h,-h);c.arc(-h,-h,h,0,Math.PI/2);c.moveTo(h,h);c.arc(h,h,h,Math.PI,Math.PI*1.5)}
      c.fill(); c.restore();
    }
  };
  const o={monta,pinta,get vis(){return vis}};
  new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(cv);
  const ro=new ResizeObserver(()=>{monta();pinta(relogio)});ro.observe(cv);cv.parentElement.querySelectorAll('[data-clear]').forEach(e=>ro.observe(e));
  return o;
});
let relogio=2600,antes=0;
const laço=t=>{ if(t-antes<30){requestAnimationFrame(laço);return} if(!pausado){relogio+=Math.min(60,t-antes);for(const o of telas)if(o.vis)o.pinta(relogio)} antes=t; requestAnimationFrame(laço)};
document.fonts.ready.then(()=>{for(const o of telas){o.monta();o.pinta(relogio)}requestAnimationFrame(laço)});
const pausa=$('.pause');
const rotulo=()=>{pausa.textContent=pausado?'Retomar animação':'Pausar animação'};
pausa.removeAttribute('aria-pressed'); rotulo();
pausa.onclick=()=>{pausado=!pausado;rotulo()};

const trocaTema=()=>{leNoite();for(const o of telas){o.monta();o.pinta(relogio)}};
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',trocaTema);
new MutationObserver(trocaTema).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
}
