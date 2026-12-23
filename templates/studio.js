import '@kaikid/kencana/css'
import { defineKencana, themeNames } from '@kaikid/kencana'
import './studio.css'

defineKencana()

export const storageKey = 'rumah-seni:appearance'
export const preferences = { theme: 'zamrud', dark: false, totals: true }
try {
  const saved = JSON.parse(localStorage.getItem(storageKey))
  if (themeNames.includes(saved?.theme)) preferences.theme = saved.theme
  preferences.dark = saved?.dark === true
  preferences.totals = saved?.totals !== false
} catch {
  // Use the defaults if browser storage is unavailable or corrupted.
}

export function applyAppearance({ theme, dark }) {
  document.documentElement.dataset.kcTheme = theme
  document.documentElement.dataset.kcMode = dark ? 'purnama' : 'suria'
}

applyAppearance(preferences)

const header = document.querySelector('header')
header.innerHTML = `
  <a href="#main" class="skip">Skip to content</a>
  <div class="wrap masthead">
    <a class="brand" href="./index.html"><kc-icon name="songket" size="32"></kc-icon>Rumah Seni</a>
    <nav aria-label="Studio">
      <a href="./index.html">Dashboard</a>
      <a href="./sign-in.html">Sign in</a>
      <a href="./settings.html">Settings</a>
      <a href="./onboarding.html">Onboarding</a>
    </nav>
  </div>
`
const current = location.pathname.split('/').pop() || 'index.html'
for (const link of header.querySelectorAll('nav a')) {
  if (link.getAttribute('href') === './' + current) link.setAttribute('aria-current', 'page')
}

// Shadow inputs have no native submit button in their tree. Keep Enter equivalent to a click.
export function connectForm(form, submit) {
  form.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.isComposing && event.target.matches('kc-text-field')) {
      event.preventDefault()
      form.requestSubmit()
    }
  })
  form.addEventListener('kc-change', (event) => event.target.removeAttribute('error'))
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    submit(new FormData(form))
  })
}

export function invalid(field, message) {
  if (field.matches('[error-live="polite"]:not(:focus-within)')) {
    // Separate the live update from focus without reporting a stale value.
    const value = field.value
    field.focus()
    setTimeout(() => {
      if (field.isConnected && field.value === value && !field.closest('[hidden]'))
        field.setAttribute('error', message)
    }, 120)
    return
  }
  field.setAttribute('error', message)
  field.focus()
}
