(() => {
const PI=Math.PI,TAU=PI*2,unit=t=>Math.max(0,Math.min(1,t)),mix=(t,n,s)=>t+(n-t)*s;function smooth(t,n,s){const o=unit((t-n)/(s-n));return o*o*(3-2*o)}let seed=4217;function rng(){return seed=Math.imul(1664525,seed)+1013904223>>>0,seed/4294967296}const swarm=[];for(let t=0;t<4900;t++){let n,s;const o=t%4;if(t<1990)o===0?(n=-20,s=rng()*54-27):o===1?(s=-27,n=rng()*28-20):o===2?(n=20,s=-15+rng()*42):(s=27,n=rng()*40-20);else if(t<2600)t%3===0?(n=8+rng()*12,s=n-35):t%3===1?(n=8,s=-27+rng()*12):(n=8+rng()*12,s=-15);else if(t<3260)n=rng()*23-11.5,s=1+Math.floor(rng()*3)*6+(rng()-.5)*1.4;else do n=rng()*40-20,s=rng()*54-27;while(s<n-35);const a=t%3-1;swarm.push({x:n,y:s,j:a,u:rng(),v:rng(),w:rng(),a:rng()*TAU,phase:rng()*.13,size:.31+rng()*.69,edge:t<3260})}const cache12=new Map;function sample12(t,n=!1){if(!t?.startsWith("data:image/"))return Promise.resolve(null);const s=n?"page:"+t:t;if(cache12.has(s))return cache12.get(s);const o=new Promise(a=>{const i=new Image;i.onerror=()=>a(null),i.onload=()=>{const c=i.naturalWidth/i.naturalHeight,m=Math.min(96,67*c),w=m/c,l=Math.max(1,Math.min(swarm.length,Math.round(Math.sqrt(swarm.length*c)))),u=Math.max(1,Math.floor(swarm.length/l)),d=document.createElement("canvas");d.width=l,d.height=u;const z=d.getContext("2d",{willReadFrequently:!0});z.drawImage(i,0,0,l,u);const g=z.getImageData(0,0,l,u).data,P=[];for(let h=0;h<l*u;h++){const x=(h%l+.5)/l,f=(Math.floor(h/l)+.5)/u,R=(x-.5)*m,b=(f-.5)*w,e=h*4;if(g[e+3]<5)continue;const M=swarm[h*1741%swarm.length],r=g[e],v=g[e+1],I=g[e+2],k=(r*54+v*183+I*19)/65280,q=Math.min(x,f,1-x,1-f)<.022,j=n?0:(q?.5:.1)*smooth(k,.68,.98),A="rgb("+Math.round(r*(1-j))+","+Math.round(v*(1-j))+","+Math.round(I*(1-j))+")";P.push({...M,x:R,y:b,color:A,alpha:g[e+3]/255,tail06:M.w**7})}a({src:t,im:i,w:m,h:w,paper:n,dots:P,sx:m/l,sy:w/u})},i.src=t});return cache12.set(s,o),cache12.size>5&&cache12.delete(cache12.keys().next().value),o}
// Project the sampled layers back onto the image plane. The final frame is
// the decoded source itself, so even a slider parked at 100% stays sharp.
// Ease the most distant particles inside the canvas, without clipping
// their path against the top and bottom edges of the narrow preview.
function fitDepth(y) {
  const distance = Math.abs(y);
  return distance < 30 ? y : Math.sign(y) * (30 + 12 * Math.tanh((distance - 30)/12));
}
function scatter13(ctx, model, progress, opacity) {
  if (!model || opacity <= 0) return;
  const {w, h, im, dots, sx, sy} = model;
  const t = unit(progress);
  const spread = smooth(t, .065, .23);
  const settle = smooth(t, .40, .80);
  const reveal = smooth(t, .62, .85);
  const breakup = smooth(t, .065, .15);
  const photograph = 1 - breakup + reveal;
  ctx.save();
  ctx.translate(104,44);
  if (photograph > 0) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(-w/2,-h/2,w,h,Math.min(4,w/2,h/2));
    ctx.clip();
    ctx.globalAlpha = opacity * photograph;
    ctx.drawImage(im,-w/2,-h/2,w,h);
    ctx.restore();
  }
  if (breakup > 0 && reveal < 1) {
    // Keep the first turn and three depth layers. Brake before an edge-on
    // flip, then let each sample find its source coordinate at its own pace.
    const yaw = 1.02 * smooth(t,.063,.445) * (1-settle);
    const sine = Math.sin(yaw);
    const angle = 8*t;
    for (const p of dots) {
      const arrival = smooth(t,.39 + p.phase*.75,.71 + p.phase*.70);
      const lift = smooth(t,.058+p.phase,.33+p.phase) * (1-arrival);
      const depth = p.j * lift * 35;
      const scale = 1 + .13 * lift;
      const theta = yaw + p.j * lift * .52;
      const x = p.x * scale;
      const z = depth*Math.cos(theta) - x*Math.sin(theta);
      const perspective = 190 / (190-z);
      const wave = Math.sin(lift*PI)**2;
      const drift = (.16+1.9*lift+12*wave) * p.u*p.u;
      const tail = wave*p.tail06;
      const dx = (x*Math.cos(theta)+depth*sine+p.j*8*lift)*perspective
        + tail*62*Math.sin(p.a+angle) + drift*Math.sin(p.a+7*t+p.y*.055);
      const dy = (p.y*scale+z*.17*lift+p.j*1.8*lift)*perspective
        + tail*12*Math.cos(p.a+angle) + drift*.73*Math.cos(p.a+9*t+p.x*.04);
      const airborne = spread*(1-arrival);
      const px = mix(p.x,dx,airborne), py = mix(p.y,fitDepth(dy),airborne);
      const dust = 1.46*p.size*(1-.43*tail)*Math.min(1.28,perspective);
      const width = mix(sx+.35,dust,airborne), height = mix(sy+.35,dust,airborne);
      ctx.globalAlpha = opacity * breakup * (1-reveal) * p.alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(px-width/2,py-height/2,width,height);
    }
  }
  ctx.restore();
}
window.pixels22 = {sample:sample12, draw:scatter13, smooth};
})();
