import { connectForm, invalid } from './studio.js'
import { classes, studios } from './classes.js'

const form = document.querySelector('form')
const visitor = form.elements.namedItem('visitor')
const studio = form.elements.namedItem('studio')
const workshop = form.elements.namedItem('workshop')
const sections = form.querySelectorAll('section')
const progress = form.querySelector('kc-progress')
const back = form.querySelector('#back')
const next = form.querySelector('[type=submit]')
const finish = document.querySelector('#finish')
const workshopNames = new Map(classes.map(({ id, workshop }) => [String(id), workshop]))
let step = 0

studio.options = studios
studio.addEventListener('kc-change', () => {
  workshop.value = []
  workshop.removeAttribute('error')
  workshop.options = classes
    .filter((row) => row.studio === studio.value)
    .map(({ id, workshop, booked, seats }) => ({
      label: booked >= seats ? workshop + ' (full)' : workshop,
      value: String(id),
      disabled: booked >= seats,
    }))
})

function show(index, focus = true) {
  step = index
  sections.forEach((section, i) => (section.hidden = i !== step))
  progress.setAttribute('label', 'Step ' + (step + 1) + ' of 3')
  progress.value = ((step + 1) / 3) * 100
  back.hidden = step === 0
  next.textContent = step === 2 ? 'Finish' : 'Continue'
  if (focus) sections[step].querySelector('h2').focus()
}

connectForm(form, (data) => {
  const workshops = data
    .getAll('workshop')
    .map((id) => workshopNames.get(id))
    .join(', ')
  if (step === 0) {
    if (!visitor.value.trim()) return invalid(visitor, 'Enter a display name.')
    if (!studio.value) return invalid(studio, 'Choose a studio to see its classes.')
    show(1)
  } else if (step === 1) {
    if (!workshops) return invalid(workshop, 'Choose at least one workshop.')
    for (const name of ['visitor', 'studio'])
      document.getElementById(name).textContent = data.get(name).trim()
    document.querySelector('#workshop').textContent = workshops
    document.querySelector('#kit').textContent = data.has('kit') ? 'Included' : 'No kit'
    show(2)
  } else {
    form.hidden = true
    finish.hidden = false
    finish.querySelector('p').textContent =
      visitor.value.trim() + ' · ' + workshops + ' in ' + studio.value
    finish.querySelector('h2').focus()
  }
})

back.addEventListener('click', () => show(step - 1))
finish.querySelector('kc-button').addEventListener('click', () => {
  form.reset()
  finish.hidden = true
  form.hidden = false
  show(0)
})
show(0, false)
