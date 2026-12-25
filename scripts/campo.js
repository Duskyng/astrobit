{
/* ---------- campo de cor contínuo: assenta em poucos segundos e para (WCAG 2.2.2 dispensa botão) ---------- */
const DURA=4200,W=256,H=144;
/* x, y, raio, opacidade, paradas do degradê [posição, cor]. Anel escuro em volta de um brilho rosa. */
const R='#231833',T='#0E0B14';
const manchas=[
  [.30,.55,.75,.55,[[0,T],[1,T+'00']]],
  [.86,.34,.66,1,[[0,'#7E2652'],[.28,'#B02E67'],[.46,'#6E2450'],[.60,T],[.74,R],[.86,'#8C2A59'],[1,R+'00']]],
  [-.06,1.10,.44,.95,[[0,'#FA458B'],[.42,'#A52A63'],[1,R+'00']]],
  [.88,1.17,.36,1,[[0,'#F1FD75'],[.40,'#F9A07F'],[.66,'#FA458B'],[1,'#8C2A5900']]]];
for(const el of $$('.campo')){
  const tela=el.querySelector('canvas'),c=tela.getContext('2d'),of=document.createElement('canvas'),o=of.getContext('2d');of.width=W;of.height=H;
  const pinta=k=>{ // k: 0 = desalinhado, 1 = assentado
    const w=tela.width,h=tela.height,r=1-(1-k)**3;
    o.globalAlpha=1;o.fillStyle='#231833';o.fillRect(0,0,W,H);
    manchas.forEach(([x,y,raio,a,cores],i)=>{
      const X=(x+(1-r)*.16*Math.sin(i*2.1+1))*W,Y=(y+(1-r)*.2*Math.cos(i*1.7))*H,R=raio*W*(.8+.2*r),g=o.createRadialGradient(X,Y,0,X,Y,R);
      for(const [p,cor] of cores)g.addColorStop(p,cor);o.globalAlpha=a;o.fillStyle=g;o.fillRect(0,0,W,H)});
    c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
    // cada linha desliza um pouco em relação à anterior, formando uma onda sem cortes
    const s=W*.8;
    for(let y=0;y<h;y++){const v=y/h,desl=W*.1*(1+(.55+.45*(1-r))*Math.sin(v*4.2+.6+(1-r)*2.2));c.drawImage(of,desl,Math.min(H-1,v*H),s,1,0,y,w,1)}
  };
  let k=calmo.matches?1:0,ini=0,andando=false;
  const passo=t=>{ini||=t;k=Math.min(1,(t-ini)/DURA);pinta(k);if(k<1)requestAnimationFrame(passo);else andando=false};
  new ResizeObserver(()=>{tela.width=320;tela.height=Math.max(60,Math.min(400,Math.round(320*el.clientHeight/el.clientWidth)));if(!andando)pinta(k)}).observe(el);
  new IntersectionObserver((v,obs)=>{if(!v[0].isIntersecting)return;obs.disconnect();if(!calmo.matches){andando=true;requestAnimationFrame(passo)}},{threshold:.15}).observe(el);
}
}
