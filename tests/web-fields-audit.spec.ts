import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { defineKencana } from '../web/index.js'

beforeAll(defineKencana)
afterEach(() => document.body.replaceChildren())

// jsdom does not implement ElementInternals.setValidity or setFormValue.
function observeInternals() {
  const setValidity = vi.fn()
  const setFormValue = vi.fn()
  vi.spyOn(HTMLElement.prototype, 'attachInternals').mockReturnValue({
    setValidity,
    setFormValue,
  } as unknown as ElementInternals)
  return { setValidity, setFormValue }
}

it.each(['kc-text-field', 'kc-date-picker'] as const)(
  '%s validates only while its native input participates in constraint validation',
  (tag) => {
    const { setValidity } = observeInternals()
    const field = document.createElement(tag)
    if (tag === 'kc-date-picker') field.setAttribute('max', '2026-12-15')
    else field.setAttribute('type', 'email')
    field.value = tag === 'kc-date-picker' ? '2026-12-31' : 'invalid'
    document.body.append(field)
    const input = field.shadowRoot!.querySelector('input')!
    expect(input.validity.valid).toBe(false)
    expect(setValidity).toHaveBeenLastCalledWith(input.validity, input.validationMessage, input)
    field.disabled = true
    expect(setValidity).toHaveBeenLastCalledWith({})
    field.disabled = false
    field.setAttribute('readonly', '')
    expect(setValidity).toHaveBeenLastCalledWith({})
    field.removeAttribute('readonly')
    expect(setValidity).toHaveBeenLastCalledWith(input.validity, input.validationMessage, input)
    field.formDisabledCallback(true)
    expect(setValidity).toHaveBeenLastCalledWith({})
    field.formDisabledCallback(false)
    expect(setValidity).toHaveBeenLastCalledWith(input.validity, input.validationMessage, input)
  },
)

it('allows a required file upload to be cleared before its validation anchor is mounted', () => {
  const { setValidity } = observeInternals()
  const field = document.createElement('kc-file-upload')
  field.required = true
  field.value = ''
  field.clear()
  expect(setValidity).not.toHaveBeenCalled()
  document.body.append(field)
  const input = field.shadowRoot!.querySelector('input')!
  expect(setValidity).toHaveBeenLastCalledWith(input.validity, input.validationMessage, input)
})

it.each([
  ['kc-text-field', 'email', '  a@example.org  ', 'a@example.org'],
  ['kc-text-field', 'text', 'one\ntwo', 'onetwo'],
  ['kc-textarea', 'multiline', 'one\r\ntwo', 'one\ntwo'],
] as const)(
  '%s reports the submitted %s value after native normalization',
  (tag, type, raw, value) => {
    const { setFormValue } = observeInternals()
    const field = document.createElement(tag)
    if (tag === 'kc-text-field') field.setAttribute('type', type)
    field.setAttribute('value', raw)
    document.body.append(field)
    expect(field.value).toBe(value)
    expect(setFormValue).toHaveBeenLastCalledWith(value, value)
    const change = vi.fn()
    field.addEventListener('kc-change', change)
    const input = field.shadowRoot!.querySelector<HTMLInputElement | HTMLTextAreaElement>(
      '#control',
    )!
    input.value = 'updated'
    input.dispatchEvent(new Event('input'))
    expect(change).toHaveBeenCalledOnce()
    expect(field.value).toBe('updated')
    field.value = raw
    expect(field.value).toBe(value)
    expect(setFormValue).toHaveBeenLastCalledWith(value, value)
  },
)

it.each([false, true])(
  'keeps suggestions closed when a change handler moves focus away (composing %s)',
  (isComposing) => {
    const field = document.createElement('kc-autocomplete')
    const next = document.createElement('button')
    document.body.append(field, next)
    field.addEventListener('kc-change', () => next.focus())
    const input = field.shadowRoot!.querySelector('input')!
    input.focus()
    if (isComposing) input.dispatchEvent(new CompositionEvent('compositionstart'))
    input.value = 'Nor'
    input.dispatchEvent(new InputEvent('input', { isComposing }))
    if (isComposing) input.dispatchEvent(new CompositionEvent('compositionend'))
    field.options = [{ label: 'North', value: 'north' }]
    expect(document.activeElement).toBe(next)
    expect(input.getAttribute('aria-expanded')).toBe('false')
    expect(field.shadowRoot!.querySelector('ul')!.hidden).toBe(true)
  },
)
