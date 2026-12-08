(() => {
  let saved;
  try {
    if (localStorage.getItem('hmna-theme-version') !== '2') {
      localStorage.removeItem('hmna-theme');
      localStorage.setItem('hmna-theme-version', '2');
    } else {
      saved = localStorage.getItem('hmna-theme');
    }
  } catch {}
  document.documentElement.dataset.theme =
    saved === 'dark' || saved === 'light' ? saved : 'light';
})();
