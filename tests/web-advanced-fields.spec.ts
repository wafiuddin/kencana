import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { defineMultiSelect, defineNumberField } from '../web/index.js'

beforeAll(() => {
  defineMultiSelect()
  defineNumberField()
})
afterEach(() => document.body.replaceChildren())

const options = [
  { label: 'Batik', value: 'batik' },
  { label: 'Wau making', value: 'wau', disabled: true },
  { label: 'Pandan weaving', value: 'pandan' },
]

function mount<T extends 'kc-multi-select' | 'kc-number-field'>(tag: T) {
  // jsdom lacks the form and validity setters. Keep the native inputs and events intact.
  const setValidity = vi.fn()
  const setFormValue = vi.fn()
  vi.spyOn(HTMLElement.prototype, 'attachInternals').mockReturnValue({
    setValidity,
    setFormValue,
  } as unknown as ElementInternals)
  const field = document.createElement(tag)
  const change = vi.fn()
  field.addEventListener('kc-change', change)
  field.name = 'order'
  document.body.append(field)
  const root = field.shadowRoot!
  const input = root.querySelector('input')!
  const key = (key: string, init?: KeyboardEventInit) =>
    input.dispatchEvent(
      new KeyboardEvent('keydown', {
        key,
        bubbles: true,
        composed: true,
        cancelable: true,
        ...init,
      }),
    )
  const type = (value: string, isComposing = false) => {
    input.value = value
    input.dispatchEvent(new InputEvent('input', { isComposing }))
  }
  return { field, root, input, key, type, change, setValidity, setFormValue }
}

it('navigates enabled options without changing the selection until Enter', () => {
  const { field, root, input, key, change } = mount('kc-multi-select')
  field.setAttribute('label', 'Workshops')
  field.options = options
  const list = root.getElementById(input.getAttribute('aria-controls')!)!
  expect(input.getAttribute('role')).toBe('combobox')
  expect(list.getAttribute('aria-multiselectable')).toBe('true')
  expect(list.getAttribute('aria-label')).toBe('Workshops')
  field.focus()
  expect(key('ArrowDown')).toBe(false)
  expect(input.getAttribute('aria-activedescendant')).toBe(list.children[0].id)
  expect(list.querySelector('[aria-selected="true"]')).toBeNull()
  expect(key('Enter')).toBe(false)
  key('ArrowDown')
  expect(input.getAttribute('aria-activedescendant')).toBe(list.children[2].id)
  expect(list.children[0].getAttribute('aria-selected')).toBe('true')
  expect(list.children[2].getAttribute('aria-selected')).toBe('false')
  expect(change).toHaveBeenCalledOnce()
  key('Enter')
  key('ArrowUp')
  key('Enter')
  expect(field.value).toEqual(['pandan'])
  expect(change.mock.calls.map(([event]) => event.detail)).toEqual([
    ['batik'],
    ['batik', 'pandan'],
    ['pandan'],
  ])
  expect(change.mock.calls[0][0]).toMatchObject({ bubbles: true, composed: true })
  expect(Object.isFrozen(change.mock.calls[0][0].detail)).toBe(true)
  expect(root.activeElement).toBe(input)
  const parent = vi.fn()
  field.addEventListener('keydown', parent)
  expect(key('Escape')).toBe(false)
  expect(parent).not.toHaveBeenCalled()
  expect(list.hidden).toBe(true)
  expect(input.hasAttribute('aria-activedescendant')).toBe(false)
  expect(key('Escape')).toBe(true)
  expect(parent).toHaveBeenCalledOnce()
})

