import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { defineDatePicker, defineDateRange } from '../web/index.js'

beforeAll(() => {
  defineDatePicker()
  defineDateRange()
  // jsdom supports the open attribute but lacks the modal methods.
  HTMLDialogElement.prototype.showModal ??= function () {
    this.open = true
    this.querySelector<HTMLElement>('[autofocus]')?.focus()
  }
  HTMLDialogElement.prototype.close ??= function () {
    this.open = false
    this.dispatchEvent(new Event('close'))
  }
})
afterEach(() => document.body.replaceChildren())

function mount<T extends 'kc-date-picker' | 'kc-date-range'>(tag: T) {
  const field = document.createElement(tag)
  field.setAttribute('label', 'Visit')
  const change = vi.fn()
  field.addEventListener('kc-change', change)
  document.body.append(field)
  const root = field.shadowRoot!
  const [trigger, endTrigger] = root.querySelectorAll<HTMLButtonElement>(
    'button[aria-haspopup="dialog"]',
  )
  const panel = () => root.querySelector('dialog[open]')
  const action = (label: string) =>
    [...panel()!.querySelectorAll('button')].find((button) => button.textContent === label)!
  const chooseYear = () =>
    panel()!.querySelector<HTMLButtonElement>('[aria-label^="Choose year"]')!.click()
  const choices = () => [
    ...panel()!.querySelectorAll<HTMLButtonElement>('[role="grid"] td button'),
  ]
  const day = (number: number) =>
    choices().find((button) => button.textContent === String(number))!
  const active = () => {
    const targets = choices().filter((button) => button.tabIndex === 0)
    expect(targets).toHaveLength(1)
    expect(root.activeElement).toBe(targets[0])
    return targets[0]
  }
  const key = (key: string, init?: KeyboardEventInit) =>
    root.activeElement!.dispatchEvent(
      new KeyboardEvent('keydown', {
        key,
        bubbles: true,
        composed: true,
        cancelable: true,
        ...init,
      }),
    )
  return {
    field,
    change,
    trigger,
    endTrigger,
    panel,
    action,
    chooseYear,
    choices,
    day,
    active,
    key,
  }
}

it('browses years independently of selection and keeps February when leaving a leap year', () => {
  const { field, trigger, chooseYear, choices, active, key, change, panel } =
    mount('kc-date-picker')
  field.min = '2025-01-01'
  field.value = '2028-02-29'
  trigger.click()
  chooseYear()
  expect(choices()).toHaveLength(12)
  expect(active().textContent).toBe('2028')
  key('ArrowDown')
  expect(active().textContent).toBe('2031')
  key('ArrowLeft')
  expect(active().textContent).toBe('2030')
  expect(panel()!.querySelector('[aria-selected="true"]')!.textContent).toBe('2028')
  active().click()
  expect(active().textContent).toBe('28')
  expect(field.value).toBe('2028-02-29')
  expect(change).not.toHaveBeenCalled()
  active().click()
  expect(field.value).toBe('2030-02-28')
  expect(change).toHaveBeenCalledOnce()
})

it('limits the last year page and clamps the day to the end of the booking window', () => {
  const { field, trigger, chooseYear, choices, panel, active, day, key } = mount('kc-date-picker')
  field.min = '2020-01-01'
  field.max = '2033-10-15'
  field.value = '2021-11-30'
  trigger.click()
  chooseYear()
  key('PageDown')
  expect(choices().map((button) => button.textContent)).toEqual(['2032', '2033'])
  expect(panel()!.querySelector<HTMLButtonElement>('[aria-label="Next years"]')!.disabled).toBe(
    true,
  )
  key('End')
  expect(active().textContent).toBe('2033')
  key('PageUp')
  expect(active().textContent).toBe('2021')
  key('PageDown')
  active().click()
  expect(active().textContent).toBe('15')
  expect(day(16).disabled).toBe(true)
  active().click()
  expect(field.value).toBe(field.max)
})

it('limits end years by the start date and cancels year browsing without changing either date', () => {
  const { field, endTrigger, chooseYear, choices, active, day, key, panel, change } =
    mount('kc-date-range')
  field.start = '2027-06-14'
  field.end = '2028-01-03'
  endTrigger.click()
  chooseYear()
  expect(choices()[0].textContent).toBe('2027')
  key('ArrowLeft')
  active().click()
  expect(active().textContent).toBe('14')
  expect(day(13).disabled).toBe(true)
  chooseYear()
  key('Escape')
  expect(panel()).toBeNull()
  expect(field.shadowRoot!.activeElement).toBe(endTrigger)
  expect([field.start, field.end]).toEqual(['2027-06-14', '2028-01-03'])
  expect(change).not.toHaveBeenCalled()
})

