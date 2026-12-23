import { el, KcElement } from './base.js'
import { calendar, calendarLabels } from './calendar.js'
import { Picker } from './picker.js'

const dates = ['start', 'end'] as const
type DateKey = (typeof dates)[number]

/** Both calendar dates participate in the same validity check but keep their own form names. */
export class KcDateRange extends KcElement {
  static formAssociated = true
  static upgradeProperties = ['start', 'end', 'min', 'max', 'disabled', 'required']
  static get observedAttributes() {
    return [
      ...KcDateRange.upgradeProperties,
      ...calendarLabels(),
      'label',
      'start-label',
      'end-label',
      'start-name',
      'end-name',
      'hint',
      'error',
    ]
  }

  readonly #internals = this.attachInternals()
  readonly #caption = el('span')
  readonly #mark = el('span', 'kc-field__required', ' *')
  readonly #hintBox = el('div', 'kc-field__hint')
  readonly #errorBox = el('div', 'kc-field__error')
  readonly #inputs = { start: el('input'), end: el('input') }
  readonly #calendars = {
    start: new Picker(this, this.#inputs.start, 'date', calendar),
    end: new Picker(this, this.#inputs.end, 'date', calendar),
  }
  readonly #edited = new Set<DateKey>()
  #disabledByForm = false
  #state = ''

  constructor() {
    super()
    const row = el('div', 'kc-date-range__dates')
    for (const key of dates) {
      const input = this.#inputs[key]
      const label = el('label', 'kc-field__hint')
      label.htmlFor = input.id = key
      row.append(el('div', 'kc-field', label, this.#calendars[key].box))
      const change = () => {
        const previous = this.#state
        this.#edited.add(key)
        this.refresh()
        if (this.#state !== previous) this.emit('kc-change', { start: this.start, end: this.end })
      }
      input.addEventListener('input', change)
      input.addEventListener('change', change)
    }
    this.#mark.ariaHidden = 'true'
    this.#hintBox.id = 'hint'
    this.#errorBox.id = 'error'
    this.#errorBox.role = 'alert'
    this.root.append(
      el(
        'fieldset',
        'kc-field kc-date-range',
        el('legend', 'kc-field__label', this.#caption, this.#mark),
        row,
        this.#hintBox,
        this.#errorBox,
      ),
    )
  }

  get form() {
    return this.#internals.form
  }
  get validity() {
    return this.#internals.validity
  }
  get validationMessage() {
    return this.#internals.validationMessage
  }
  checkValidity() {
    return this.#internals.checkValidity()
  }
  reportValidity() {
    return this.#internals.reportValidity()
  }
  get disabled() {
    return this.hasAttribute('disabled')
  }
  set disabled(value: boolean) {
    this.toggleAttribute('disabled', value)
  }
  get required() {
    return this.hasAttribute('required')
  }
  set required(value: boolean) {
    this.toggleAttribute('required', value)
  }
  get min() {
    return this.attr('min')
  }
  set min(value: string) {
    this.setAttribute('min', value)
  }
  get max() {
    return this.attr('max')
  }
  set max(value: string) {
    this.setAttribute('max', value)
  }
  get start() {
    return this.#inputs.start.value
  }
  set start(value: string) {
    this.#edited.add('start')
    this.#inputs.start.value = value ?? ''
    this.refresh()
  }
  get end() {
    return this.#inputs.end.value
  }
  set end(value: string) {
    this.#edited.add('end')
    this.#inputs.end.value = value ?? ''
    this.refresh()
  }

  get #invalid() {
    return Object.values(this.#inputs).find(
      (input) => input.willValidate && !input.validity.valid,
    )
  }
  focus(options?: FocusOptions) {
    const target = this.#invalid ?? this.#inputs.start
    target.focus(options)
  }
  formDisabledCallback(disabled: boolean) {
    this.#disabledByForm = disabled
    this.refresh()
  }
  formResetCallback() {
    for (const key of dates) this.#calendars[key].close()
    this.#edited.clear()
    this.refresh()
  }
  formStateRestoreCallback(state: string) {
    const [start, end] = state.split('/')
    this.start = start
    this.end = end
  }
  disconnectedCallback() {
    for (const key of dates) this.#calendars[key].close()
  }

  protected render() {
    const disabled = this.disabled || this.#disabledByForm
    const data = new FormData()
    this.#caption.textContent = this.attr('label')
    this.#mark.hidden = !this.required
    this.#hintBox.textContent = this.attr('hint')
    this.#hintBox.hidden = !this.#hintBox.textContent
    for (const key of dates) {
      const input = this.#inputs[key]
      const label = this.attr(key + '-label', key === 'start' ? 'Start date' : 'End date')
      input.labels![0].textContent = label
      input.disabled = disabled
      input.required = this.required
      input.name = this.attr(key + '-name')
      if (!this.#edited.has(key)) input.value = this.attr(key)
      input.max = this.max
      // Moving the start forward must not silently discard an existing end date.
      input.min =
        key === 'end' && this.start && this.#inputs.start.validity.valid ? this.start : this.min
      this.#calendars[key].update(label)
      if (input.name) data.append(input.name, input.value)
    }
    this.#state = this.start + '/' + this.end
    this.#internals.setFormValue?.(disabled ? null : data, this.#state)
    const invalid = this.#invalid
    const message = disabled ? '' : this.attr('error')
    if (message)
      this.#internals.setValidity?.({ customError: true }, message, invalid ?? this.#inputs.start)
    else if (invalid)
      this.#internals.setValidity?.(invalid.validity, invalid.validationMessage, invalid)
    else this.#internals.setValidity?.({})

    // Leave required fields quiet until validation. Explain impossible ranges immediately.
    const outOfRange = Object.values(this.#inputs).find(
      (input) => input.willValidate && input.value && !input.validity.valid,
    )
    const error = message || outOfRange?.validationMessage || ''
    this.#errorBox.hidden = !error
    if (this.#errorBox.textContent !== error) this.#errorBox.textContent = error
    for (const input of Object.values(this.#inputs)) {
      const failed = !!message || input === outOfRange
      input.ariaInvalid = failed ? 'true' : null
      const ids = [this.#hintBox.hidden ? '' : 'hint', failed ? 'error' : ''].join(' ').trim()
      if (ids) input.setAttribute('aria-describedby', ids)
      else input.removeAttribute('aria-describedby')
    }
  }
}
