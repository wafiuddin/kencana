import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { defineStepper } from '../web/index'

beforeAll(defineStepper)
afterEach(() => document.body.replaceChildren())
const items = [
  { label: 'Address', value: 'address' },
  { label: 'Review', value: 'review', disabled: true },
  { label: 'Send', value: 'send' },
]
function setup() {
  const stepper = document.createElement('kc-stepper')
  stepper.items = items
  stepper.innerHTML = '<input slot="address" value="Jalan Sultan" />'
  document.body.append(stepper)
  return stepper
}

it('kc-stepper marks the enabled current step and keeps user edits across panels', () => {
  const stepper = setup()
  const change = vi.fn()
  stepper.addEventListener('kc-change', change)
  const buttons = stepper.shadowRoot!.querySelectorAll('button')
  expect(buttons[0].getAttribute('aria-current')).toBe('step')
  buttons[1].click()
  expect(stepper.value).toBe('address')
  const input = stepper.querySelector('input')!
  input.value = 'Kuala Lumpur'
  buttons[2].click()
  expect(stepper.value).toBe('send')
  expect(change.mock.calls[0][0].detail).toBe('send')
  expect(input.assignedSlot!.parentElement!.hidden).toBe(true)
  stepper.value = 'address'
  expect(input.value).toBe('Kuala Lumpur')
  expect(change).toHaveBeenCalledTimes(1)
})
it('moves keyboard focus past disabled steps and handles an empty sequence', () => {
  const stepper = setup()
  const buttons = stepper.shadowRoot!.querySelectorAll('button')
  buttons[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }))
  expect(stepper.shadowRoot!.activeElement).toBe(buttons[2])
  expect(buttons[2].getAttribute('aria-current')).toBe('step')
  stepper.items = []
  expect(stepper.value).toBe('')
})

it('restores keyboard focus to the active step when a focused step becomes unavailable', () => {
  const stepper = setup()
  const root = stepper.shadowRoot!
  root.querySelector('button')!.focus()
  stepper.items = [{ ...items[0], disabled: true }, items[1], items[2]]
  expect(root.activeElement).toBe(root.querySelector('[aria-current=step]'))
  expect(stepper.value).toBe('send')
  stepper.items = [items[0]]
  expect(root.activeElement).toBe(root.querySelector('button'))
  expect(stepper.value).toBe('address')

  const elsewhere = document.createElement('button')
  document.body.append(elsewhere)
  elsewhere.focus()
  stepper.items = items
  expect(document.activeElement).toBe(elsewhere)
})
