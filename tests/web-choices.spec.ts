import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { defineKencana } from '../web/index.js'

beforeAll(defineKencana)
afterEach(() => document.body.replaceChildren())

const options = [
  { label: 'Weaving', value: 'weave' },
  { label: 'Printmaking', value: 'print' },
  { label: 'Carving', value: 'carve', disabled: true },
  { label: 'Painting', value: 'paint' },
]

function mount<T extends 'kc-rating' | 'kc-slider' | 'kc-transfer-list' | 'kc-toggle-button'>(
  tag: T,
) {
  const setFormValue = vi.fn()
  const setValidity = vi.fn()
  vi.spyOn(HTMLElement.prototype, 'attachInternals').mockReturnValue({
    setFormValue,
    setValidity,
  } as unknown as ElementInternals)
  const field = document.createElement(tag)
  const change = vi.fn()
  field.addEventListener('kc-change', change)
  field.setAttribute('label', 'Workshop')
  field.name = 'workshop'
  document.body.append(field)
  return { field, root: field.shadowRoot!, setFormValue, setValidity, change }
}

it('groups slotted buttons under a stable accessible name', () => {
  const group = document.createElement('kc-button-group')
  group.setAttribute('label', 'View')
  const action = document.createElement('kc-button')
  const toggle = document.createElement('kc-toggle-button')
  group.append(action, toggle)
  document.body.append(group)
  const container = group.shadowRoot!.querySelector('[role=group]')!
  expect(container.getAttribute('aria-label')).toBe('View')
  const slot = container.querySelector('slot')!
  expect(slot.assignedElements()).toEqual([action, toggle])
  group.setAttribute('label', 'Display')
  group.setAttribute('vertical', '')
  expect(container.getAttribute('aria-label')).toBe('Display')
  expect(container.querySelector('slot')).toBe(slot)
})

it('keeps a toggle label stable and submits only the pressed value', () => {
  const { field, root, change, setFormValue, setValidity } = mount('kc-toggle-button')
  const button = root.querySelector('button')!
  field.required = true
  field.value = 'save'
  expect(setValidity).toHaveBeenLastCalledWith({ valueMissing: true }, expect.any(String), button)
  field.setAttribute('checked', '')
  expect(button.getAttribute('aria-pressed')).toBe('true')
  expect(setFormValue).toHaveBeenLastCalledWith('save', 'checked')
  expect(setValidity).toHaveBeenLastCalledWith({})
  field.click()
  expect(button.getAttribute('aria-pressed')).toBe('false')
  expect(field.checked).toBe(false)
  expect(setFormValue).toHaveBeenLastCalledWith(null, 'unchecked')
  expect(button.textContent).toContain('Workshop')
  field.formResetCallback()
  expect(field.checked).toBe(true)
  field.formStateRestoreCallback('unchecked')
  expect(field.checked).toBe(false)
  field.formDisabledCallback(true)
  field.click()
  expect(field.checked).toBe(false)
  expect(change).toHaveBeenCalledOnce()
  expect(change.mock.calls[0][0].detail).toBe(false)
})

it('derives the slider reading and form value from the native range', () => {
  const { field, root, change, setFormValue } = mount('kc-slider')
  field.min = '10'
  field.max = '80'
  field.step = '5'
  field.setAttribute('unit', '%')
  field.setAttribute('value', '95')
  const input = root.querySelector('input')!
  expect(input.type).toBe('range')
  expect(input.value).toBe('80')
  expect(setFormValue).toHaveBeenLastCalledWith('80', '80')
  expect(root.querySelector('label')!.control).toBe(input)
  field.focus()
  input.value = '45'
  input.dispatchEvent(new Event('input'))
  input.dispatchEvent(new Event('change'))
  expect(field.value).toBe('45')
  expect(input.getAttribute('aria-valuetext')).toBe('45%')
  expect(root.textContent).toContain('45%')
  expect(input.style.getPropertyValue('--kc-fill')).toBe('50%')
  expect(change).toHaveBeenCalledOnce()
  expect(change.mock.calls[0][0].detail).toBe('45')
  expect(setFormValue).toHaveBeenLastCalledWith('45', '45')
  field.setAttribute('value', '20')
  expect(field.value).toBe('45')
  field.formResetCallback()
  expect(field.value).toBe('20')
  field.formStateRestoreCallback('35')
  expect(field.value).toBe('35')
  expect(root.activeElement).toBe(input)
  field.disabled = true
  expect(input.disabled).toBe(true)
  expect(setFormValue.mock.lastCall![0]).toBeNull()
})

