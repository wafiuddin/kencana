import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { KcDateRange } from '../web/date-range.js'

beforeAll(() => customElements.define('kc-date-range', KcDateRange))
afterEach(() => document.body.replaceChildren())

function setup() {
  // jsdom exposes the native date validity but lacks the two ElementInternals setters.
  const setValidity = vi.fn()
  const setFormValue = vi.fn()
  vi.spyOn(HTMLElement.prototype, 'attachInternals').mockReturnValue({
    setValidity,
    setFormValue,
  } as unknown as ElementInternals)
  const range = new KcDateRange()
  range.setAttribute('label', 'Workshop dates')
  range.setAttribute('start-name', 'arrival')
  range.setAttribute('end-name', 'departure')
  document.body.append(range)
  const [start, end] = range.shadowRoot!.querySelectorAll('input')
  const entries = () => Array.from((setFormValue.mock.lastCall![0] as FormData).entries())
  return { range, start, end, entries, setValidity, setFormValue }
}

it('submits distinct calendar values, including a blank optional endpoint, and restores both', () => {
  const { range, entries, setFormValue } = setup()
  range.start = '2028-02-29'
  range.end = '2027-02-29'
  expect(range.end).toBe('')
  expect(entries()).toEqual([
    ['arrival', '2028-02-29'],
    ['departure', ''],
  ])
  range.end = '2028-03-02'
  const state = setFormValue.mock.lastCall![1]
  range.formResetCallback()
  expect([range.start, range.end]).toEqual(['', ''])
  range.formStateRestoreCallback(state)
  expect([range.start, range.end]).toEqual(['2028-02-29', '2028-03-02'])
  range.removeAttribute('start-name')
  expect(entries()).toEqual([['departure', '2028-03-02']])
})

it('allows same-day bookings, reports reversed ranges at the end and respects outer bounds', () => {
  const { range, start, end, setValidity } = setup()
  range.min = '2028-02-01'
  range.max = '2028-03-01'
  range.end = '2028-02-28'
  range.start = '2028-02-29'
  expect(end.value).toBe('2028-02-28')
  expect(end.validity.rangeUnderflow).toBe(true)
  expect(setValidity).toHaveBeenLastCalledWith(end.validity, end.validationMessage, end)
  expect(end.getAttribute('aria-invalid')).toBe('true')
  expect(range.shadowRoot!.getElementById('error')!.textContent).toBe(end.validationMessage)
  range.focus()
  expect(range.shadowRoot!.activeElement).toBe(end)
  range.end = range.start
  expect(setValidity).toHaveBeenLastCalledWith({})
  expect(end.hasAttribute('aria-invalid')).toBe(false)
  range.end = '2028-03-02'
  expect(end.validity.rangeOverflow).toBe(true)
  range.start = '2028-01-31'
  expect(start.validity.rangeUnderflow).toBe(true)
  expect(end.min).toBe(range.min)
  expect(setValidity).toHaveBeenLastCalledWith(start.validity, start.validationMessage, start)
})

it('links both native labels and descriptions, preserving focus on live updates', () => {
  const { range, start, end, setValidity } = setup()
  expect(range.shadowRoot!.querySelector('legend')!.textContent).toContain('Workshop dates')
  expect(start.labels![0].textContent).toBe('Start date')
  expect(end.labels![0].textContent).toBe('End date')
  end.focus()
  range.setAttribute('start-label', 'Arrival')
  range.setAttribute('end-label', 'Departure')
  range.setAttribute('hint', 'Choose a weekend.')
  range.setAttribute('error', 'Workshop full.')
  expect(start.labels![0].textContent).toBe('Arrival')
  expect(end.labels![0].textContent).toBe('Departure')
  expect(range.shadowRoot!.activeElement).toBe(end)
  expect(setValidity).toHaveBeenLastCalledWith({ customError: true }, 'Workshop full.', start)
  for (const input of [start, end]) {
    expect(input.getAttribute('aria-invalid')).toBe('true')
    expect(input.getAttribute('aria-describedby')).toBe('hint error')
  }
  range.removeAttribute('error')
  expect(end.getAttribute('aria-describedby')).toBe('hint')
  expect(range.shadowRoot!.activeElement).toBe(end)
})

it('requires both dates and excludes the pair while its fieldset or host is disabled', () => {
  const { range, start, end, setValidity, setFormValue, entries } = setup()
  range.required = true
  expect(start.validity.valueMissing).toBe(true)
  range.start = '2028-05-01'
  expect(end.validity.valueMissing).toBe(true)
  expect(setValidity).toHaveBeenLastCalledWith(end.validity, end.validationMessage, end)
  range.formDisabledCallback(true)
  expect(start.disabled && end.disabled).toBe(true)
  expect(setFormValue.mock.lastCall![0]).toBeNull()
  expect(setValidity).toHaveBeenLastCalledWith({})
  range.disabled = true
  range.formDisabledCallback(false)
  expect(start.disabled && end.disabled).toBe(true)
  range.disabled = false
  expect(entries()[0]).toEqual(['arrival', '2028-05-01'])
  expect(setValidity).toHaveBeenLastCalledWith(end.validity, end.validationMessage, end)
})

it('explains a date outside the allowed window even before a required start is chosen', () => {
  const { range, start, end } = setup()
  range.required = true
  expect(range.shadowRoot!.getElementById('error')!.hidden).toBe(true)
  range.min = '2028-03-01'
  range.end = '2028-02-01'
  expect(start.hasAttribute('aria-invalid')).toBe(false)
  expect(end.getAttribute('aria-invalid')).toBe('true')
  expect(range.shadowRoot!.getElementById('error')!.hidden).toBe(false)
  expect(range.shadowRoot!.getElementById('error')!.textContent).toBe(end.validationMessage)
})

it('emits one pair per edit and resets each endpoint to its latest independent default', () => {
  const { range, end } = setup()
  const change = vi.fn()
  range.addEventListener('kc-change', change)
  range.setAttribute('start', '2028-05-01')
  end.value = '2028-05-03'
  end.dispatchEvent(new Event('input'))
  end.dispatchEvent(new Event('change'))
  expect(change.mock.calls[0][0]).toMatchObject({
    detail: { start: '2028-05-01', end: '2028-05-03' },
    bubbles: true,
    composed: true,
  })
  range.setAttribute('start', '2028-05-02')
  range.setAttribute('end', '2028-05-04')
  expect([range.start, range.end]).toEqual(['2028-05-02', '2028-05-03'])
  range.formResetCallback()
  expect(range.end).toBe('2028-05-04')
  range.end = ''
  expect(change).toHaveBeenCalledOnce()
})
