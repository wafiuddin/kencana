import { iconButton } from './actions.js'
import { el } from './base.js'
import { action, arrow, bounds, type Choose } from './picker.js'
import { nameButton, wording } from './labels.js'

const minute = 60000

/** Offer only times accepted by the editable field, including overnight intervals. */
export function clock(
  host: HTMLElement,
  input: HTMLInputElement,
  choose: Choose,
  clear: HTMLElement,
  cancel: HTMLElement,
) {
  const [min, max] = bounds(input, '00:00', '23:59')
  const step = Number(input.step) * 1000
  const times = new Map<string, string[]>()
  // Native time steps use min as the base even when the interval crosses midnight.
  for (let time = min % step; time < 1440 * minute; time += step) {
    if (min <= max ? time < min || time > max : time < min && time > max) continue
    const [hour, minutes] = new Date(time).toISOString().slice(11, 16).split(':')
    if (!times.has(hour)) times.set(hour, [])
    times.get(hour)!.push(minutes)
  }

  const hour = el('select')
  const minutes = el('select')
  const columns: (() => void)[] = []
  const column = (select: HTMLSelectElement, label: string) => {
    const step = (offset: number) => {
      const button = iconButton(offset > 0 ? 'chevron-up' : 'chevron-down', '', arrow)
      button.onclick = () => {
        const count = select.length
        select.selectedIndex = (select.selectedIndex + offset + count) % count
        select.dispatchEvent(new Event('change'))
      }
      return button
    }
    const caption = el('label', 'kc-field__hint')
    caption.htmlFor = select.id = label
    const more = step(1)
    const less = step(-1)
    columns.push(() => {
      const text = (caption.textContent = wording(host, label.toLowerCase(), label))
      nameButton(more, wording(host, 'increase', 'Increase {label}', { label: text }))
      nameButton(less, wording(host, 'decrease', 'Decrease {label}', { label: text }))
    })
    return el('div', '', caption, more, select, less)
  }
  const fill = (select: HTMLSelectElement, values: string[], value: string) => {
    select.replaceChildren(...values.map((item) => new Option(item, item, false, item === value)))
    if (select.selectedIndex < 0) select.selectedIndex = 0
    for (const button of select.parentElement!.querySelectorAll('button'))
      button.disabled = values.length < 2
  }
  const dial = el('div', 'kc-clock', column(hour, 'Hour'), column(minutes, 'Minute'))
  const [h, m] = (input.value || input.min).split(':')
  fill(hour, [...times.keys()], h)
  const refresh = () => fill(minutes, times.get(hour.value) ?? [], minutes.value || m)
  hour.onchange = refresh
  refresh()
  hour.autofocus = true
  const apply = action('', () =>
    choose((Number(hour.value) * 60 + Number(minutes.value)) * minute),
  )
  apply.classList.remove('kc-button--ghost')
  apply.disabled = !times.size
  const heading = el('h2', 'kc-dialog__title')
  return {
    content: [
      el('div', 'kc-dialog__header', heading),
      dial,
      el('div', 'kc-dialog__footer', clear, cancel, apply),
    ],
    relabel() {
      heading.textContent = wording(host, 'choose-time', 'Choose time')
      apply.textContent = wording(host, 'set-time', 'Set time')
      for (const update of columns) update()
    },
  }
}
