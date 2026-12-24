// The sample comparisons live in demo/. First-launch links also work on direct visits.
(() => {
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
})();
