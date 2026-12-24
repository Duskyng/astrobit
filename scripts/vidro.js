{
/* ---------- vidro líquido: refração na borda (Chromium); os demais ficam com o desfoque ---------- */
if(/Chrome\//.test(navigator.userAgent)&&!matchMedia('(prefers-reduced-transparency:reduce)').matches){
  const lente=(el,id)=>{
    const w=el.offsetWidth,h=el.offsetHeight; if(!w||!h)return;
    const q=2,W=Math.ceil(w/q),H=Math.ceil(h/q),cv=document.createElement('canvas');cv.width=W;cv.height=H;
    const c=cv.getContext('2d'),im=c.createImageData(W,H),R=Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||20,w/2,h/2),B=Math.min(26,h/2);
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const px=x*q-w/2,py=y*q-h/2,qx=Math.abs(px)-(w/2-R),qy=Math.abs(py)-(h/2-R);
      const mx=Math.max(qx,0),my=Math.max(qy,0),l=Math.hypot(mx,my),d=R-l-Math.min(Math.max(qx,qy),0);
      let nx=0,ny=0; if(l){nx=mx/l*Math.sign(px);ny=my/l*Math.sign(py)}else if(qx>qy)nx=Math.sign(px);else ny=Math.sign(py);
      const m=d<B?(1-Math.max(0,d)/B)**2:0,i=(y*W+x)*4;
      im.data[i]=128-nx*m*127;im.data[i+1]=128-ny*m*127;im.data[i+2]=128;im.data[i+3]=255;
    }
    c.putImageData(im,0,0);
    let f=document.getElementById(id);
    if(!f){f=document.createElementNS('http://www.w3.org/2000/svg','filter');f.id=id;$('#lentes').append(f)}
    f.setAttribute('filterUnits','userSpaceOnUse');f.setAttribute('color-interpolation-filters','sRGB');
    for(const [k,v] of [['x',0],['y',0],['width',w],['height',h]])f.setAttribute(k,v);
    f.innerHTML=`<feImage href="${cv.toDataURL()}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="70" xChannelSelector="R" yChannelSelector="G"/>`;
    el.style.backdropFilter=`blur(3px) url(#${id}) saturate(1.7)`;
  };
  $$('.glass').forEach((el,i)=>{let t;new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(()=>lente(el,'lente'+i),80)}).observe(el)});
}
}
