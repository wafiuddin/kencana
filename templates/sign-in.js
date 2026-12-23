import { connectForm, invalid } from './studio.js'

const form = document.querySelector('form')
const email = form.elements.namedItem('email')
const code = form.elements.namedItem('code')
const success = document.querySelector('#success')

document.querySelector('#sample').addEventListener('click', () => {
  email.value = 'guest@example.test'
  code.value = '2468'
  email.removeAttribute('error')
  code.removeAttribute('error')
  form.querySelector('[type=submit]').focus()
})

// Demonstrate a validation state only. This does not create or grant access to any account.
connectForm(form, (data) => {
  if (data.get('email').trim() !== 'guest@example.test')
    return invalid(email, 'Use the sample email shown above.')
  if (data.get('code') !== '2468') return invalid(code, 'Check the four sample digits.')
  form.reset()
  form.hidden = true
  success.hidden = false
  success.querySelector('h2').focus()
})

success.querySelector('kc-button').addEventListener('click', () => {
  success.hidden = true
  form.hidden = false
  email.focus()
})
