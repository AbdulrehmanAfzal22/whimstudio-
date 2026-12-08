(() => {
  let saved;
  try { saved = localStorage.getItem('hmna-theme'); } catch {}
  document.documentElement.dataset.theme =
    saved === 'dark' || saved === 'light' ? saved : 'light';
})();
