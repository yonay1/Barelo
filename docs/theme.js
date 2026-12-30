try {
  const selected = new URLSearchParams(location.search).get('theme')
  if (selected === 'light' || selected === 'dark') localStorage.setItem('barelo-theme',selected)
  if (localStorage.getItem('barelo-theme') === 'light') document.documentElement.dataset.theme = 'light'
} catch { /* Storage is optional in private browsing. */ }