it('clamps month and year navigation to the last day and commits only the chosen date', () => {
  const { field, change, panel, active, key } = mount('kc-date-picker')
  field.value = '2028-01-31'
  field.focus()
  expect(key('ArrowDown', { altKey: true })).toBe(false)
  expect(active().closest('td')!.getAttribute('aria-selected')).toBe('true')
  key('PageDown')
  expect(active().textContent).toBe('29')
  key('PageDown', { shiftKey: true })
  expect(active().textContent).toBe('28')
  expect(field.value).toBe('2028-01-31')
  expect(change).not.toHaveBeenCalled()
  active().click()
  expect(panel()).toBeNull()
  expect(field.value).toBe('2029-02-28')
  expect(change).toHaveBeenCalledOnce()
  expect(change.mock.calls[0][0].detail).toBe('2029-02-28')
})

it('keeps week navigation inside the allowed interval and dismisses without editing', () => {
  const { field, trigger, change, panel, day, active, key } = mount('kc-date-picker')
  field.min = '2028-02-27'
  field.max = '2028-03-04'
  field.value = '2028-02-29'
  trigger.click()
  expect(day(26).disabled).toBe(true)
  day(26).click()
  expect(active().textContent).toBe('29')
  key('Home')
  expect(active().textContent).toBe('28')
  key('ArrowUp')
  expect(active().textContent).toBe('27')
  key('ArrowRight')
  key('End')
  expect(active().textContent).toBe('4')
  expect(day(5).disabled).toBe(true)
  expect(key('Escape')).toBe(false)
  expect(panel()).toBeNull()
  expect(field.value).toBe('2028-02-29')
  expect(change).not.toHaveBeenCalled()
})

it('returns focus to the grid at the last available month and closes on form reset', () => {
  const { field, trigger, panel, active, change } = mount('kc-date-picker')
  field.setAttribute('value', '2028-01-31')
  field.max = '2028-02-23'
  trigger.click()
  const next = panel()!.querySelector<HTMLButtonElement>('[aria-label="Next month"]')!
  next.focus()
  next.click()
  expect(next.disabled).toBe(true)
  expect(active().textContent).toBe('23')
  field.formResetCallback()
  expect(panel()).toBeNull()
  expect(trigger.getAttribute('aria-expanded')).toBe('false')
  expect(field.value).toBe('2028-01-31')
  expect(change).not.toHaveBeenCalled()
})

it('blocks edits on unavailable fields and restores the default after clearing', () => {
  const { field, trigger, panel, action, day, change } = mount('kc-date-picker')
  field.setAttribute('value', '2028-02-09')
  field.readOnly = true
  trigger.click()
  expect(panel()).toBeNull()
  field.readOnly = false
  field.formDisabledCallback(true)
  trigger.click()
  expect(panel()).toBeNull()
  field.formDisabledCallback(false)
  trigger.click()
  day(9).click()
  expect(change).not.toHaveBeenCalled()
  trigger.click()
  action('Clear').click()
  expect(field.value).toBe('')
  expect(change.mock.calls[0][0].detail).toBe('')
  field.formResetCallback()
  expect(field.value).toBe('2028-02-09')
  expect(change).toHaveBeenCalledOnce()
})

it('updates the end calendar after the start moves and permits a same-day visit', () => {
  const { field, trigger, endTrigger, day, change } = mount('kc-date-range')
  field.start = '2028-02-26'
  field.end = '2028-02-27'
  trigger.click()
  day(29).click()
  endTrigger.click()
  expect(day(28).disabled).toBe(true)
  day(29).click()
  expect(change.mock.calls.map(([event]) => event.detail)).toEqual([
    { start: '2028-02-29', end: '2028-02-27' },
    { start: '2028-02-29', end: '2028-02-29' },
  ])
})

it('chooses the local calendar day near midnight even after browsing another year', () => {
  vi.setSystemTime(new Date(2028, 0, 1, 0, 15))
  try {
    const { field, trigger, panel, active, action } = mount('kc-date-picker')
    trigger.click()
    expect(active().getAttribute('aria-current')).toBe('date')
    panel()!.querySelector<HTMLButtonElement>('[aria-label="Previous month"]')!.click()
    expect(panel()!.querySelector('[aria-current="date"]')).toBeNull()
    action('Today').click()
    expect(field.value).toBe('2028-01-01')
  } finally {
    vi.useRealTimers()
  }
})
