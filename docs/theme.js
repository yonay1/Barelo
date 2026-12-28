try {
  if (new URLSearchParams(location.search).get('theme') === 'light') localStorage.setItem('barelo-theme','light')
  if (localStorage.getItem('barelo-theme') === 'light') document.documentElement.dataset.theme = 'light'
} catch { /* Storage is optional in private browsing. */ }
