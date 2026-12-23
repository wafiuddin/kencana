import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { defineTimePicker } from '../web/index.js'

beforeAll(() => {
  defineTimePicker()
  HTMLDialogElement.prototype.showModal ??= function () {
    this.open = true
    this.querySelector<HTMLElement>('[autofocus]')?.focus()
  }
  HTMLDialogElement.prototype.close ??= function () {
    this.open = false
  }
})
afterEach(() => document.body.replaceChildren())

function mount() {
  const setFormValue = vi.fn()
  vi.spyOn(HTMLElement.prototype, 'attachInternals').mockReturnValue({
    setFormValue,
    setValidity: vi.fn(),
  } as unknown as ElementInternals)
  const field = document.createElement('kc-time-picker')
  field.setAttribute('label', 'Arrival')
  field.setAttribute('value', '10:30')
  field.name = 'arrival'
  const change = vi.fn()
  field.addEventListener('kc-change', change)
  document.body.append(field)
  const root = field.shadowRoot!
  const input = root.querySelector('input')!
  const dialog = root.querySelector('dialog')!
  const trigger = root.querySelector('button')!
  const open = () => {
    trigger.click()
    const [hour, minute] = dialog.querySelectorAll('select')
    return { hour, minute }
  }
  const action = (name: string) =>
    [...dialog.querySelectorAll('button')].find(
      (b) => (b.getAttribute('aria-label') || b.textContent) === name,
    )!
  return { field, input, root, dialog, trigger, open, action, change, setFormValue }
}

it('keeps an editable time, native interval constraints and an independent reset default', () => {
  const { field, input, change, setFormValue } = mount()
  expect(input.type).toBe('time')
  expect(input.labels![0].textContent).toBe('Arrival')
  expect(input.name).toBe('arrival')
  field.min = '09:05'
  field.max = '11:15'
  field.minuteStep = 15
  expect(input.step).toBe('900')
  expect(input.validity.stepMismatch).toBe(true)
  field.value = '09:20'
  expect(input.validity.valid).toBe(true)
  field.value = '08:50'
  expect(input.validity.rangeUnderflow).toBe(true)
  field.value = '11:20'
  expect(input.validity.rangeOverflow).toBe(true)
  field.value = '24:00'
  expect(field.value).toBe('')
  field.required = true
  expect(input.validity.valueMissing).toBe(true)
  field.minuteStep = 0
  expect(field.minuteStep).toBe(1)
  expect(change).not.toHaveBeenCalled()
  input.value = '10:05'
  input.dispatchEvent(new Event('input'))
  input.dispatchEvent(new Event('change'))
  expect(change).toHaveBeenCalledOnce()
  expect(setFormValue).toHaveBeenLastCalledWith('10:05', '10:05')
  field.formResetCallback()
  expect(input.value).toBe('10:30')
  field.formStateRestoreCallback('11:00')
  expect(input.value).toBe('11:00')
  expect(change).toHaveBeenCalledOnce()
})

it('previews valid times, cancels without submitting and commits a single change', () => {
  const { field, root, trigger, open, action, change, setFormValue } = mount()
  field.min = '09:00'
  field.max = '11:00'
  field.minuteStep = 15
  const { hour, minute } = open()
  expect(root.activeElement).toBe(hour)
  expect([...hour.options].map((o) => o.value)).toEqual(['09', '10', '11'])
  action('Increase Hour').click()
  expect(minute.value).toBe('00')
  expect(action('Increase Minute').disabled).toBe(true)
  expect(field.value).toBe('10:30')
  action('Cancel').click()
  expect(root.activeElement).toBe(trigger)
  expect(change).not.toHaveBeenCalled()
  open()
  action('Decrease Minute').click()
  action('Set time').click()
  expect(field.value).toBe('10:15')
  expect(change.mock.calls[0][0]).toMatchObject({
    detail: '10:15',
    bubbles: true,
    composed: true,
  })
  expect(setFormValue).toHaveBeenLastCalledWith('10:15', '10:15')
  open()
  action('Set time').click()
  expect(change).toHaveBeenCalledOnce()
  open()
  action('Clear').click()
  expect(field.value).toBe('')
  expect(change.mock.calls[1][0].detail).toBe('')
})

it('includes midnight and respects steps anchored at an overnight minimum', () => {
  const { field, input, open, action } = mount()
  field.min = '22:45'
  field.max = '01:00'
  field.minuteStep = 15
  field.value = '23:00'
  const { hour, minute } = open()
  expect([...hour.options].map((o) => o.value)).toEqual(['00', '01', '22', '23'])
  action('Increase Hour').click()
  expect(hour.value).toBe('00')
  expect(minute.value).toBe('00')
  action('Set time').click()
  expect(field.value).toBe('00:00')
  expect(input.validity.valid).toBe(true)
  field.min = '22:50'
  field.max = '00:10'
  const next = open()
  expect([...next.minute.options].map((o) => o.value)).toEqual(['05'])
  action('Set time').click()
  expect(field.value).toBe('00:05')
  expect(input.validity.valid).toBe(true)
})

it('prevents editing while unavailable and closes stale drafts when the field changes', () => {
  const { field, input, trigger, dialog, open, setFormValue } = mount()
  field.readOnly = true
  expect(trigger.disabled && input.readOnly).toBe(true)
  field.readOnly = false
  open()
  field.formDisabledCallback(true)
  expect(dialog.open).toBe(false)
  expect(trigger.disabled && input.disabled).toBe(true)
  expect(setFormValue.mock.lastCall![0]).toBeNull()
  field.formDisabledCallback(false)
  open()
  field.min = '12:00'
  expect(dialog.open).toBe(false)
  expect(trigger.getAttribute('aria-expanded')).toBe('false')
  expect(field.value).toBe('10:30')
})