it('keeps search text and duplicate, empty or disabled IDs out of required form entries', () => {
  const { field, root, input, type, setValidity, setFormValue, change } = mount('kc-multi-select')
  field.required = true
  field.options = [...options, { label: 'Duplicate', value: 'wau' }, { label: 'None', value: '' }]
  field.focus()
  input.click()
  expect(input.getAttribute('aria-required')).toBe('true')
  const rows = root.querySelectorAll<HTMLElement>('[role="option"]')
  expect(rows).toHaveLength(3)
  expect(rows[1].getAttribute('aria-disabled')).toBe('true')
  rows[1].click()
  type('Batik')
  expect(setFormValue.mock.lastCall![0]).toBeNull()
  expect(setValidity).toHaveBeenLastCalledWith({ valueMissing: true }, expect.any(String), input)
  root.querySelector<HTMLElement>('[role="option"]')!.click()
  expect(input.value).toBe('')
  expect(change).toHaveBeenCalledOnce()
  field.value = ['pandan', '', 'pandan', 'missing', 'wau', 'batik']
  const data = setFormValue.mock.lastCall![0] as FormData
  expect(data.getAll('order')).toEqual(['pandan', 'batik'])
  expect(setValidity).toHaveBeenLastCalledWith({})
  field.formDisabledCallback(true)
  expect(input.disabled).toBe(true)
  expect(root.querySelector('button')!.disabled).toBe(true)
  expect(setFormValue.mock.lastCall![0]).toBeNull()
  field.formDisabledCallback(false)
  expect(field.value).toEqual(['pandan', 'batik'])
  expect(change).toHaveBeenCalledOnce()
})

it('preserves chip focus across label updates and removes only one last choice on Backspace', () => {
  const { field, root, input, key, type, change } = mount('kc-multi-select')
  field.options = options
  field.value = ['pandan', 'batik']
  root.querySelector('button')!.focus()
  field.setAttribute('remove-label', 'Buang')
  const chip = root.querySelector('button')!
  expect(chip.getAttribute('aria-label')).toBe('Buang Pandan weaving')
  expect(root.activeElement).toBe(chip)
  field.focus()
  type('ba')
  expect(key('Backspace')).toBe(true)
  key('Escape')
  expect(input.value).toBe('')
  expect(key('Backspace', { isComposing: true })).toBe(true)
  expect(key('Backspace')).toBe(false)
  expect(key('Backspace', { repeat: true })).toBe(true)
  expect(field.value).toEqual(['pandan'])
  const remaining = root.querySelector('button')!
  remaining.focus()
  remaining.click()
  expect(root.activeElement).toBe(input)
  expect(field.value).toEqual([])
  expect(key('Backspace')).toBe(true)
  expect(change).toHaveBeenCalledTimes(2)
})

it('resolves values assigned before options and restores selections independently of reset defaults', () => {
  const { field, root, input, type, setFormValue, change } = mount('kc-multi-select')
  const pending = ['pandan', 'batik']
  field.value = pending
  pending.pop()
  expect(field.value).toEqual([])
  field.options = options
  expect(field.value).toEqual(['pandan', 'batik'])
  const state = setFormValue.mock.lastCall![1]
  field.defaultValue = ['batik', 'wau', 'batik']
  expect(field.value).toEqual(['pandan', 'batik'])
  field.focus()
  type('pandan')
  field.formResetCallback()
  expect(input.value).toBe('')
  expect(input.getAttribute('aria-expanded')).toBe('false')
  expect(field.value).toEqual(['batik'])
  field.formStateRestoreCallback(state)
  expect(field.value).toEqual(['pandan', 'batik'])
  field.options = options.slice(1)
  expect(field.value).toEqual(['pandan'])
  expect(root.querySelectorAll('button')).toHaveLength(1)
  field.options = options
  expect(field.value).toEqual(['pandan'])
  field.options = []
  field.options = options
  expect(field.value).toEqual([])
  field.formStateRestoreCallback('not JSON')
  expect(field.value).toEqual(['batik'])
  expect(change).not.toHaveBeenCalled()
})

it('keeps unavailable defaults out of the order until an explicit reset', () => {
  const { field, setFormValue, change } = mount('kc-multi-select')
  expect(Object.isFrozen(field.value)).toBe(true)
  field.defaultValue = ['pandan', 'batik']
  field.options = options
  expect(field.value).toEqual(['pandan', 'batik'])
  field.options = options.slice(1)
  field.options = options
  expect(field.value).toEqual(['pandan'])
  expect((setFormValue.mock.lastCall![0] as FormData).getAll('order')).toEqual(['pandan'])
  field.formResetCallback()
  expect(field.value).toEqual(['pandan', 'batik'])
  expect(change).not.toHaveBeenCalled()
})

