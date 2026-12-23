import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { defineKencana } from '../web/index.js'

beforeAll(defineKencana)
afterEach(() => document.body.replaceChildren())

it.each(['kc-date-picker', 'kc-file-upload'] as const)(
  '%s preserves focus and connects its native input with its hint and error',
  (tag) => {
    const field = document.createElement(tag)
    field.name = 'booking'
    field.required = true
    field.setAttribute('label', 'Workshop')
    field.setAttribute('hint', 'Required for booking.')
    document.body.append(field)

    const root = field.shadowRoot!
    const input = root.querySelector('input')!
    expect(root.querySelector('label')!.control).toBe(input)
    expect(input.name).toBe('booking')
    expect(input.validity.valueMissing).toBe(true)
    expect(input.getAttribute('aria-describedby')).toBe('hint')
    field.focus()
    field.setAttribute('error', '<b>Review this field.</b>')
    expect(root.activeElement).toBe(input)
    expect(root.querySelector('#error')!.textContent).toBe('<b>Review this field.</b>')
    expect(input.getAttribute('aria-invalid')).toBe('true')
    expect(input.getAttribute('aria-describedby')).toBe('hint error')
    field.setAttribute('error-live', 'polite')
    expect(input.getAttribute('aria-errormessage')).toBe('error')
    expect(input.getAttribute('aria-describedby')).toBe('hint')
    field.removeAttribute('error')
    expect(input.hasAttribute('aria-errormessage')).toBe(false)
    expect(input.hasAttribute('aria-invalid')).toBe(false)
    field.formDisabledCallback(true)
    expect(input.disabled).toBe(true)
    field.formDisabledCallback(false)
    expect(input.disabled).toBe(false)
    field.disabled = true
    expect(input.disabled).toBe(true)
  },
)

it('keeps date values in calendar format and applies the native range and reset rules', () => {
  const field = document.createElement('kc-date-picker')
  field.min = '2028-02-01'
  field.max = '2028-02-29'
  field.setAttribute('value', '2028-02-29')
  const change = vi.fn()
  field.addEventListener('kc-change', change)
  document.body.append(field)
  const input = field.shadowRoot!.querySelector('input')!
  expect(input.type).toBe('date')
  expect(input.value).toBe('2028-02-29')
  expect(input.validity.valid).toBe(true)
  field.value = '2027-02-29'
  expect(field.value).toBe('')
  field.value = '2028-01-31'
  expect(input.validity.rangeUnderflow).toBe(true)
  field.value = '2028-03-01'
  expect(input.validity.rangeOverflow).toBe(true)
  field.max = '2028-03-01'
  expect(input.validity.valid).toBe(true)
  field.readOnly = true
  expect(input.readOnly).toBe(true)
  field.readOnly = false
  expect(change).not.toHaveBeenCalled()

  input.value = '2028-02-23'
  input.dispatchEvent(new Event('input'))
  input.dispatchEvent(new Event('change'))
  expect(field.value).toBe('2028-02-23')
  expect(change).toHaveBeenCalledOnce()
  expect(change.mock.calls[0][0]).toMatchObject({
    detail: '2028-02-23',
    bubbles: true,
    composed: true,
  })
  field.setAttribute('value', '2028-02-05')
  expect(input.value).toBe('2028-02-23')
  field.formResetCallback()
  expect(input.value).toBe('2028-02-05')
  field.formStateRestoreCallback('2028-02-20')
  expect(field.value).toBe('2028-02-20')
  expect(change).toHaveBeenCalledOnce()
})

it('exposes file selection snapshots and never accepts a programmatic filename', () => {
  const field = document.createElement('kc-file-upload')
  field.accept = 'image/png,.pdf'
  field.multiple = true
  field.setAttribute('value', 'ignored.pdf')
  document.body.append(field)
  const input = field.shadowRoot!.querySelector('input')!
  expect(input.type).toBe('file')
  expect(input.accept).toBe('image/png,.pdf')
  expect(input.multiple).toBe(true)
  expect(field.value).toBe('')
  expect(field.files).toEqual([])
  expect(() => {
    field.value = 'invoice.pdf'
  }).toThrow(DOMException)
  expect(Reflect.set(field, 'files', [new File([], 'proof.pdf')])).toBe(false)
  expect(field.files).toEqual([])

  const change = vi.fn()
  field.addEventListener('kc-change', change)
  const files = [new File(['a'], 'a.pdf'), new File(['b'], 'b.pdf')]
  // jsdom has no file chooser. The browser consumer exercises real file selection.
  Object.defineProperty(input, 'files', { configurable: true, get: () => files })
  input.dispatchEvent(new Event('change'))
  expect(change).toHaveBeenCalledOnce()
  const event = change.mock.calls[0][0]
  expect(event).toMatchObject({ bubbles: true, composed: true, detail: files })
  expect(Object.isFrozen(event.detail)).toBe(true)
  expect(event.detail[0]).toBe(files[0])
  files.length = 0
  expect(event.detail).toHaveLength(2)
  field.value = ''
  field.clear()
  field.formResetCallback()
  expect(change).toHaveBeenCalledOnce()
})

