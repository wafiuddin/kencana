import { themeNames } from '@kaikid/kencana'
import { preferences, storageKey, applyAppearance, connectForm } from './studio.js'

const form = document.querySelector('form')
const theme = form.elements.namedItem('theme')
const dark = form.elements.namedItem('dark')
const totals = form.elements.namedItem('totals')
const status = form.querySelector('[role=status]')
const progress = document.querySelector('kc-progress')
theme.options = themeNames.map((value) => ({
  label: value.charAt(0).toUpperCase() + value.slice(1).replaceAll('-', ' '),
  value,
}))

function selection() {
  return { theme: theme.value, dark: dark.checked, totals: totals.checked }
}

function preview() {
  applyAppearance(selection())
  progress.hidden = !totals.checked
}

function restore() {
  theme.value = preferences.theme
  dark.checked = preferences.dark
  totals.checked = preferences.totals
  preview()
}

restore()
form.addEventListener('kc-change', () => {
  preview()
  status.textContent = 'Previewing changes.'
})
form.querySelector('#discard').addEventListener('click', () => {
  restore()
  status.textContent = 'Changes discarded.'
})
connectForm(form, () => {
  const next = selection()
  try {
    localStorage.setItem(storageKey, JSON.stringify(next))
    Object.assign(preferences, next)
    status.textContent = 'Settings saved in this browser.'
  } catch {
    status.textContent = 'Browser storage is unavailable. Your changes are temporary.'
  }
})
