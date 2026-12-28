(() => {
  const {text,en,connect,saved}=mbSamples;
  const $=selector=>document.querySelector(selector);
  // Explicit PNG output from the Mac encoder. Several settings share the same pixels.
  const original=1680260;
  const records=[[40,231179],[62,423066],[80,560338],[92,941826],[100,original]];
  const nav=$('nav'), split=$('.split'), slider=$('input'), zoom=$('#zoom');
  if(en){
    document.documentElement.lang='en';document.title='MinusByte · PNG sizes';
    $('#prefix').textContent='';$('#suffix').textContent=' smaller';
    $('p').textContent='Choose a reduction and drag to compare. Dimensions and transparency stay the same.';
    nav.setAttribute('aria-label','Choose PNG size reduction');
    slider.setAttribute('aria-label','Compare original and compressed icon');
    $('.row span').textContent=$('#before').textContent='Original';
    $('.row ~ .row span').textContent=$('#after').textContent='Copy';
    $('#copy').alt='Compressed PNG';$('.original img').alt='Original icon';
    $('#zoom span').textContent='Zoom in';
  }
  for(const [q,n] of records){
    const b=document.createElement('button');
    b.type='button';b.dataset.q=q;b.textContent=saved(original,n);
    b.title='Q'+q+' · '+n.toLocaleString('en-US')+' B';
    b.setAttribute('aria-label',text('节省 ','Save ')+b.textContent+' · Q'+q);
    b.addEventListener('click',()=>pick(q));
    nav.append(b);
  }
  let revision=0;
  const pick=connect(async q=>{
    const current=++revision;
    const [key,n]=records[q<55?0:q<75?1:q<90?2:q<100?3:4];
    const amount=saved(original,n);
    const img=new Image();
    img.src=key===100?'icon-original.png':'icon-q'+key+'.png';
    for (const button of nav.children) button.setAttribute('aria-pressed',String(Number(button.dataset.q)===key));
    $('#quality').textContent='Q'+q;
    $('em').textContent=amount;
    $('#bytes').textContent=n.toLocaleString('en-US')+' B';
    $('.compressed').style.setProperty('--saved',amount);
    $('#after').textContent=text('载入中','Loading');
    try{await img.decode()}catch{
      if(revision===current)$('#after').textContent=text('载入失败','Unavailable');
      return;
    }
    if(revision!==current)return;
    $('#copy').src=img.src;
    $('#after').textContent=key===100?text('原件','Original'):text('副本','Copy');
  });
  function compare(){
    const n=slider.valueAsNumber;$('#copy').style.visibility=n===100?'hidden':'';
    split.style.setProperty('--split',n+'%');
    slider.setAttribute('aria-valuetext',text('原图 '+n+'%，副本 '+(100-n)+'%',n+'% original, '+(100-n)+'% copy'));
  }
  slider.addEventListener('input',compare);
  slider.addEventListener('dblclick',()=>{slider.value=50;compare()});
  compare();
  zoom.addEventListener('click',()=>{
    const large=split.classList.toggle('magnified');
    zoom.setAttribute('aria-pressed',String(large));
    $('#zoom span').textContent=large?text('还原大小','Zoom out'):text('放大细节','Zoom in');
  });
  if (window.frameElement) new ResizeObserver(()=>{
    const height=Math.ceil($('main').getBoundingClientRect().height);
    if(height>0)window.frameElement.style.height=height+'px';
  }).observe($('main'));
})();
