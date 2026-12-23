import styles from '../assets/css/choices.css?inline'
import { el, icon, KcElement } from './base.js'
import { CheckField, choice, Field, label, MultiField } from './forms.js'
import { iconButton } from './actions.js'

export class KcButtonGroup extends KcElement {
  static styles = styles
  static observedAttributes = ['label', 'vertical']
  private readonly group = el('div', 'kc-button-group', el('slot'))

  protected render() {
    this.group.setAttribute('role', 'group')
    this.group.setAttribute('aria-label', this.attr('label'))
    this.group.classList.toggle('kc-button-group--vertical', this.hasAttribute('vertical'))
    if (!this.group.parentNode) this.root.append(this.group)
  }
}

export class KcToggleButton extends CheckField<HTMLButtonElement> {
  static styles = styles
  static get observedAttributes() {
    return [...CheckField.observedAttributes, 'icon']
  }
  protected readonly control = el('button', 'kc-button kc-toggle')

  click() {
    this.control.click()
  }

  protected build(caption: HTMLElement) {
    this.control.type = 'button'
    this.control.append(caption)
    this.control.onclick = () => this.commitChecked(!this.checked)
    return [this.control]
  }

  protected update() {
    const button = this.control
    button.setAttribute('aria-pressed', String(this.checked))
    button.classList.toggle('kc-button--secondary', !this.checked)
    button.querySelector('svg')?.remove()
    if (this.attr('icon')) button.prepend(icon(this.attr('icon')))
  }
}

export class KcSlider extends Field<HTMLInputElement> {
  static styles = styles
  static get observedAttributes() {
    return [...Field.observedAttributes, 'min', 'max', 'step', 'unit']
  }
  static get upgradeProperties() {
    return [...Field.upgradeProperties, 'min', 'max', 'step']
  }

  protected readonly control = el('input', 'kc-slider')
  private readonly reading = el('span', 'kc-slider__reading')
  private previous = ''

  get min() {
    return this.attr('min', '0')
  }
  set min(value: string) {
    this.setAttribute('min', value)
  }
  get max() {
    return this.attr('max', '100')
  }
  set max(value: string) {
    this.setAttribute('max', value)
  }
  get step() {
    return this.attr('step', '1')
  }
  set step(value: string) {
    this.setAttribute('step', value)
  }
  get value() {
    return this.isConnected ? this.control.value : super.value
  }
  set value(value: string) {
    super.value = value
  }

  protected build(caption: HTMLElement) {
    this.control.type = 'range'
    const commit = () => {
      const previous = this.previous
      this.display()
      this.commit(this.value, previous)
    }
    this.control.oninput = this.control.onchange = commit
    this.reading.setAttribute('aria-hidden', 'true')
    return [el('div', 'kc-slider__header', label(caption), this.reading), this.control]
  }

  private display() {
    const input = this.control
    this.previous = input.value
    const low = Number(input.min) || 0
    const high = Number(input.max)
    const range = (input.max && Number.isFinite(high) ? high : 100) - low
    const position = range > 0 ? ((input.valueAsNumber - low) / range) * 100 : 0
    input.style.setProperty('--kc-fill', position + '%')
    this.reading.textContent = input.value + this.attr('unit')
    if (this.attr('unit')) input.setAttribute('aria-valuetext', this.reading.textContent)
    else input.removeAttribute('aria-valuetext')
  }

  protected update() {
    const input = this.control
    input.min = this.min
    input.max = this.max
    input.step = this.step
    // The browser clamps to the range, snaps to the step and chooses the default midpoint.
    if (input.value !== super.value) input.value = super.value
    this.display()
  }
}

export class KcRating extends Field<HTMLFieldSetElement> {
  static styles = styles
  static get observedAttributes() {
    return [...Field.observedAttributes, 'max', 'clear-label']
  }
  static get upgradeProperties() {
    return [...Field.upgradeProperties, 'max']
  }
  protected readonly control = el('fieldset', 'kc-radio-group')
  private readonly row = el('div', 'kc-rating')
  private readonly clear = iconButton(
    'close',
    '',
    'kc-button kc-icon-button kc-button--ghost kc-button--sm',
  )
  private readonly radios: HTMLInputElement[] = []

  get max() {
    const max = Number(this.attr('max'))
    return Number.isInteger(max) && max > 0 && max <= 10 ? String(max) : '5'
  }
  set max(value: string) {
    this.setAttribute('max', value)
  }
  get value() {
    const value = super.value
    return /^[1-9]$|^10$/.test(value) && Number(value) <= Number(this.max) ? value : ''
  }
  set value(value: string) {
    super.value = value
  }
  protected get submission() {
    return this.value || null
  }

  protected build(caption: HTMLElement) {
    this.control.append(el('legend', 'kc-field__label', caption), this.row)
    this.control.onchange = (event) => {
      if (event.target instanceof HTMLInputElement) {
        this.clear.hidden = false
        this.commit(event.target.value)
      }
    }
    this.clear.onclick = () => {
      this.value = ''
      this.focus()
      this.emit('kc-change', '')
    }
    return [this.control]
  }

