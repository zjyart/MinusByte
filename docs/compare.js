(() => {
  const section = document.querySelector('.sample');
  const stage = section.querySelector('.split');
  const slider = stage.querySelector('input');
  const zoom = section.querySelector('.zoom');
  const zh = document.documentElement.lang.startsWith('zh');
  const install = document.getElementById('info');

  function showInstructions() {
    if (location.hash === '#info') {
      install.open = true;
      install.scrollIntoView({block: 'start'});
    }
  }
  window.addEventListener('hashchange', showInstructions);
  document.querySelector('a[href="#info"]').addEventListener('click', () => { install.open = true; });
  showInstructions();

  function compare() {
    stage.style.setProperty('--split', slider.value+'%');
    const n = slider.valueAsNumber;
    slider.setAttribute('aria-valuetext', zh ? '原图 '+n+'%，压缩后 '+(100-n)+'%' : n+'% original, '+(100-n)+'% compressed');
  }
  slider.addEventListener('input', compare);
  zoom.addEventListener('click', () => {
    const large = stage.classList.toggle('magnified');
    zoom.querySelector('span').textContent = large ? zoom.dataset.out : zoom.dataset.in;
    zoom.classList.toggle('magnified', large);
  });
  function activate() {
    if ([...stage.querySelectorAll('img')].every(img => img.naturalWidth > 0)) {
      section.querySelectorAll('[hidden]').forEach(el => { el.hidden=false; });
      compare();
    }
  }
  stage.querySelectorAll('img').forEach(img => img.addEventListener('load', activate, {once:true}));
  activate();
})();
