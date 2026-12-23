import { iconButton } from './actions.js'
import { el } from './base.js'

const day = 86400000
const nav = 'kc-button kc-button--ghost kc-button--sm'
const arrow = nav + ' kc-icon-button'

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

function format(options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat(undefined, { ...options, calendar: 'gregory', timeZone: 'UTC' })
}

/** The same editable field handles both keyboard entry and calendar selections. */
export class Calendar {
  private readonly trigger = iconButton('calendar', '', arrow)
  private readonly dialog = el('dialog', 'kc-dialog kc-calendar')
  readonly box: HTMLElement

  constructor(private readonly input: HTMLInputElement) {
    input.type = 'date'
    input.className = 'kc-control kc-control--date'
    this.box = el('div', 'kc-field__box', input, this.trigger, this.dialog)
    this.trigger.setAttribute('aria-haspopup', 'dialog')
    this.trigger.onclick = () => this.open(this.trigger)
    input.onclick = (event) => {
      event.preventDefault()
      this.open(input)
    }
    input.onkeydown = (event) => {
      if (
        event.key === ' ' ||
        event.key === 'F4' ||
        (event.altKey && event.key === 'ArrowDown')
      ) {
        event.preventDefault()
        this.open(input)
      }
    }
  }

  update(label: string) {
    this.trigger.title = label ? 'Choose date for ' + label : 'Choose date'
    this.trigger.setAttribute('aria-label', this.trigger.title)
    this.trigger.disabled = this.input.disabled || this.input.readOnly
    this.close()
  }

  close() {
    if (this.dialog.open) this.dialog.close()
    this.trigger.setAttribute('aria-expanded', 'false')
  }

  private open(opener: HTMLElement) {
    const { input, trigger, dialog } = this
    if (trigger.disabled || dialog.open) return
    const probe = el('input')
    probe.type = 'date'
    const bound = (value: string, fallback: string) => {
      probe.value = value
      if (!probe.value) probe.value = fallback
      return probe.valueAsNumber
    }
    const min = bound(input.min, '0001-01-01')
    const max = bound(input.max, '9999-12-31')
    if (min > max) return
    const now = new Date()
    const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
    const selected = input.valueAsNumber
    let active = Number.isNaN(selected) ? today : selected
    const month = format({ month: 'long', year: 'numeric' })
    const weekday = format({ weekday: 'short' })
    const full = format({ dateStyle: 'full' })
    const heading = el('h2', 'kc-dialog__title')
    heading.setAttribute('aria-live', 'polite')
    const previous = iconButton('chevron-left', 'Previous month', arrow)
    const next = iconButton('chevron-right', 'Next month', arrow)
    const grid = el('table')
    grid.setAttribute('role', 'grid')
    const header = grid.createTHead().insertRow()
    for (let i = 0; i < 7; i++) {
      // 5 January 1970 is a Monday.
      header.append(el('th', '', weekday.format((4 + i) * day)))
    }
    const body = grid.createTBody()
    const dismiss = () => {
      this.close()
      opener.focus()
    }
    const choose = (time?: number) => {
      dismiss()
      // WebKit rejects NaN on date inputs. Clear through the string setter.
      if (time === undefined) input.value = ''
      else input.valueAsNumber = time
      input.dispatchEvent(new Event('input', { bubbles: true, composed: true }))
    }
    const action = (label: string, run: () => void) => {
      const button = el('button', nav, label)
      button.type = 'button'
      button.onclick = run
      return button
    }
    const jump = action('Today', () => choose(today))
    jump.disabled = today < min || today > max
    const clear = action('Clear', () => choose())
    clear.disabled = !input.value && !input.validity.badInput
    dialog.setAttribute('aria-label', trigger.title)
    dialog.replaceChildren(
      el('div', 'kc-dialog__header', heading, previous, next),
      grid,
      el('div', 'kc-dialog__footer', jump, clear, action('Cancel', dismiss)),
    )

    const display = (time: number, navigation?: HTMLButtonElement) => {
      active = Math.max(min, Math.min(max, time))
      const date = new Date(active)
      const first = date.setUTCDate(1)
      const offset = monday(date)
      const last = date.setUTCMonth(date.getUTCMonth() + 1, 0)
      previous.disabled = first <= min
      next.disabled = last >= max
      heading.textContent = month.format(active)
      grid.setAttribute('aria-label', heading.textContent)
      body.replaceChildren()
      let row = body.insertRow()
      let current: HTMLButtonElement | undefined
      for (let i = 0; i < offset; i++) row.insertCell()
      for (let time = first, n = 1; time <= last; time += day, n++) {
        if (row.cells.length === 7) row = body.insertRow()
        const cell = row.insertCell()
        const button = action(String(n), () => choose(time))
        button.disabled = time < min || time > max
        button.setAttribute('aria-label', full.format(time))
        cell.setAttribute('aria-selected', String(time === selected))
        if (time === today) button.setAttribute('aria-current', 'date')
        button.tabIndex = -1
        if (time === active) {
          button.tabIndex = 0
          current = button
        }
        cell.append(button)
      }
      // The month button can become disabled at the edge of the interval.
      if (current && !dialog.open) current.autofocus = true
      else if (!navigation || navigation.disabled) current?.focus()
    }

    previous.onclick = () => display(shiftMonth(active, -1), previous)
    next.onclick = () => display(shiftMonth(active, 1), next)
    grid.onkeydown = (event) => {
      const start = monday(new Date(active))
      const forward = grid.matches(':dir(rtl)') ? -1 : 1
      const moves: Record<string, number> = {
        ArrowLeft: -forward,
        ArrowRight: forward,
        ArrowDown: 7,
        ArrowUp: -7,
        Home: -start,
        End: 6 - start,
      }
      const key = event.key
      if (key === 'PageUp' || key === 'PageDown')
        display(shiftMonth(active, (key === 'PageUp' ? -1 : 1) * (event.shiftKey ? 12 : 1)))
      else if (Object.hasOwn(moves, key)) display(active + moves[key] * day)
      else return
      event.preventDefault()
      event.stopPropagation()
    }
    dialog.onkeydown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        dismiss()
      }
    }
    dialog.oncancel = dismiss
    dialog.onclick = (event) => {
      if (event.target === dialog) dismiss()
    }
    trigger.setAttribute('aria-expanded', 'true')
    display(active)
    dialog.showModal()
  }
}
