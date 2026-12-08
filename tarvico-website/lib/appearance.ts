type Appearance = 'light' | 'dark'

const storageKey = 'tarvico-appearance'
const changeEvent = 'tarvico-appearance-change'
let sessionPreference: Appearance | null = null

function isAppearance(value: unknown): value is Appearance {
  return value === 'light' || value === 'dark'
}

// Resolve the first paint before React hydrates the static page.
// The Keystone identity is a dark cinematic stage, so dark is the default for
// every visitor; a saved choice of the light (ivory) theme wins. This runs in
// <head> before first paint, so neither a reload nor a navigation flashes the
// other theme, and the browser chrome colour follows.
const chrome = { dark: '#070707', light: '#f1ebdf' }
export const appearanceBootstrap = `(() => {
  let saved;
  try { saved = localStorage.getItem(${JSON.stringify(storageKey)}); } catch {}
  const t = saved === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = t;
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.content = t === 'light' ? ${JSON.stringify(chrome.light)} : ${JSON.stringify(chrome.dark)};
})();`

function apply(next: Appearance) {
  document.documentElement.dataset.theme = next
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', chrome[next])
}

export function getAppearance(): Appearance {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function getServerAppearance(): Appearance {
  return 'dark'
}

export function subscribeToAppearance(listener: () => void) {
  const sync = () => {
    let saved: string | null = null
    try { saved = localStorage.getItem(storageKey) } catch {}
    apply(sessionPreference ?? (isAppearance(saved) ? saved : 'dark'))
    listener()
  }
  const onStorage = (event: StorageEvent) => {
    if (event.key !== storageKey && event.key !== null) return
    sessionPreference = null
    sync()
  }

  window.addEventListener('storage', onStorage)
  window.addEventListener(changeEvent, listener)
  sync()
  return () => {
    window.removeEventListener('storage', onStorage)
    window.removeEventListener(changeEvent, listener)
  }
}

// The switch is one coordinated crossfade of the whole page (header, stage,
// WebGL and reading sections together) where View Transitions exist; reduced
// motion, and browsers without them, switch instantly.
export function toggleAppearance() {
  const next = getAppearance() === 'dark' ? 'light' : 'dark'
  sessionPreference = next
  try { localStorage.setItem(storageKey, next) } catch {}
  const commit = () => { apply(next); window.dispatchEvent(new Event(changeEvent)) }
  const root = document.documentElement
  const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } }
  if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return commit()
  root.classList.add('theme-vt')
  try {
    doc.startViewTransition(commit).finished.finally(() => root.classList.remove('theme-vt'))
  } catch { root.classList.remove('theme-vt'); commit() }
}
