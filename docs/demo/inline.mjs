import './weights.js';
import './metrics.js';
const url = path => new URL(path,import.meta.url).href;
// Only the simulated Mac window has its own document. Project controls,
// comparison, and reading position belong to the current portfolio reader.
export function mountCompression(reader, signal) {
  const root = reader.querySelector('.mp-studio');
  const panel = root.querySelector('.mp-demo');
  const viewport = root.querySelector('.mp-viewport');
  const tray = root.querySelector('.mp-window');
  const scenes = [...root.querySelectorAll('button[data-id]')];
  const note = root.querySelector('.mp-note');
  const numbers = root.querySelector('.mp-bytes');
  const modal = root.querySelector('.mp-inspect');
  const comparison = modal.querySelector('iframe');
  const photo = modal.querySelector('img');
  const listen = (node, name, fn) => node.addEventListener(name, fn, {signal});
  const english = root.dataset.lang==='en';
  const tr = (zh,en) => english ? en : zh;
  const picks = root.querySelector('.mb-choice'), choice = picks.querySelector('select');
  const {options,saved} = window.mbSamples;
  const peers = [...reader.querySelectorAll('iframe[data-measured]')];
  let selected = 80, panelQuality, locked = false;
  function share(q, source) {
    if (q === selected) return;
    selected=q;
    for (const peer of peers) {
      peer.sampleQuality=q;
      if(peer!==source) peer.contentWindow?.setSampleQuality?.(q);
    }
    if (source!==panel) panel.contentWindow?.setSampleQuality?.(q);
  }
  for (const peer of peers) {
    peer.sampleQuality=selected;
    peer.onSampleQuality=q=>share(q,peer);
    listen(peer,'load',()=>peer.contentWindow?.setSampleQuality?.(selected));
  }
  listen(choice,'change',()=>share(Number(choice.value),choice));
  // Use the actual reading viewport. Native iframe lazy loading starts all five
  // demos several screens early in a nested mobile reader.
  const pending = [...reader.querySelectorAll('iframe[data-demo-src]')];
  const mobile = matchMedia('(max-width: 900px)');
  const article = reader.querySelector('.mb-rest');
  let expanded = mobile.matches && article?.open, observer;
  if (article) listen(article, 'toggle', () => {
    if (mobile.matches) expanded = article.open;
  });
  function watchDemos() {
    if (article) article.open = !mobile.matches || expanded;
    observer?.disconnect();
    const port = reader.querySelector(mobile.matches ? '.editorial-layout' : '.editorial-scroll');
    observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (signal.aborted || !isIntersecting || target.hasAttribute('src')) continue;
        observer.unobserve(target);
        target.src = target.dataset.demoSrc;
      }
    }, {root:port, rootMargin:'220px 0px'});
    for (const frame of pending) if (!frame.hasAttribute('src')) observer.observe(frame);
  }
  if (pending.length || article) {
    watchDemos();
    listen(mobile, 'change', watchDemos);
    signal.addEventListener('abort', () => observer.disconnect(), {once:true});
  }
  // One icon choice per reader visit, including the lazy batch demo.
  let iconKey='sky';
  const batch=reader.querySelector('.mp-space iframe');
  function setIcon(key) {
    if (key!=='sky' && key!=='silver') return;
    iconKey=key;
    const sky=key==='sky';
    root.classList.toggle('mp-sky',sky);
    const brand=reader.querySelector('.mp-brand .brand-icon');
    if(brand) brand.style.backgroundImage='url("'+url((sky?'Sky':'Silver')+'.png')+'")';
    panel.contentWindow?.setDemoIcon?.(key);
    batch?.contentWindow?.setDemoIcon?.(key);
  }
  if (batch) {
    batch.onDemoIcon=setIcon;
    listen(batch,'load',()=>batch.contentWindow?.setDemoIcon?.(iconKey));
    signal.addEventListener('abort',()=>{batch.onDemoIcon=null},{once:true});
  }
  let mode = 'small', visible = false;
  function fit() {
    const {clientWidth: w, clientHeight: h} = viewport;
    if (!w || !h) return;
    const large = mode === 'standard';
    const [width, height] = large ? [520,814] : [432,660];
    const max = Math.min(w, h * 520 / 814);
    const scale = Math.min(1, w/width, h/height, large ? 1 : max*(w < 385 ? .93 : .905)/width);
    if (panel.width !== String(width)) panel.width = width;
    if (panel.height !== String(height)) panel.height = height;
    panel.style.transform = 'scale('+scale+')';
    tray.style.width = width*scale+'px';
    tray.style.height = height*scale+'px';
    root.dataset.size = mode;
  }
  // These controls now live directly inside the reader dialog. Preserve
  // the old frame's shortcut behavior for modified or held Escape presses.
  for (const button of scenes) listen(button,'keydown',event=>{
    if (event.key==='Escape' && (event.repeat || event.shiftKey || event.metaKey ||
      event.altKey || event.ctrlKey || event.isComposing)) event.preventDefault();
  });
  const resize = new ResizeObserver(fit);
  resize.observe(viewport);
  fit();
  const asSize = n => n < 1e6 ? Math.round(n/1000)+' KB' : (n/1e6).toFixed(2)+' MB';
  panel.minusByte = {
    resizeWindow(value) {mode=value;fit()},
    mark15(state, index) {
      const lastScene = ['busy','stopped'].includes(state) ? String(index) : state;
      for(const b of scenes) b.setAttribute('aria-pressed',String(lastScene===b.dataset.id));
    },
    stats22(quality, original, output, measured, ids, stage) {
      locked=['running','done','stopped'].includes(stage);
      if (quality !== panelQuality && !locked) share(quality,panel);
      panelQuality=quality;
      picks.hidden = !original || !measured || locked;
      if (!picks.hidden) {
        options(choice,ids,english);
        choice.value=quality;
        picks.querySelector('span').textContent=tr('节省 ','Save ')+saved(original,output);
      }
      numbers.textContent = original && measured ? asSize(original)+' → '+asSize(output) : tr('图片 / 视频 / PDF','Images / Video / PDF');
      note.textContent = !original ? tr('内置示例','Sample files') : !measured ? tr('高级选项仅作演示','Options preview') :
        'Q'+quality+' · '+(locked?tr('节省 ','Saved ')+saved(original,output):tr('实测','Measured'));
    },
    icon22:setIcon,
    preview15(index,quality) {
      if(![0,1,2].includes(index) || modal.open)return;
      comparison.hidden = index===1;
      photo.hidden = index!==1;
      modal.querySelector('strong').textContent = index===0?tr('对比画质','Compare quality'):tr('Mac 版画质对比 · Q80','Mac preview · Q80');
      if(!index) {
        // Avoid leaving an extra browser history entry for every comparison.
        comparison.contentWindow.location.replace(url('compare.html?q='+Number(quality)+(reader.lang==='en'||english?'&lang=en':'')));
      } else if(index===2) {
        modal.querySelector('strong').textContent=tr('MinusByte 品牌手册 · 保留原件','MinusByte identity · Original kept');
        comparison.contentWindow.location.replace(url('book.html?lang='+(english?'en':'zh')));
      } else photo.src=url('1.jpg');
      modal.showModal();
    }
  };
  const visibility = new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    panel.contentWindow?.visible22?.(visible);
  });
  visibility.observe(panel);
  function sync() {
    const app = panel.contentWindow;
    if(!app?.syncProject) return;
    if(selected!==80)app.setSampleQuality?.(selected);
    app.setDemoIcon?.(iconKey);
    app.syncProject();
    root.dataset.loaded='true';
    app.visible22(visible);
    for (const b of scenes) b.disabled=false;
  }
  listen(panel,'load',sync);
  for(const button of scenes)listen(button,'click',()=>{
    const step=button.dataset.id, app=panel.contentWindow;
    if(step.length===1) app.media16(Number(step));
    else app.navigate15(step);
  });
  if (reader === document) {
    // Escape in a nested browsing context doesn't reach the outer dialog.
    listen(comparison,'load',()=> {
      const win = comparison.contentWindow;
      if (win) listen(win,'keydown',e=>{
        if(e.key==='Escape'&&!e.repeat&&!e.defaultPrevented&&modal.open){e.preventDefault();modal.close()}
      });
    });
  }
  listen(modal.querySelector('button'),'click',()=>modal.close());
  listen(modal,'click',e=>{
    const box=modal.getBoundingClientRect();
    if(e.target===modal && (e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom))modal.close();
  });
  listen(modal,'close',()=>panel.focus({preventScroll:true}));
  signal.addEventListener('abort',()=>{resize.disconnect();visibility.disconnect();panel.minusByte=null;for(const peer of peers)peer.onSampleQuality=null},{once:true});
  sync();
}
