(() => {
  const root = document.documentElement
  const key = 'thihub-pa2-mode'
  const system = matchMedia('(prefers-color-scheme: dark)')
  function read() {
    try {
      const saved = localStorage.getItem(key)
      if (saved === 'night' || saved === 'day') return saved
    } catch {}
    return system.matches ? 'night' : 'day'
  }
  root.dataset.mode = read()
  document.addEventListener('DOMContentLoaded', () => {
    const old = document.getElementById('mode-btn')
    const site = document.getElementById('site')
    const header = document.querySelector('header.top .top-in,header.h .container')
    if (!header && !old) return
    const native = old && site
    const button = native ? old : document.createElement('button')
    if (!native) {
      if (old) old.replaceWith(button)
      else header.append(button)
    }
    button.type = 'button'
    button.classList.add('theme-switch')
    button.innerHTML = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="moon" d="M21 13a9 9 0 1 1-10-10 7.4 7.4 0 0 0 10 10Z"/><g class="sun"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></g></svg>'
    function show(mode) {
      root.dataset.mode = mode
      if (site) site.dataset.mode = mode
      const dark = mode === 'night'
      const label = root.lang.startsWith('en')
        ? (dark ? 'Switch to light mode' : 'Switch to dark mode')
        : (dark ? 'Chuyển sang chế độ ngày' : 'Chuyển sang chế độ đêm')
      button.title = label
      button.setAttribute('aria-label', label)
    }
    show(read())
    button.addEventListener('click', () => {
      const mode = root.dataset.mode === 'night' ? 'day' : 'night'
      show(mode)
      try { localStorage.setItem(key,mode) } catch {}
    })
    addEventListener('storage', () => show(read()))
    addEventListener('pageshow', () => show(read()))
    system.addEventListener('change', () => show(read()))
  })
})()
