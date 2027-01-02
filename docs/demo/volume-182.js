/* Interactive illustration. The only file measurements are the public demo samples. */
(() => {
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), blend=(a,b,t)=>a+(b-a)*t;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  // Shared by the public illustrations. This choice only affects drawing.
  const motionKey='minusbyte.demo.motion';
  let style='surf';
  try{if(localStorage.getItem(motionKey)==='tide')style='tide'}catch{}
  const changeMotion=value=>{
    style=value==='tide'?'tide':'surf';
    document.querySelectorAll('[data-motion-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.motionMode===style)));
    window.dispatchEvent(new Event('sample-motion'));
  };
  window.addEventListener('storage',e=>{if(e.key===motionKey)changeMotion(e.newValue)});
  window.demoMotion={
    current:()=>style,
    select:value=>{changeMotion(value);try{localStorage.setItem(motionKey,style)}catch{}}
  };
  function water(ctx,length,t,weights,labels){
    if(length<6)return;
    ctx.save();
    ctx.beginPath();ctx.rect(0,-14,length-3,28);ctx.clip();
    const ripple=style==='tide', scale=weights[0]*.68+weights[1]+weights[2]*1.23;
    const warm=weights[0]-weights[2], rate=1+weights[2]*.44;
    const cell=3.5;
    for(let row=0;row<8;row++){
      const y=row*cell-14;
      for(let j=0;j*cell<length-3;j++){
        const x=j*cell, r=x/length;
        const wave=Math.sin(x*.06-t*2.05+Math.cos(y*.16+t*.58))*.57+Math.cos(.109*x-.21*y-t*rate)*.43;
        const mask=labels.some(cx=>Math.abs(x+1.7-cx)<21&&Math.abs(y+1.7)<6.6)?.15:1;
        const grain=.5+.5*Math.cos(77.143*j+row*11.703+t*.87);
        const strength=scale*(.29+.71*r)*mask;
        const level=ripple?wave:Math.sin(x*.044-t*1.45+row*.64)*.36+grain*.84+wave*.34-.35;
        ctx.fillStyle=level<0?'#142d98':'#fff';
        ctx.globalAlpha=Math.min(.55,Math.abs(level)*strength*(ripple?.25:.39));
        ctx.fillRect(x,y,ripple?cell:cell-.23,ripple?cell:cell-.23);
        if(!ripple&&grain>.67){
          const p=Math.max(0,Math.sin(t*1.66-j*.29-row*.77+grain*2));
          ctx.fillStyle='#fff';ctx.globalAlpha=Math.min(.85,p*p*strength*(grain-.67)*2.38);
          const size=1.6+.7*p+.35*warm;ctx.fillRect(x+.6,y+.6,size,size)
        }
      }
    }
    if(ripple)for(let k=0;k<2;k++){
      ctx.beginPath();
      for(let x=0;x<length;x+=2){
        const f=x/length, y=(k?4:-4)+(2+4*f)*Math.sin(.057*x-t*(k?1.88:2.15)+k*2.5);
        if(!x)ctx.moveTo(x,y);else ctx.lineTo(x,y)
      }
      const light=ctx.createLinearGradient(0,0,length,0);
      light.addColorStop(0,'#ffffff1e');light.addColorStop(1,'#ffffff87');
      ctx.globalAlpha=.75;ctx.lineWidth=1.05;ctx.strokeStyle=light;ctx.stroke();
    }
    ctx.restore()
  }
  const ranges=[
    ['#91f3e3','#59e4ca','#14b79c','#00846c'],
    ['#84efe5','#54ccfb','#205aff','#1056ee'],
    ['#8df4e1','#4bafff','#773dfa','#6332d9'],
    ['#e2edf6','#cfdeed','#adbed0','#40566e']
  ].map(c=>c.map(h=>h.slice(1).match(/../g).map(n=>parseInt(n,16))));
  const asSize=n=>n<1e6?Math.round(n/1000)+' KB':(n/1e6).toFixed(2)+' MB';
  const width=400,left=14,span=372,mid=97;
  const theme='<style>'+
  ':host{display:block;position:relative;aspect-ratio:400/166;user-select:none;-webkit-user-select:none}'+
  '.box{position:absolute;top:0;left:0;width:400px;height:166px;transform-origin:0 0;font:500 12px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;color:#142b43}'+
  '*{box-sizing:border-box}canvas,.read,.rail,.tag,.end,.fine,button{position:absolute}button{font:inherit;color:inherit;cursor:pointer;background:none;appearance:none;letter-spacing:0;border:none;padding:0;line-height:1.2}'+
  'button:focus-visible,.tag:focus-visible{outline:2px solid #1462e7;outline-offset:2px}button:hover{filter:brightness(.95)}'+
  'canvas{inset:0;width:400px;height:166px;pointer-events:none}'+
  '.read{display:flex;left:13px;top:15px;height:34px;align-items:center;gap:13px;white-space:nowrap;border-radius:7px}'+
  '.read b{font:400 32px/1 "Lime Grid",monospace;letter-spacing:-1.3px;color:#0b223c;font-variant-numeric:tabular-nums}'+
  '.saving,.fine{border-radius:20px;font:600 12px/22px -apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif}'+
  '.saving{display:inline-block;min-width:70px;padding:0 9px;background:#e8f7ee;color:#008352}.original{color:#475c78;background:#eef3f9}'+
  '.fine{display:flex;gap:6px;align-items:center;justify-content:center;top:19px;right:15px;height:26px;width:67px;background:#f0f2f7}.fine[aria-pressed=true]{background:#142c48;color:white}'+
  '.rail{left:0;top:54px;width:100%;height:74px;touch-action:none;cursor:ew-resize}'+
  '.box:not(.tuning) .rail,.box:not(.tuning) .tag{cursor:pointer}.box:not(.tuning) .tag{pointer-events:none}.box:not(.tuning) .end,.tuning .rail button{display:none}.rail button{height:35px;top:26px;font-size:12px;font-weight:650;line-height:1;white-space:nowrap;border-radius:15px}'+
  '.en button[data-i]{font-size:11.5px;letter-spacing:-.35px}.en button[data-i="1"]{font-size:10.7px}'+
  'button[data-i="1"] span:after{display:inline-block;width:4px;height:4px;content:"";margin-left:3px;vertical-align:3px;background:currentColor}'+
  '.rail button:active span{transform:scale(.96)}.rail button span{display:inline-block;transition:transform .16s}'+
  '.tag{top:-5px;height:17px;width:43px;border-radius:13px;text-align:center;font:650 10px/17px -apple-system,BlinkMacSystemFont,sans-serif;font-variant-numeric:tabular-nums;color:white;cursor:grab}'+
  '.rail:active,.rail:active *{cursor:grabbing}.end{display:flex;justify-content:space-between;inset:124px 14px auto;color:#748196;font-size:11.3px;font-weight:400}'+
  '</style>';
  function build(host,commit,cap){
    const root=host.attachShadow({mode:'open'});
    root.innerHTML=theme+'<div class="box"><canvas width="1200" height="498" aria-hidden="true"></canvas>'+
      '<button class="read"><b></b><span class="saving"></span></button>'+
      '<button class="fine" aria-pressed="false"><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.45" aria-hidden="true"><path d="M1 5h3m4 0h7M1 11h7m4 0h3"/><circle cx="6" cy="5" r="1.8"/><circle cx="10" cy="11" r="1.8"/></svg><span></span></button>'+
      '<div class="rail">'+[0,1,2].map(i=>'<button data-i="'+i+'"><span></span></button>').join('')+
      '<div class="tag" tabindex="0" role="slider" aria-orientation="horizontal"></div></div><div class="end"><span>0 KB</span><span></span></div></div>';
    const at=q=>root.querySelector(q),box=at('.box'),rail=at('.rail'),tag=at('.tag'),g=at('canvas').getContext('2d');
    const buttons=[...rail.querySelectorAll('button')],fine=at('.fine'),read=at('.read'),badge=at('.saving');
    g.scale(3,3);
    const resize=()=>box.style.transform='scale('+(host.clientWidth||400)/width+')';
    new ResizeObserver(resize).observe(host);resize();
    let view=false,job=0,params,model,anim,last=0,phase=0,touch,precise=false;
    let seed=1907;
    const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
    const dust=Array.from({length:272},()=>[rand(),rand(),rand(),rand(),rand()]);
    function geometry(r,mode){
      const step=span/3, u=precise?span*r:step*Math.min(3,mode+1);
      return [u,0,step,step*2,span,+(!precise&&mode!==0),+(!precise&&mode!==1),
        ...ranges[mode].flat(),...[0,1,2].map(n=>+(n===mode))];
    }
    function draw(){
      if(!model)return;
      const [u,o,a,b,c,fa,fb]=model,x=left+u;
      const color=i=>'rgb('+model.slice(7+3*i,10+3*i).map(Math.round).join(',')+')';
      const ink=color(3),labels=[o,a,b,c],washed=params.q===100;
      const weights=model.slice(19),level=weights[1]+weights[2]*2;
      const idx=params.presets.indexOf(params.q), row=params.table.find(k=>k.q===params.q);
      const bytes=precise&&touch?.drag?Math.round(u/span*params.raw):row.bytes;
      const fraction=Math.round(1000*bytes/params.raw);
      const exact=(washed||touch?.drag)&&fraction===1000;
      const pct=exact?'100%':(fraction/10).toFixed(1)+'%';
      const text=((params.est||(precise&&touch?.drag))&&!exact?'≈':'')+asSize(bytes);
      const put=(el,str)=>{if(el.textContent!==str)el.textContent=str};
      const summary=optSummary()&&!precise;
      function optSummary(){return host.hasAttribute('data-presets')}
      const b1=at('.read b')
      b1.style.cssText=summary?'font:600 14px -apple-system,sans-serif;letter-spacing:0':''
      badge.style.cssText=summary?'background:transparent;padding:0;color:'+ink+';font-size:14px;text-align:left':''
      read.style.gap=summary?'8px':''
      put(b1,summary?(params.en?'Preset':'压缩档位'):text);
      put(badge,summary?(idx===-1?exact?(params.en?'Original':'原件'):'Q'+params.q:(params.en?['Lite','Balanced','Fine']:['轻量','均衡','精细'])[idx]):exact?(params.en?'Original':'原件'):(params.en?'Save ':'省 ')+((1000-fraction)/10).toFixed(1)+'%');
      badge.classList.toggle('original',exact);
      const hint=idx<0?'Q'+params.q:(params.en?['Small','Best','Fine']:['更小','推荐','细节'])[idx];
      const tagX=precise?x:x-span/6;
      tag.style.left=clamp(tagX-21.5,1,356)+'px';tag.style.background=ink;
      put(tag,precise?pct:washed?(params.en?'Original':'原件'):hint);
      g.clearRect(0,0,400,166);
      g.save();
      g.translate(left,mid);
      // Shallow folds contract independently of the moving thumb.
      g.beginPath();g.moveTo(14,-14);
      const seam=(p,f,side)=>{
        const w=Math.max(0,Math.min(21,p-14,span-14-p,Math.abs(p-u)-13,(b-a)/2));
        if(!w)return;
        const t=side*14,j=t-side*3.1*f*clamp(w/13);
        g.lineTo(p+side*w,t);
        g.bezierCurveTo(p+side*w*.46,t,p+side*w*.46,j,p,j);
        g.bezierCurveTo(p-side*w*.46,j,p-side*w*.46,t,p-side*w,t)
      };
      seam(a,fa,-1);seam(b,fb,-1);
      g.lineTo(span-14,-14);g.arc(span-14,0,14,-Math.PI/2,Math.PI/2);
      seam(b,fb,1);seam(a,fa,1);
      g.lineTo(14,14);g.arc(14,0,14,Math.PI/2,Math.PI*1.5);g.closePath();g.clip();
      const rest=g.createLinearGradient(0,-14,0,14);
      rest.addColorStop(0,'#eff3f9');rest.addColorStop(1,'#e2ebf7');
      g.fillStyle=rest;g.fillRect(0,-14,span,28);
      const grad=g.createLinearGradient(0,-5,Math.max(u,1),7);
      [0,.52,1].forEach((pos,i)=>grad.addColorStop(pos,color(i)));
      g.fillStyle=grad;g.fillRect(0,-14,u,28);
      const sheen=g.createLinearGradient(0,-14,0,5);
      sheen.addColorStop(0,'#ffffff50');sheen.addColorStop(.4,'#ffffff0a');sheen.addColorStop(1,'#ffffff00');
      g.fillStyle=sheen;g.fillRect(0,-14,u,28);
      const centers=buttons.map((btn,i)=>{
        const lo=labels[i],hi=labels[i+1],center=(lo+hi)/2;
        const white=level>1.45 && i===2 && center<u && !washed;
        btn.style.left=(left+lo)+'px';btn.style.width=(hi-lo)+'px';
        btn.style.color=white?'white':'#112942';
        return center
      });
      if(!precise && u<span-4){
        g.fillStyle='white';g.beginPath();g.roundRect(u-4,-15,8,30,4);g.fill()
      }
      if(!washed||touch?.drag){
        water(g,u,phase,weights,precise?[]:centers);
        const count=160*(1+.7*weights[2]),reach=Math.max(0,u-4);
        g.fillStyle='#ffffff';
        for(let j=0;j<count;j++){
          const [t,k,h,v,z]=dust[j],life=(t+phase*(.1+.25*h))%1;
          const dx=reach*(1-life)**1.2;
          const px=u-3-dx,py=(k-.5)*(21+weights[0]*(life*12-5)+weights[2]*(7-19*life))+Math.sin(phase*1.9+z*19+life*7)*(1+weights[0]*2);
          const alpha=Math.min(1,life*6,(1-life)*10,clamp((14-Math.abs(py))/4));
          const near=centers.some((p,i)=>Math.abs(p-px)<(params.en&&i===1?26:14)&&Math.abs(py)<6);
          const size=(.35+1.27*v*v)*(.55*weights[0]+.9*weights[1]+1.3*weights[2]);
          g.globalAlpha=clamp((.33+.67*life)*(style==='surf'?1:.6)*alpha*(near?.08:1)*(.44+.33*Math.sin(h*36+phase*2.1)+.14*z));
          g.fillRect(px,py,size,size)
        }
      }
      g.restore();
      if(!precise){
        g.fillStyle=ink;g.beginPath();g.moveTo(tagX-6,mid-32);g.lineTo(tagX,mid-26);g.lineTo(tagX+6,mid-32);g.fill();return
      }
      g.save();g.translate(x,mid);
      g.fillStyle=ink;
      const d=clamp(x-21.5,1,356)+21.5-x;
      g.beginPath();g.moveTo(d-10,-32);g.quadraticCurveTo(-.4,-32,-.4,-21);
      g.lineTo(.4,-21);g.quadraticCurveTo(.4,-32,d+10,-32);g.fill();
      g.beginPath();g.moveTo(-18,14);g.bezierCurveTo(-6,14,-4,10,-4,-2);
      g.lineTo(-4,-18);g.arc(0,-18,4,Math.PI,2*Math.PI);g.lineTo(4,-2);
      g.bezierCurveTo(4,10,6,14,18,14);g.closePath();
      g.shadowColor='#13367520';g.shadowBlur=6;g.fillStyle='#fff';g.fill();g.shadowBlur=0;
      g.fillStyle=ink;g.beginPath();g.roundRect(-.75,-18,1.5,10,1);g.fill();g.restore();
    }
    const schedule=()=>{if(!job&&view&&!document.hidden&&params)job=requestAnimationFrame(frame)};
    function frame(){
      // Use the same local time origin for the click and every draw in embedded demos.
      const now=performance.now();
      job=0;if(!params||!view||document.hidden)return;
      if(anim){
        const t=clamp((now-anim.start)/anim.length),ease=t*t*(3-2*t);
        model=anim.starting.map((n,i)=>blend(n,anim.end[i],ease));
        if(t===1)anim=null
      }
      if(!reduced.matches)phase+=Math.min(.05,(now-last)/1000)*(.45*model[19]+model[20]+1.8*model[21]);
      last=now;draw();
      if(anim||(!reduced.matches&&params.q!==100))schedule()
    }
    new IntersectionObserver(([v])=>{view=v.isIntersecting;if(view)schedule()}).observe(host);
    window.addEventListener('sample-motion',schedule);document.addEventListener('visibilitychange',schedule);reduced.addEventListener('change',schedule);
    function set(opt){
      const old=params;params=opt;if(!params){precise=false;anim=touch=null;return}
      const {q,raw,en,table,presets}=opt;
      const now=table.find(k=>k.q===q)||table[0],mode=q===100?3:q<(presets[0]+presets[1])/2?0:q<(presets[1]+presets[2])/2?1:2;
      const r=clamp(now.bytes/raw),end=geometry(r,mode,en);
      const names=en?['Lite','Balanced','Fine']:['轻量','均衡','精细'];
      box.classList.toggle('en',en);
      for(const [i,btn] of buttons.entries()){
        btn.firstElementChild.textContent=names[i];btn.setAttribute('aria-pressed',String(q===presets[i]));
        btn.setAttribute('aria-label',names[i]+(i===1?(en?', recommended':'，推荐'):'')+' · Q'+presets[i]);
      }
      at('.end span:last-child').textContent=asSize(raw);
      box.classList.toggle('tuning',precise);
      fine.setAttribute('aria-pressed',String(precise));
      at('.fine span').textContent=precise?(en?'Done':'完成'):(en?'Tune':'微调');
      fine.title=precise?(en?'Keep this setting and return to presets':'保留当前值并返回三档'):(en?'Fine-tune by size':'按体积微调');
      tag.tabIndex=precise?0:-1;tag.setAttribute('aria-hidden',String(!precise));
      read.title=cap?(en?'Set target size':'指定大小'):'';
      tag.setAttribute('aria-label',en?'Output size':'输出大小');
      tag.setAttribute('aria-valuemin',table[0].q);tag.setAttribute('aria-valuemax',100);
      tag.setAttribute('aria-valuenow',q);tag.setAttribute('aria-valuetext','Q'+q+' · '+asSize(now.bytes)+' · '+(r*100).toFixed(1)+'%');
      if(!old||raw!==old.raw||old.en!==en||!view||reduced.matches||(precise&&touch)){
        anim=null;model=end;draw()
      }else if(q!==old.q||Math.abs(end[0]-(anim?.end||model)[0])>.001){
        anim={starting:model,end,start:performance.now(),length:320};
      }else if(!anim){model=end;draw()}
      schedule()
    }
    fine.onclick=()=>{
      if(!params)return;
      precise=!precise;touch=null;anim=null;
      const value=params;params=null;set(value)
    };
    if(cap)read.onclick=cap;
    else {read.disabled=true;read.style.cursor='default'}
    buttons.forEach((btn,i)=>btn.onclick=e=>{if(!e.detail&&params)commit(params.presets[i])});
    tag.onkeydown=e=>{
      if(!precise||!params)return;const row=params.table,index=row.findIndex(el=>el.q===params.q);
      const next={ArrowLeft:index-1,ArrowRight:index+1,ArrowUp:index+1,ArrowDown:index-1,End:row.length-1,Home:0,PageUp:index+3,PageDown:index-3}[e.key];
      if(next==null)return;e.preventDefault();commit(row[clamp(next,0,row.length-1)].q)
    };
    const local=e=>(e.clientX-rail.getBoundingClientRect().left)*400/rail.getBoundingClientRect().width-left;
    rail.onpointerdown=e=>{
      if(!params||touch||e.button!==0)return;
      e.preventDefault();rail.setPointerCapture(e.pointerId);
      const at=local(e);
      touch={id:e.pointerId,at,start:model[0],button:e.target.closest('button'),grip:e.target===tag||Math.abs(at-model[0])<6,drag:false};
      if(precise)anim=null
    };
    rail.onpointermove=e=>{
      if(!touch||e.pointerId!==touch.id)return;
      if(!precise){
        const n=params.presets[clamp(Math.floor(local(e)*3/span),0,2)];
        if(n!==params.q)commit(n);return
      }
      const diff=local(e)-touch.at;
      if(!touch.drag&&Math.abs(diff)<2)return;
      touch.drag=true;
      const px=clamp(e.shiftKey?touch.start+diff*.25:touch.grip?touch.start+diff:local(e),0,span);
      const aim=px*params.raw/span;
      const near=params.table.reduce((a,b)=>Math.abs(aim-a.bytes)<=Math.abs(aim-b.bytes)?a:b);
      if(near.q!==params.q&&near.q!==100)commit(near.q);
      touch.pick=near.q;
      if(!params)return;
      const active=near.q===100?2:near.q<(params.presets[0]+params.presets[1])/2?0:near.q<(params.presets[1]+params.presets[2])/2?1:2;
      const edge=clamp(px,params.table[0].bytes/params.raw*span,span);
      model=geometry(edge/span,px>=span?3:active,params.en);draw()
    };
    function release(e){
      if(!touch||touch.id!==e.pointerId||!params)return;
      const t=touch;touch=null;
      if(!precise){
        if(e.type==='pointerup'){
          const n=params.presets[clamp(Math.floor(local(e)*3/span),0,2)];
          if(n!==params.q)commit(n);
        }
        set(params);return
      }
      if(!t.drag&&e.type==='pointerup'&&!t.grip){
        const goal=local(e)*params.raw/span;
        commit(params.table.reduce((a,b)=>Math.abs(goal-a.bytes)<Math.abs(goal-b.bytes)?a:b).q)
      }else if(t.drag&&e.type==='pointerup'&&t.pick&&t.pick!==params.q)commit(t.pick);
      else set(params)
    }
    rail.onpointerup=rail.onpointercancel=rail.onlostpointercapture=release;
    return set;
  }
  window.VolumeIllustration=build;
})();