it('uses one native radio group, restores the rating and clears with focus on the first choice', () => {
  const { field, root, change, setFormValue } = mount('kc-rating')
  field.required = true
  field.setAttribute('value', '2')
  field.setAttribute('clear-label', 'Kosongkan')
  const radios = root.querySelectorAll('input')
  expect(radios).toHaveLength(5)
  expect(radios[1].checked).toBe(true)
  expect(radios[1].name).toBe(radios[2].name)
  expect(radios[2].type).toBe('radio')
  expect(radios[2].getAttribute('aria-label')).toBe('3 / 5')
  radios[2].click()
  field.focus()
  expect(root.activeElement).toBe(radios[2])
  expect(field.value).toBe('3')
  expect(setFormValue).toHaveBeenLastCalledWith('3', '3')
  const clear = root.querySelector('button')!
  expect(clear.getAttribute('aria-label')).toBe('Kosongkan')
  clear.click()
  expect(field.value).toBe('')
  expect(radios[0].validity.valueMissing).toBe(true)
  expect(root.activeElement).toBe(radios[0])
  expect(clear.hidden).toBe(true)
  expect(setFormValue).toHaveBeenLastCalledWith(null, '')
  field.formResetCallback()
  expect(field.value).toBe('2')
  field.formDisabledCallback(true)
  radios[0].click()
  clear.click()
  expect(field.value).toBe('2')
  expect(change.mock.calls.map(([event]) => event.detail)).toEqual(['3', ''])
})

it('restricts scores to whole steps within the chosen scale', () => {
  const { field, root, setFormValue } = mount('kc-rating')
  field.max = '10'
  field.value = '10'
  expect(root.querySelectorAll('input')).toHaveLength(10)
  expect(setFormValue).toHaveBeenLastCalledWith('10', '10')
  field.max = '3'
  expect(root.querySelectorAll('input')).toHaveLength(3)
  expect(field.value).toBe('')
  field.max = '100'
  expect(field.max).toBe('5')
  for (const value of ['0', '1.1', '6', '2e0']) {
    field.value = value
    expect(setFormValue).toHaveBeenLastCalledWith(null, '')
  }
})

it('moves marked items in batches, preserves order and keeps disabled options out of submission', () => {
  const { field, root, setFormValue, setValidity, change } = mount('kc-transfer-list')
  field.required = true
  field.options = options
  const [add, remove] = root.querySelectorAll('button')
  const [weave, print, carve, paint] = root.querySelectorAll('input')
  expect(add.disabled && remove.disabled).toBe(true)
  expect(setValidity).toHaveBeenLastCalledWith({ valueMissing: true }, expect.any(String), weave)
  carve.click()
  expect(add.disabled).toBe(true)
  print.click()
  paint.click()
  expect(change).not.toHaveBeenCalled()
  expect(field.value).toEqual([])
  add.click()
  expect(root.activeElement?.getAttribute('value')).toBe('weave')
  expect(field.value).toEqual(['print', 'paint'])
  expect(setFormValue.mock.lastCall![0].getAll('workshop')).toEqual(['print', 'paint'])
  expect(setValidity).toHaveBeenLastCalledWith({})
  expect(add.disabled && remove.disabled).toBe(true)
  const [available, selected] = root.querySelectorAll('ul')
  available.querySelector('input')!.click()
  selected.querySelector('input')!.click()
  add.click()
  expect(remove.disabled).toBe(false)
  expect(field.value).toEqual(['print', 'paint', 'weave'])
  remove.click()
  expect(field.value).toEqual(['paint', 'weave'])
  expect(change.mock.calls.map(([event]) => event.detail)).toEqual([
    ['print', 'paint'],
    ['print', 'paint', 'weave'],
    ['paint', 'weave'],
  ])
  expect(Object.isFrozen(change.mock.calls[0][0].detail)).toBe(true)
})

it('resolves options after defaults, preserves pending checks on updates and discards them on reset', () => {
  const { field, root, setFormValue, change } = mount('kc-transfer-list')
  field.defaultValue = ['weave', 'weave', 'carve', '']
  field.options = [...options, options[0]]
  expect(field.value).toEqual(['weave'])
  expect(root.querySelectorAll('input')).toHaveLength(4)
  const [add] = root.querySelectorAll('button')
  const input = root.querySelector('input')!
  input.focus()
  input.click()
  field.setAttribute('error', 'Not available')
  field.setAttribute('available-label', 'Pilihan')
  field.setAttribute('add-label', 'Tambah')
  expect(root.activeElement).toBe(input)
  expect(add.textContent).toContain('Tambah')
  expect(add.disabled).toBe(false)
  field.formDisabledCallback(true)
  expect(add.disabled).toBe(true)
  expect(setFormValue.mock.lastCall![0]).toBeNull()
  field.formDisabledCallback(false)
  field.value = ['paint']
  field.formResetCallback()
  expect(add.disabled).toBe(true)
  expect(field.value).toEqual(['weave'])
  field.formStateRestoreCallback('["paint","carve"]')
  expect(field.value).toEqual(['paint'])
  field.options = options.slice(0, 2)
  field.options = options
  expect(field.value).toEqual([])
  expect(change).not.toHaveBeenCalled()
})