it('waits for composition to finish and only shows late matches while searching', () => {
  const { field, root, input, key, type, change } = mount('kc-multi-select')
  field.setAttribute('placeholder', 'Cari kelas')
  field.setAttribute('empty-text', 'Tiada kelas')
  expect(input.placeholder).toBe('Cari kelas')
  field.focus()
  input.dispatchEvent(new CompositionEvent('compositionstart'))
  type('WaU', true)
  key('ArrowDown', { isComposing: true })
  expect(input.getAttribute('aria-expanded')).toBe('false')
  input.dispatchEvent(new CompositionEvent('compositionend'))
  const list = root.querySelector('ul')!
  expect(list.textContent).toBe('Tiada kelas')
  field.options = options
  expect(list.textContent).toBe('Wau making')
  key('ArrowDown')
  expect(input.hasAttribute('aria-activedescendant')).toBe(false)
  field.options = []
  key('Escape')
  field.options = options
  expect(list.hidden).toBe(true)
  type('Batik')
  key('ArrowDown')
  key('Enter', { isComposing: true })
  input.blur()
  field.options = options
  expect(list.hidden).toBe(true)
  expect(change).not.toHaveBeenCalled()
})

it('distinguishes blank and zero, validates numeric bounds and resets without duplicate changes', () => {
  const { field, input, type, setFormValue, change } = mount('kc-number-field')
  field.required = true
  field.min = '0'
  field.max = '2'
  field.step = '0.5'
  expect(input.type).toBe('number')
  expect(input.validity.valueMissing).toBe(true)
  expect(setFormValue.mock.lastCall![0]).toBe('')
  type('0')
  input.dispatchEvent(new Event('change'))
  expect(field.value).toBe('0')
  expect(input.validity.valid).toBe(true)
  expect(setFormValue).toHaveBeenLastCalledWith('0', '0')
  expect(change.mock.calls[0][0]).toMatchObject({ detail: '0', bubbles: true, composed: true })
  field.value = '-1'
  expect(input.validity.rangeUnderflow).toBe(true)
  field.value = '3'
  expect(input.validity.rangeOverflow).toBe(true)
  field.value = '1.25'
  expect(input.validity.stepMismatch).toBe(true)
  field.setAttribute('value', '1')
  expect(input.value).toBe('1.25')
  field.formResetCallback()
  expect(input.value).toBe('1')
  field.formStateRestoreCallback('0.5')
  expect(input.value).toBe('0.5')
  expect(change).toHaveBeenCalledOnce()
})

it('steps from the default value when there is no minimum', () => {
  const { field, input } = mount('kc-number-field')
  field.setAttribute('value', '0.5')
  field.step = '1'
  expect(input.validity.stepMismatch).toBe(false)
  field.value = '1'
  expect(input.validity.stepMismatch).toBe(true)
})

it('steps within limits, honors custom button labels and blocks stepping when unavailable', () => {
  const { field, root, input, change } = mount('kc-number-field')
  field.setAttribute('label', 'Pieces')
  field.setAttribute('placeholder', 'Quantity')
  field.min = '1'
  field.max = '1.5'
  field.step = '0.5'
  field.value = '1'
  const [less, more] = root.querySelectorAll('button')
  expect(input.placeholder).toBe('Quantity')
  expect(less.getAttribute('aria-label')).toBe('Decrease Pieces')
  expect(more.getAttribute('aria-label')).toBe('Increase Pieces')
  field.setAttribute('decrement-label', 'Kurang')
  field.setAttribute('increment-label', 'Tambah')
  expect(less.getAttribute('aria-label')).toBe('Kurang')
  expect(more.getAttribute('aria-label')).toBe('Tambah')
  less.click()
  more.click()
  more.click()
  input.dispatchEvent(new Event('change'))
  expect(field.value).toBe('1.5')
  less.click()
  field.readOnly = true
  expect(input.readOnly).toBe(true)
  expect(less.disabled && more.disabled).toBe(true)
  more.click()
  field.readOnly = false
  field.disabled = true
  expect(input.disabled && less.disabled && more.disabled).toBe(true)
  field.disabled = false
  field.step = 'any'
  expect(input.disabled).toBe(false)
  expect(less.disabled && more.disabled).toBe(true)
  field.step = '0.5'
  expect(more.disabled).toBe(false)
  expect(change.mock.calls.map(([event]) => event.detail)).toEqual(['1.5', '1'])
})
