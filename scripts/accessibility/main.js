import '@kaikid/kencana/css'
import { defineKencana, themeNames } from '@kaikid/kencana'

defineKencana()
const params = new URLSearchParams(location.search)
const theme = document.querySelector('kc-theme')
theme.theme = params.get('theme') ?? 'zamrud'
theme.mode = params.get('mode') ?? 'suria'
const field = document.querySelector('kc-text-field')
field.addEventListener('invalid', (event) => {
  event.preventDefault()
  field.setAttribute('error', 'Enter your name.')
  field.focus()
})
field.addEventListener('kc-change', () => field.removeAttribute('error'))
const dialog = document.querySelector('kc-dialog')
document.querySelector('form').onsubmit = (event) => {
  event.preventDefault()
  dialog.querySelector('p').textContent = new FormData(event.currentTarget).get('name')
  dialog.showModal()
}
dialog.querySelector('kc-button').onclick = () => dialog.close()
document.querySelector('kc-tabs').items = [
  { value: 'time', label: 'When' },
  { value: 'unavailable', label: 'Cost', disabled: true },
  { value: 'place', label: 'Where' },
]

// Sample the same controls after changing the inherited palette in place.
window.sampleThemes = () =>
  Object.fromEntries(
    themeNames.map((name) => {
      theme.theme = name
      const button = getComputedStyle(
        document.querySelector('kc-button').shadowRoot.querySelector('button'),
      )
      const input = getComputedStyle(field.shadowRoot.querySelector('input'))
      const hint = getComputedStyle(field.shadowRoot.querySelector('#hint'))
      return [
        name,
        {
          mode: theme.mode,
          brand: button.backgroundColor,
          onBrand: button.color,
          paper: input.backgroundColor,
          ink: input.color,
          muted: hint.color,
          font: hint.fontFamily,
        },
      ]
    }),
  )
