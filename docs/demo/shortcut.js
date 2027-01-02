// Public illustration. Only the cover and its exported transparent PNG are used here.
(()=>{
const pop=document.createElement('dialog')
pop.setAttribute('aria-labelledby','cutTitle')
pop.innerHTML='<div><strong id="cutTitle"></strong><button aria-label="Close" data-close>×</button></div><section><img id="canvas32" alt=""></section><nav><button id="before32"></button><button id="after32"></button></nav><p id="note32"></p><a id="save32" download="MinusByte-cutout.png" href="MinusByte-cutout.png"></a>'
pop.id='sample-cut'
const css=document.createElement('style')
css.textContent='#sample-cut{position:fixed;inset:0;margin:auto;width:90%;max-width:416px;padding:20px;border:0;border-radius:24px;box-sizing:border-box;background:white;color:#182539;box-shadow:0 12px 36px #10203933;font:14px -apple-system,sans-serif}#sample-cut::backdrop{background:#18283a30;backdrop-filter:blur(5px)}#sample-cut div{display:flex;justify-content:space-between;align-items:center;font-size:17px}#sample-cut section{display:grid;place-items:center;overflow:hidden;margin:18px 0 12px;border-radius:14px;background:repeating-conic-gradient(#e6ebf3 0 25%,#f8f9fc 0 50%) 50%/22px 22px;aspect-ratio:1.18}#sample-cut img{width:100%;display:block}#sample-cut button{background:#f3f5f9;color:#192635;border-radius:12px;font:600 13px -apple-system,sans-serif;padding:9px 15px;cursor:pointer}#sample-cut button[data-close]{font-size:20px;line-height:30px;width:30px;padding:0;border-radius:50%}#sample-cut nav{display:flex;gap:6px}#sample-cut [aria-pressed=true],#sample-cut a{background:#192536;color:white}#sample-cut p{font-size:12px;color:#50657a;margin:14px 0}#sample-cut a{display:block;font-weight:600;text-align:center;line-height:44px;border-radius:14px;text-decoration:none}'
document.head.append(css);document.body.append(pop)
const el=s=>pop.querySelector(s)
function view(after){
 el('img').src=after?'MinusByte-cutout.png':'cover.png'
 el('#before32').setAttribute('aria-pressed',!after)
 el('#after32').setAttribute('aria-pressed',after)
}
el('[data-close]').onclick=()=>pop.close()
el('#before32').onclick=()=>view(false);el('#after32').onclick=()=>view(true)
function open(){
 const en=english25
 el('strong').textContent=en?'Remove background':'自动抠图'
 el('[data-close]').ariaLabel=en?'Close':'关闭'
 el('#before32').textContent=en?'Original':'原图'
 el('#after32').textContent=en?'Cutout':'抠图'
 el('p').textContent=en?'Sample preview · Refine in the Mac app':'样例预览 · 在 Mac 版中精修'
 el('a').textContent=en?'Export PNG':'导出 PNG'
 view(true);pop.showModal()
}
function update(){
 const t=active09(),q=t.q,primary=q('primary')
 if(!primary)return
 let b=q('quickCut240')
 if(!b){
 const style=document.createElement('style')
 style.textContent='#shell #quickCut240{height:var(--side);width:var(--side);min-width:var(--side);margin:0 0 0 auto;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:2px;background:#deeaf0;color:#142332;box-shadow:0 1px 3px #15294118;border-radius:13px;font:600 10px -apple-system,sans-serif;padding:0}#shell #quickCut240[hidden]{display:none}#shell #quickCut240:hover{background:#ccdfeb}#shell #quickCut240:active{transform:scale(.96)}#shell #quickCut240:not([hidden])+#primary{margin-left:0}#shell #quickCut240 svg{width:18px;height:18px}#shell #readyStats{display:flex;align-items:center;justify-content:space-between;margin:6px 3px;color:#405773;font:500 13px -apple-system,sans-serif}#shell #readyStats b{display:block;margin-top:9px;color:#13243c;font:32px/1.1 "Lime Grid",monospace}#shell #readyStats[hidden],#shell #queue[hidden]{display:none!important}#shell #readyStats span:last-child{text-align:right}#shell #readyStats span:last-child b{color:var(--accent)}#shell #readyStats small{background:#ddf7eb;border-radius:14px;color:#026d51;display:inline-block;font:600 12px/21px -apple-system,sans-serif;margin-top:6px;padding:0 9px}#shell #readyStats i{font:27px -apple-system,sans-serif}#shell [data-detail]{cursor:pointer}#shell [data-detail]::after{content:"⌄";margin-left:6px;font:16px sans-serif;color:#435c70}#shell [data-detail][aria-expanded=true]::after{content:"⌃"}#shell[data-mode] #quickCut240:not([hidden]){margin-right:2px}'
 t.sh.getRootNode().append(style)
 b=document.createElement('button');b.id='quickCut240';b.type='button';b.setAttribute('aria-haspopup','dialog')
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><path stroke-dasharray="3 2.5" d="M20 12a9 9 0 1 1-9-9"/><path fill="currentColor" stroke="none" d="M16 1q1 6 6 7-5 1-6 7-1-6-6-7 5-1 6-7"/></svg><span></span>'
 primary.before(b);b.onclick=open
 new ResizeObserver(()=>b.style.setProperty('--side',primary.offsetHeight+'px')).observe(primary)
 const stats=document.createElement('div');stats.id='readyStats';stats.hidden=true
 q('queue').before(stats)
 }
 b.hidden=stage!=='ready'||!list15.includes(0)||primary.hidden
 if(b.hidden&&pop.open)pop.close()
 const en=english25,caption=en?'Cutout':'抠图'
 b.lastChild.textContent=caption;b.title=en?'Remove the background':'去除图片背景'
 const v=closest22(plan09.quality),stats=q('readyStats'),one=stage==='ready'&&list15.length===1&&list15[0]===0
 const sum=q('sum'),queue=q('queue')
 if(one){
 sum.dataset.detail='';sum.tabIndex=0;sum.role='button'
 sum.setAttribute('aria-expanded',String(!!t.expandedFile))
 sum.title=en?'File details':'文件详情'
 sum.onclick=()=>{t.expandedFile=!t.expandedFile;refresh9();update()}
 sum.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();sum.click()}}
 queue.hidden=!t.expandedFile;queue.dataset.single=''
 const bytes=weights22[v][0],raw=weights22[100][0]
 const size=n=>n>=1e6?(n/1e6).toFixed(2)+' MB':Math.round(n/1000)+' KB'
 stats.style.setProperty('--accent',v<78?'#007d6a':v<87?'#165cf5':'#5b3dc0')
 stats.innerHTML='<span>'+(en?'Original':'原件')+'<b>'+size(raw)+'</b></span><i>→</i><span>'+(v===100?(en?'Original':'原件'):standard22()?(en?'Trial copy':'试压副本'):(en?'Sample':'示例'))+'<b>'+size(bytes)+'</b><small>'+(en?'Save ':'省 ')+size(raw-bytes)+' · '+(100-100*bytes/raw).toFixed(1)+'%</small></span>'
 }else if(queue.hasAttribute('data-single')){
 queue.hidden=stage==='empty'||!list15.length;queue.removeAttribute('data-single')
 sum.removeAttribute('data-detail');sum.removeAttribute('role');sum.removeAttribute('aria-expanded');sum.removeAttribute('tabindex')
 sum.title='';sum.onclick=sum.onkeydown=null;t.expandedFile=false
 }
 stats.hidden=!one||!!t.expandedFile
}
window.updatePublic=update
const go=window.navigate15
window.navigate15=step=>{if(pop.open)pop.close();if(step==='ready'){go(step);list15=[0];idx15=0;step15('ready')}else go(step)}
window.navigate15(location.search.includes('empty')?'empty':'ready')
})()
