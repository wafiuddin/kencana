import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { defineKencana } from '../web/index.js'

beforeAll(defineKencana)

const options = [
  { label: 'East', value: 'east' },
  { label: 'West', value: 'west' },
  { label: 'South', value: 'south', disabled: true },
]

afterEach(() => document.body.replaceChildren())

describe('Kencana form elements', () => {
  it.each([
    'kc-text-field',
    'kc-textarea',
    'kc-select',
    'kc-checkbox',
    'kc-switch',
    'kc-radio-group',
    'kc-date-picker',
    'kc-time-picker',
    'kc-file-upload',
    'kc-autocomplete',
    'kc-multi-select',
    'kc-number-field',
  ] as const)(
    '%s separates a focus-driven error from the hint and restores live alerts',
    (tag) => {
      const field = document.createElement(tag)
      field.setAttribute('label', 'Direction')
      field.setAttribute('hint', 'Choose a direction.')
      field.setAttribute('error-live', 'polite')
      if ('options' in field) field.options = options
      document.body.append(field)
      const root = field.shadowRoot!
      const control = root.getElementById('control')!
      const error = root.getElementById('error')!
      expect(control.hasAttribute('aria-errormessage')).toBe(false)
      expect(control.hasAttribute('aria-invalid')).toBe(false)
      expect(error.hidden).toBe(false)
      expect(error.getAttribute('aria-live')).toBe('polite')
      field.setAttribute('error', 'Not available.')
      field.focus()
      const focused = root.activeElement
      expect(focused).toBeTruthy()
      expect(error.getAttribute('aria-live')).toBe('polite')
      expect(error.hasAttribute('role')).toBe(false)
      expect(control.getAttribute('aria-invalid')).toBe('true')
      expect(control.getAttribute('aria-describedby')).toBe('hint')
      expect(control.getAttribute('aria-errormessage')).toBe(error.id)
      field.removeAttribute('error')
      expect(error.hidden).toBe(false)
      expect(error.textContent).toBe('')
      expect(control.hasAttribute('aria-errormessage')).toBe(false)
      expect(control.hasAttribute('aria-invalid')).toBe(false)
      field.setAttribute('error', 'Try again.')
      expect(error.textContent).toBe('Try again.')
      field.removeAttribute('hint')
      expect(control.hasAttribute('aria-describedby')).toBe(false)
      field.removeAttribute('error-live')
      expect(root.activeElement).toBe(focused)
      expect(error.getAttribute('role')).toBe('alert')
      expect(error.hasAttribute('aria-live')).toBe(false)
      expect(control.getAttribute('aria-describedby')).toBe('error')
      expect(control.hasAttribute('aria-errormessage')).toBe(false)
      field.removeAttribute('error')
      expect(control.hasAttribute('aria-invalid')).toBe(false)
      expect(control.hasAttribute('aria-describedby')).toBe(false)
    },
  )

  it('keeps focus and selection when a consumer updates the value and validation message', () => {
    const field = document.createElement('kc-text-field')
    field.setAttribute('label', 'Flight')
    field.setAttribute('hint', 'Enter a flight number.')
    field.setAttribute('icon', 'mail')
    field.required = true
    const form = document.createElement('form')
    const change = vi.fn()
    form.addEventListener('kc-change', change)
    form.append(field)
    document.body.append(form)

    const root = field.shadowRoot!
    const input = root.querySelector('input')!
    expect(root.querySelector('label')!.control).toBe(input)
    expect(input.required).toBe(true)
    expect(input.getAttribute('aria-describedby')).toBe('hint')
    expect(root.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true')
    field.focus()
    input.value = 'MH12'
    input.setSelectionRange(2, 2)
    input.dispatchEvent(new Event('input', { bubbles: true, composed: true }))
    expect(field.value).toBe('MH12')
    field.value = 'MH12'
    field.setAttribute('error', '<b>Already used</b>')
    expect(change).toHaveBeenCalledOnce()
    expect(change.mock.calls[0][0]).toMatchObject({ detail: 'MH12', composed: true })
    expect(root.activeElement).toBe(input)
    expect(input.selectionStart).toBe(2)
    expect(root.querySelector('[role=alert]')!.textContent).toBe('<b>Already used</b>')
    expect(root.querySelector('b')).toBeNull()
    expect(input.getAttribute('aria-invalid')).toBe('true')
    expect(input.getAttribute('aria-describedby')).toBe('hint error')
    field.removeAttribute('error')
    expect(input.hasAttribute('aria-invalid')).toBe(false)
    expect(input.getAttribute('aria-describedby')).toBe('hint')
  })

  it('preserves line breaks and uses the latest default value on reset', () => {
    const field = document.createElement('kc-textarea')
    field.setAttribute('rows', '3')
    field.setAttribute('value', 'Ready')
    document.body.append(field)
    const area = field.shadowRoot!.querySelector('textarea')!
    const change = vi.fn()
    field.addEventListener('kc-change', change)
    expect(area.rows).toBe(3)
    expect(area.value).toBe('Ready')
    area.value = 'East\nWest'
    area.dispatchEvent(new Event('input'))
    area.dispatchEvent(new Event('input'))
    expect(change).toHaveBeenCalledOnce()
    field.setAttribute('value', 'Updated')
    expect(field.value).toBe('East\nWest')
    field.formResetCallback()
    expect(area.value).toBe('Updated')
  })

  it.each(['kc-checkbox', 'kc-switch'] as const)(
    '%s tracks checked state independently from its submission value',
    (tag) => {
      const field = document.createElement(tag)
      field.setAttribute('checked', '')
      document.body.append(field)
      expect(field.value).toBe('on')
      field.value = 'accepted'
      const change = vi.fn()
      field.addEventListener('kc-change', change)
      const input = field.shadowRoot!.querySelector('input')!
      expect(input.checked).toBe(true)
      expect(input.getAttribute('role')).toBe(tag === 'kc-switch' ? 'switch' : null)
      input.click()
      expect(field.checked).toBe(false)
      expect(field.value).toBe('accepted')
      field.formResetCallback()
      expect(field.checked).toBe(true)
      field.disabled = true
      input.click()
      expect(input.checked).toBe(true)
      expect(change).toHaveBeenCalledOnce()
      expect(change.mock.calls[0][0].detail).toBe(false)
    },
  )

  it('applies select values set before options arrive and rejects disabled selections', () => {
    const field = document.createElement('kc-select')
    field.required = true
    field.setAttribute('placeholder', 'Choose')
    field.value = 'west'
    document.body.append(field)
    const select = field.shadowRoot!.querySelector('select')!
    expect(select.options[0].disabled).toBe(true)
    field.options = options
    expect(select.value).toBe('west')
    field.value = 'south'
    expect(select.value).toBe('')
    expect(select.validity.valueMissing).toBe(true)
    const change = vi.fn()
    field.addEventListener('kc-change', change)
    select.value = 'east'
    select.dispatchEvent(new Event('change'))
    expect(field.value).toBe('east')
    expect(change).toHaveBeenCalledOnce()
    expect(change.mock.calls[0][0].detail).toBe('east')
  })

  it('focuses the selected radio and respects disabled fieldsets', () => {
    const group = document.createElement('kc-radio-group')
    group.setAttribute('label', 'Direction')
    group.required = true
    group.options = options
    const change = vi.fn()
    group.addEventListener('kc-change', change)
    document.body.append(group)
    const root = group.shadowRoot!
    const radios = [...root.querySelectorAll('input')]
    expect(root.querySelector('legend')?.textContent).toContain('Direction')
    expect(radios[0].validity.valueMissing).toBe(true)
    radios[1].click()
    group.focus()
    expect(root.activeElement).toBe(radios[1])
    expect(group.value).toBe('west')
    expect(change).toHaveBeenCalledOnce()
    expect(change.mock.calls[0][0].detail).toBe('west')
    group.formDisabledCallback(true)
    expect(radios.every((radio) => radio.disabled)).toBe(true)
    group.formDisabledCallback(false)
    expect(radios.map((radio) => radio.disabled)).toEqual([false, false, true])
    group.focus()
    group.options = [...options].reverse()
    expect(root.activeElement).toBe(root.querySelector('input:checked'))
    expect(change).toHaveBeenCalledOnce()
  })
})
