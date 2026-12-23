import { iconButton } from './actions.js'
import { el, icon } from './base.js'
import { action, arrow, bounds, pickerLabels, type Choose } from './picker.js'
import { nameButton, wording } from './labels.js'

export function calendarLabels() {
  return [
    ...pickerLabels,
    'lang',
    'previous-month-label',
    'next-month-label',
    'previous-years-label',
    'next-years-label',
    'choose-year-label',
    'back-to-days-label',
    'today-label',
  ]
}

const day = 86400000
const year = (time: number) => new Date(time).getUTCFullYear()

// Native date inputs store calendar days at UTC midnight, including across DST.
function monday(date: Date) {
  return (date.getUTCDay() + 6) % 7
}

function shiftMonth(time: number, offset: number) {
  const date = new Date(time)
  const target = date.getUTCDate()
  date.setUTCMonth(date.getUTCMonth() + offset + 1, 0)
  return date.setUTCDate(Math.min(target, date.getUTCDate()))
}

export function calendar(
  host: HTMLElement,
  input: HTMLInputElement,
  choose: Choose,
  clear: HTMLElement,
  cancel: HTMLElement,
) {
  const [min, max] = bounds(input, '0001-01-01', '9999-12-31')
  if (min > max) return
  const now = new Date()
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  const selected = input.valueAsNumber
  const previous = iconButton('chevron-left', '', arrow)
  const next = iconButton('chevron-right', '', arrow)
  const grid = el('table')
  grid.role = 'grid'
  const head = grid.createTHead()
  const header = head.insertRow()
  const body = grid.createTBody()
  const jump = action('', () => choose(today))
  jump.disabled = today < min || today > max

  // Browsing years keeps the original month and day until a year is chosen.
  let active = Number.isNaN(selected) ? today : selected
  let years = false
  let cursor = active
  const title = action('', () => {
    years = !years
    display(years ? year(active) : active)
  })
  const heading = el('h2', 'kc-dialog__title', title)
  heading.setAttribute('aria-live', 'polite')
  let relabel: () => void

  function display(target: number, navigation?: HTMLButtonElement) {
    const low = years ? year(min) : min
    const high = years ? year(max) : max
    cursor = Math.max(low, Math.min(high, target))
    if (!years) active = cursor
    const date = new Date(active)
    const first = years ? cursor - ((cursor - low) % 12) : date.setUTCDate(1)
    const last = years ? Math.min(first + 11, high) : date.setUTCMonth(date.getUTCMonth() + 1, 0)
    relabel = () => {
      let locale: string | undefined
      try {
        locale = Intl.getCanonicalLocales(host.lang || undefined)[0]
      } catch {
        // Invalid language tags use the browser's date format.
      }
      const format = (options: Intl.DateTimeFormatOptions) =>
        new Intl.DateTimeFormat(locale, { ...options, calendar: 'gregory', timeZone: 'UTC' })
      const caption = years
        ? first === last
          ? String(first)
          : first + ' – ' + last
        : format({ month: 'long', year: 'numeric' }).format(active)
      const mode = years ? 'years' : 'month'
      nameButton(previous, wording(host, 'previous-' + mode, 'Previous ' + mode))
      nameButton(next, wording(host, 'next-' + mode, 'Next ' + mode))
      jump.textContent = wording(host, 'today', 'Today')
      title.replaceChildren(caption, icon(years ? 'chevron-up' : 'chevron-down', 16))
      const prompt = years
        ? wording(host, 'back-to-days', 'Back to days')
        : wording(host, 'choose-year', 'Choose year')
      title.ariaLabel = prompt + ', ' + caption
      grid.ariaLabel = caption
      if (years) return
      const weekday = format({ weekday: 'short' })
      // 5 January 1970 is a Monday.
      header.replaceChildren(
        ...Array.from({ length: 7 }, (_, i) => el('th', '', weekday.format((4 + i) * day))),
      )
      const full = format({ dateStyle: 'full' })
      body
        .querySelectorAll('button')
        .forEach((button, i) => (button.ariaLabel = full.format(first + i * day)))
    }
    previous.disabled = first <= low
    next.disabled = last >= high
    title.disabled = year(min) === year(max)
    head.hidden = years
    body.replaceChildren()
    let row = body.insertRow()
    let current: HTMLButtonElement | undefined
    const offset = years ? 0 : monday(new Date(first))
    for (let i = 0; i < offset; i++) row.insertCell()
    for (let time = first, n = 1; time <= last; time += years ? 1 : day, n++) {
      if (row.cells.length === (years ? 3 : 7)) row = body.insertRow()
      const cell = row.insertCell()
      const button = action(String(years ? time : n), () => {
        if (!years) return choose(time)
        years = false
        display(shiftMonth(active, 12 * (time - year(active))))
      })
      button.disabled = time < low || time > high
      cell.setAttribute('aria-selected', String(time === (years ? year(selected) : selected)))
      if (time === (years ? year(today) : today)) button.setAttribute('aria-current', 'date')
      button.tabIndex = -1
      if (time === cursor) {
        button.tabIndex = 0
        current = button
      }
      cell.append(button)
    }
    if (years) while (row.cells.length < 3) row.insertCell()
    if (grid.isConnected) relabel()
    // The navigation button can become disabled at the edge of the interval.
    if (current && !grid.isConnected) current.autofocus = true
    else if (!navigation || navigation.disabled) current?.focus()
  }

  const page = (offset: number) => (years ? cursor + offset * 12 : shiftMonth(active, offset))
  previous.onclick = () => display(page(-1), previous)
  next.onclick = () => display(page(1), next)
  grid.onkeydown = (event) => {
    const start = years ? (cursor - year(min)) % 3 : monday(new Date(active))
    const forward = grid.matches(':dir(rtl)') ? -1 : 1
    const width = years ? 3 : 7
    const moves: Record<string, number> = {
      ArrowLeft: -forward,
      ArrowRight: forward,
      ArrowDown: width,
      ArrowUp: -width,
      Home: -start,
      End: width - 1 - start,
    }
    const key = event.key
    if (key === 'PageUp' || key === 'PageDown')
      display(page((key === 'PageUp' ? -1 : 1) * (event.shiftKey && !years ? 12 : 1)))
    else if (Object.hasOwn(moves, key)) display(cursor + moves[key] * (years ? 1 : day))
    else return
    event.preventDefault()
    event.stopPropagation()
  }
  display(active)
  return {
    content: [
      el('div', 'kc-dialog__header', heading, previous, next),
      grid,
      el('div', 'kc-dialog__footer', jump, clear, cancel),
    ],
    relabel: () => relabel(),
  }
}