it('navigates enabled suggestions, commits values and keeps focus in the input', () => {
  const search = document.createElement('kc-autocomplete')
  search.setAttribute('label', 'City')
  search.setAttribute('placeholder', 'Type a city')
  search.required = true
  search.options = [
    { label: 'Kuala Lumpur', value: 'kul' },
    { label: 'Kuala Selangor', value: 'ksg', disabled: true },
    { label: 'Kuala Terengganu', value: 'tgg' },
    { label: 'Klang', value: 'klg' },
  ]
  document.body.append(search)
  const root = search.shadowRoot!
  const input = root.querySelector('input')!
  const list = root.querySelector('ul')!
  const key = (key: string) =>
    input.dispatchEvent(new KeyboardEvent('keydown', { key, cancelable: true }))
  const changes: string[] = []
  search.addEventListener('kc-change', (event) =>
    changes.push((event as CustomEvent<string>).detail),
  )
  expect(input.getAttribute('role')).toBe('combobox')
  expect(input.getAttribute('aria-controls')).toBe(list.id)
  expect(input.placeholder).toBe('Type a city')
  expect(input.validity.valueMissing).toBe(true)
  input.focus()
  input.value = 'kuala'
  input.dispatchEvent(new Event('input'))
  expect(input.getAttribute('aria-expanded')).toBe('true')
  expect(list.children).toHaveLength(3)
  expect(list.children[1].getAttribute('aria-disabled')).toBe('true')
  key('ArrowDown')
  expect(input.getAttribute('aria-activedescendant')).toBe(list.children[0].id)
  key('ArrowDown')
  expect(list.children[2].getAttribute('aria-selected')).toBe('true')
  key('ArrowDown')
  key('ArrowUp')
  expect(input.getAttribute('aria-activedescendant')).toBe(list.children[2].id)
  expect(key('Enter')).toBe(false)
  expect(root.activeElement).toBe(input)
  expect(input.value).toBe('Kuala Terengganu')
  expect(search.value).toBe('tgg')
  expect(changes).toEqual(['kuala', 'tgg'])
  expect(list.hidden).toBe(true)
  expect(input.getAttribute('aria-expanded')).toBe('false')
  expect(input.hasAttribute('aria-activedescendant')).toBe(false)
  expect(key('Enter')).toBe(true)
})

it('handles pointer selection, free text, replacement options, Escape, blur and reset', () => {
  const field = document.createElement('kc-autocomplete')
  field.setAttribute('value', 'north')
  document.body.append(field)
  const input = field.shadowRoot!.querySelector('input')!
  const list = field.shadowRoot!.querySelector('ul')!
  field.options = [
    { label: 'North', value: 'north' },
    { label: 'South', value: 'south', disabled: true },
    { label: 'East', value: 'east' },
  ]
  expect(input.value).toBe('North')
  input.focus()
  input.click()
  list.querySelectorAll('li')[1].click()
  expect(field.value).toBe('north')
  list.querySelectorAll('li')[2].click()
  expect(field.value).toBe('east')
  expect(input.value).toBe('East')
  input.value = 'Unlisted'
  input.dispatchEvent(new Event('input'))
  expect(field.value).toBe('Unlisted')
  expect(list.hidden).toBe(true)
  input.value = ''
  input.dispatchEvent(new Event('input'))
  field.options = [{ label: 'North coast', value: 'north' }]
  expect(list.children).toHaveLength(1)
  input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  expect(list.hidden).toBe(true)
  input.click()
  input.blur()
  expect(list.hidden).toBe(true)
  field.formResetCallback()
  expect(input.value).toBe('North coast')
  input.click()
  field.disabled = true
  expect(input.disabled).toBe(true)
  expect(list.hidden).toBe(true)
})

it('shows late matches for an active query and respects Escape and blur while waiting', () => {
  const search = document.createElement('kc-autocomplete')
  document.body.append(search)
  const root = search.shadowRoot!
  const input = root.querySelector('input')!
  const list = root.querySelector('ul')!
  const options = [{ label: 'Kuala Lumpur', value: 'KUL' }]
  const type = () => {
    input.focus()
    input.value = 'Kua'
    input.dispatchEvent(new Event('input'))
  }
  type()
  expect(list.hidden).toBe(true)
  search.options = options
  expect(list.hidden).toBe(false)
  expect(input.getAttribute('aria-expanded')).toBe('true')
  search.options = []
  input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
  search.options = options
  expect(list.hidden).toBe(true)
  search.options = []
  type()
  input.blur()
  search.options = options
  expect(list.hidden).toBe(true)
  expect(input.getAttribute('aria-expanded')).toBe('false')
})

it('moves suggestions above the field near the bottom edge and back on resize', () => {
  const search = document.createElement('kc-autocomplete')
  search.options = [{ label: 'Kuala Lumpur', value: 'KUL' }]
  document.body.append(search)
  const input = search.shadowRoot!.querySelector('input')!
  const list = search.shadowRoot!.querySelector('ul')!
  const bounds = vi.spyOn(input, 'getBoundingClientRect')
  bounds.mockReturnValue(new DOMRect(0, innerHeight - 40, 200, 40))
  input.click()
  expect(list.hasAttribute('data-above')).toBe(true)
  bounds.mockReturnValue(new DOMRect(0, 0, 200, 40))
  window.dispatchEvent(new Event('resize'))
  expect(list.hasAttribute('data-above')).toBe(false)
  search.remove()
  bounds.mockClear()
  window.dispatchEvent(new Event('resize'))
  expect(bounds).not.toHaveBeenCalled()
})
