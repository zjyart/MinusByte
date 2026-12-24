// One set of measurements. A quality setting is not a percentage of bytes saved.
(() => {
  const en = new URLSearchParams(location.search).get('lang') === 'en';
  const text = (zh, english) => en ? english : zh;
  const stops = Object.keys(window.weights22).map(Number);
  const sizes = [1798175, 9880686, 3591308];
  const sum = a => a.reduce((x, y) => x + y, 0);
  const bytes = n => n < 1e6 ? Math.round(n / 1000) + ' KB' : (n / 1e6).toFixed(2) + ' MB';
  const saved = (a,b) => (100 * (1 - b/a)).toFixed(1) + '%';
  const sample = (q, ids=[0,1,2]) => {
    const raw = sum(ids.map(i => sizes[i]));
    const result = sum(ids.map(i => window.weights22[q][i]));
    return {raw, result, saving:saved(raw,result)};
  };
  function options(select, ids, english=en) {
    const key = ids.join();
    if (select.dataset.files === key) return;
    select.dataset.files = key;
    select.replaceChildren(...stops.map(q => {
      const {result,saving} = sample(q,ids);
      return new Option((english?'Save ':'节省 ')+saving+'   ·   Q'+q+'   ·   '+bytes(result), q);
    }));
  }
  function connect(render) {
    let current;
    const select = (q, user=false) => {
      q = Number(q);
      if (!stops.includes(q) || current === q) return;
      current = q;
      render(q);
      if (user) window.frameElement?.onSampleQuality?.(q);
    };
    window.setSampleQuality = q => select(q);
    const start = Number(new URLSearchParams(location.search).get('q'));
    select(window.frameElement?.sampleQuality ?? (stops.includes(start) ? start : 80));
    return q => select(q,true);
  }
  window.mbSamples = {en,text,stops,bytes,saved,sample,options,connect};
})();