  protected update() {
    const max = Number(this.max)
    while (this.radios.length > max) this.radios.pop()!.parentElement!.remove()
    while (this.radios.length < max) {
      const input = el('input', 'kc-choice__input')
      input.type = 'radio'
      input.value = String(this.radios.push(input))
      this.row.append(el('label', '', input, icon('songket', 28)))
    }
    const value = this.value
    for (const input of this.radios) {
      input.setAttribute('aria-label', input.value + ' / ' + max)
      input.name = this.name || 'rating'
      input.checked = input.value === value
      input.required = this.required
      input.disabled = this.control.disabled
    }
    this.clear.title = this.attr('clear-label', 'Clear rating')
    this.clear.setAttribute('aria-label', this.clear.title)
    this.clear.hidden = !value
    this.clear.disabled = this.control.disabled
    if (this.row.lastChild !== this.clear) this.row.append(this.clear)
  }
}

function column(selected: boolean) {
  const title = el('span', 'kc-field__label')
  title.id = selected ? 'selected' : 'available'
  const list = el('ul')
  const button = el('button', 'kc-button kc-button--sm')
  button.type = 'button'
  if (selected) button.classList.add('kc-button--secondary')
  const panel = el('div', 'kc-transfer__panel', title, list, button)
  panel.setAttribute('role', 'group')
  panel.setAttribute('aria-labelledby', title.id)
  return { selected, title, list, button, panel }
}

export class KcTransferList extends MultiField<HTMLFieldSetElement> {
  static styles = styles
  static get observedAttributes() {
    return [
      ...MultiField.observedAttributes,
      'available-label',
      'selected-label',
      'add-label',
      'remove-label',
    ]
  }
  protected readonly control = el('fieldset', 'kc-radio-group')
  private readonly columns = [column(false), column(true)]
  private previous?: readonly string[]

  protected build(caption: HTMLElement) {
    const panels = el('div', 'kc-transfer')
    this.control.append(el('legend', 'kc-field__label', caption), panels)
    for (const column of this.columns) {
      const { list, title, button, selected, panel } = column
      title.setAttribute('aria-live', 'polite')
      list.onchange = () => this.update()
      button.onclick = () => {
        const marked = [...list.querySelectorAll<HTMLInputElement>('input:checked:enabled')].map(
          (input) => input.value,
        )
        if (!marked.length) return
        this.value = selected
          ? this.value.filter((id) => !marked.includes(id))
          : [...this.value, ...marked]
        // An empty source disables its action. Keep focus in the same list when possible.
        const first = list.querySelector<HTMLInputElement>('input:enabled')
        if (first) first.focus()
        else this.focus()
        this.emit('kc-change', this.value)
      }
      panels.append(panel)
    }
    return [this.control]
  }

  protected update() {
    // Keep item focus and pending checks when only labels or validation change.
    if (this.previous !== this.value) {
      const focused = this.root.activeElement
      const ids = new Set(this.value)
      for (const { selected, list } of this.columns) {
        const options = selected
          ? this.value.map((id) => this.enabled.get(id)!)
          : this.options.filter((item) => !ids.has(item.value))
        const marked = new Set(
          [...list.querySelectorAll<HTMLInputElement>('input:checked')].map(
            (input) => input.value,
          ),
        )
        list.replaceChildren(
          ...options.map((item) => {
            const input = el('input')
            input.value = item.value
            input.disabled = Boolean(item.disabled)
            input.checked = !input.disabled && marked.has(item.value)
            return el(
              'li',
              '',
              el(
                'label',
                'kc-field__label kc-field__label--choice',
                choice(input, 'checkbox'),
                item.label,
              ),
            )
          }),
        )
      }
      this.previous = this.value
      if (focused instanceof HTMLInputElement) {
        const target = [...this.control.querySelectorAll<HTMLInputElement>('input:enabled')].find(
          (input) => input.value === focused.value,
        )
        if (target) target.focus()
        else this.focus()
      }
    }
    for (const { title, button, list, selected } of this.columns) {
      const heading = selected
        ? this.attr('selected-label', 'Selected')
        : this.attr('available-label', 'Available')
      const count = heading + ' (' + list.childElementCount + ')'
      if (title.textContent !== count) title.textContent = count
      const checked = list.querySelectorAll('input:checked').length
      button.disabled = this.control.disabled || !checked
      const action = selected
        ? this.attr('remove-label', 'Remove')
        : this.attr('add-label', 'Add')
      button.replaceChildren(
        icon(selected ? 'minus' : 'plus', 16),
        action + (checked ? ' (' + checked + ')' : ''),
      )
    }
  }

  formResetCallback() {
    for (const input of this.control.querySelectorAll('input')) input.checked = false
    super.formResetCallback()
  }
}
