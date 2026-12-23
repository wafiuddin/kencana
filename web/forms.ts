import type { KcOption } from '../types/forms.js'
import { KcElement, el, icon } from './base.js'
import { calendar, calendarLabels } from './calendar.js'
import { clock } from './clock.js'
import { Picker, pickerLabels } from './picker.js'
import { Suggestions } from './suggestions.js'

type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | HTMLButtonElement

export function choice(input: HTMLInputElement, kind: 'checkbox' | 'switch' | 'radio') {
  input.type = kind === 'radio' ? 'radio' : 'checkbox'
  input.className = 'kc-choice__input'
  if (kind === 'switch') input.role = 'switch'
  const face = el('span', 'kc-choice__face')
  face.ariaHidden = 'true'
  if (kind === 'checkbox') face.append(icon('check', 16))
  return el('span', 'kc-choice kc-choice--' + kind, input, face)
}

/** Keep the actual control mounted while the user types or a framework updates a label. */
abstract class FieldFrame<T extends Control | HTMLFieldSetElement> extends KcElement {
  static formAssociated = true
  static observedAttributes = [
    'name',
    'label',
    'hint',
    'error',
    'required',
    'disabled',
    'error-live',
  ]
  static upgradeProperties = ['name', 'disabled', 'required']
  readonly #internals = this.attachInternals()
  readonly #frame = el('div', 'kc-field')
  readonly #caption = el('span')
  readonly #hintBox = el('div', 'kc-field__hint')
  readonly #errorBox = el('div', 'kc-field__error')
  #disabledByForm = false
  protected abstract readonly control: T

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

  get name() {
    return this.attr('name')
  }
  set name(name: string) {
    this.setAttribute('name', name)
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
  formDisabledCallback(disabled: boolean) {
    this.#disabledByForm = disabled
    this.refresh()
  }
  protected abstract build(caption: HTMLElement): Node[]
  protected abstract update(): void
  protected get active(): Control | null {
    if (!(this.control instanceof HTMLFieldSetElement)) return this.control
    return (
      this.control.querySelector<HTMLInputElement>('input:checked:enabled') ??
      this.control.querySelector<HTMLInputElement>('input:enabled')
    )
  }

  focus(options?: FocusOptions) {
    this.active?.focus(options)
  }

  protected get submission(): string | FormData | null {
    return this.active?.value ?? null
  }

  protected abstract get restoreState(): string

  protected syncForm() {
    const input = this.active
    const submitted = this.control.disabled ? null : this.submission
    this.#internals.setFormValue?.(submitted, this.restoreState)
    const message = this.attr('error')
    if (message) this.#internals.setValidity?.({ customError: true }, message, input ?? undefined)
    // Disabled and read-only controls may retain flags with an empty validation message.
    else if (input?.willValidate && !input.validity.valid)
      this.#internals.setValidity?.(input.validity, input.validationMessage, input)
    else if (this.required && submitted === null && !this.control.disabled)
      this.#internals.setValidity?.(
        { valueMissing: true },
        'Please select an option.',
        input ?? undefined,
      )
    else this.#internals.setValidity?.({})
  }

  protected render() {
    if (!this.#frame.parentNode) {
      // IDs only need to be unique within this shadow root.
      this.control.id = 'control'
      this.#hintBox.id = 'hint'
      this.#errorBox.id = 'error'
      this.#frame.append(...this.build(this.#caption), this.#hintBox, this.#errorBox)
      this.root.append(this.#frame)
    }
    const disabled = this.disabled || this.#disabledByForm
    this.control.disabled = disabled
    this.#frame.classList.toggle('kc-field--disabled', disabled)
    this.#caption.textContent = this.attr('label')
    if (this.required) {
      const mark = el('span', 'kc-field__required', ' *')
      mark.ariaHidden = 'true'
      this.#caption.append(mark)
    }
    // A polite message has its own error relation so the hint stays stable.
    const polite = this.attr('error-live') === 'polite'
    this.#errorBox.role = polite ? null : 'alert'
    this.#errorBox.ariaLive = polite ? 'polite' : null
    const ids = []
    for (const node of [this.#hintBox, this.#errorBox]) {
      const text = this.attr(node.id)
      if (node.textContent !== text) node.textContent = text
      // Keep the empty live region mounted so Firefox announces its first update.
      node.hidden = !text && !(polite && node === this.#errorBox)
      if (text && (node === this.#hintBox || !polite)) ids.push(node.id)
    }
    if (polite && this.#errorBox.textContent)
      this.control.setAttribute('aria-errormessage', 'error')
    else this.control.removeAttribute('aria-errormessage')
    if (ids.length) this.control.setAttribute('aria-describedby', ids.join(' '))
    else this.control.removeAttribute('aria-describedby')
    this.control.ariaInvalid = this.#errorBox.textContent ? 'true' : null
    if (!(this.control instanceof HTMLFieldSetElement)) {
      if ('required' in this.control) this.control.required = this.required
      this.control.name = this.name
    }
    this.update()
    this.syncForm()
  }
}

// Defer array spreads so a bundler can drop whole field classes during individual registration.
export abstract class Field<T extends Control | HTMLFieldSetElement> extends FieldFrame<T> {
  static get observedAttributes() {
    return [...FieldFrame.observedAttributes, 'value']
  }
  static get upgradeProperties() {
    return [...FieldFrame.upgradeProperties, 'value']
  }
  #editedValue?: string

  get value() {
    return this.#editedValue ?? this.attr('value')
  }
  set value(value: string) {
    this.#editedValue = String(value ?? '')
    this.refresh()
  }

  formResetCallback() {
    this.#editedValue = undefined
    this.refresh()
  }
  formStateRestoreCallback(state: string) {
    this.value = state
  }

  protected get restoreState() {
    return this.value
  }

  protected commit(value: string, previous = this.value) {
    // Multiline paste can deliver several input events with the same final value.
    if (previous === value) return
    this.#editedValue = value
    this.syncForm()
    this.emit('kc-change', value)
  }
}

export function label(caption: HTMLElement) {
  const label = el('label', 'kc-field__label', caption)
  label.htmlFor = 'control'
  return label
}

const attributes = [
  'placeholder',
  'readonly',
  'minlength',
  'maxlength',
  'autocomplete',
  'inputmode',
]
abstract class TextField<T extends HTMLInputElement | HTMLTextAreaElement> extends Field<T> {
  static get observedAttributes() {
    return [...Field.observedAttributes, ...attributes]
  }
  get value() {
    // Native inputs sanitize line breaks and trim email and URL values before submission.
    return this.isConnected ? this.control.value : super.value
  }
  set value(value: string) {
    super.value = value
  }
  protected build(caption: HTMLElement, container: HTMLElement = this.control) {
    this.control.addEventListener('input', () => this.commit(this.control.value, super.value))
    return [label(caption), container]
  }
  protected update() {
    for (const attr of attributes) {
      if (this.hasAttribute(attr)) this.control.setAttribute(attr, this.attr(attr))
      else this.control.removeAttribute(attr)
    }
    if (this.control.value !== super.value) this.control.value = super.value
  }
}

export class KcTextField extends TextField<HTMLInputElement> {
  static get observedAttributes() {
    return [...TextField.observedAttributes, 'type', 'icon', 'pattern']
  }
  protected readonly control = el('input', 'kc-control')
  readonly #box = el('div', 'kc-field__box', this.control)
  protected build(caption: HTMLElement) {
    return super.build(caption, this.#box)
  }
  protected update() {
    const requested = this.attr('type')
    const type = ['email', 'password', 'tel', 'url', 'search'].includes(requested)
      ? requested
      : 'text'
    if (this.control.type !== type) this.control.type = type
    if (this.hasAttribute('pattern')) this.control.pattern = this.attr('pattern')
    else this.control.removeAttribute('pattern')
    this.#box.querySelector('svg')?.remove()
    if (this.attr('icon')) {
      const leading = icon(this.attr('icon'), 18)
      leading.classList.add('kc-field__leading')
      this.#box.prepend(leading)
    }
    super.update()
  }
}

export class KcTextarea extends TextField<HTMLTextAreaElement> {
  static get observedAttributes() {
    return [...TextField.observedAttributes, 'rows']
  }
  protected readonly control = el('textarea', 'kc-control kc-control--area')
  protected update() {
    this.control.setAttribute('rows', this.attr('rows', '4'))
    super.update()
  }
}

export abstract class CheckField<
  T extends HTMLInputElement | HTMLButtonElement,
> extends Field<T> {
  static get observedAttributes() {
    return [...Field.observedAttributes, 'checked']
  }
  static get upgradeProperties() {
    return [...Field.upgradeProperties, 'checked']
  }
  #editedChecked?: boolean

  get checked() {
    return this.#editedChecked ?? this.hasAttribute('checked')
  }
  set checked(value: boolean) {
    this.#editedChecked = Boolean(value)
    this.refresh()
  }
  get value() {
    return this.attr('value', 'on')
  }
  set value(value: string) {
    this.setAttribute('value', value)
  }
  protected get submission() {
    return this.checked ? this.value : null
  }
  protected get restoreState() {
    return this.checked ? 'checked' : 'unchecked'
  }
  formResetCallback() {
    this.#editedChecked = undefined
    super.formResetCallback()
  }
  formStateRestoreCallback(state: string) {
    this.checked = state === 'checked'
  }
  protected commitChecked(checked: boolean) {
    this.checked = checked
    this.emit('kc-change', checked)
  }
}

export class KcCheckbox extends CheckField<HTMLInputElement> {
  protected readonly control = el('input')
  protected readonly kind: 'checkbox' | 'switch' = 'checkbox'
  protected build(caption: HTMLElement) {
    const title = label(caption)
    title.classList.add('kc-field__label--choice')
    title.prepend(choice(this.control, this.kind))
    this.control.addEventListener('change', () => this.commitChecked(this.control.checked))
    return [title]
  }
  protected update() {
    this.control.checked = this.checked
    this.control.value = this.value
  }
}

export class KcSwitch extends KcCheckbox {
  protected readonly kind = 'switch'
}

abstract class OptionField<T extends HTMLSelectElement | HTMLFieldSetElement> extends Field<T> {
  static get upgradeProperties() {
    return [...Field.upgradeProperties, 'options']
  }
  #choices: readonly KcOption[] = []
  get options() {
    return this.#choices
  }
  set options(options: readonly KcOption[]) {
    const refocus = this.root.activeElement instanceof HTMLInputElement
    this.#choices = Array.isArray(options) ? options : []
    this.updateOptions()
    this.refresh()
    if (refocus) this.focus()
  }
  get value() {
    const value = super.value
    return this.#choices.find((item) => item.value === value && !item.disabled)?.value ?? ''
  }
  set value(value: string) {
    super.value = value
  }
  protected abstract updateOptions(): void
}

export class KcSelect extends OptionField<HTMLSelectElement> {
  static get observedAttributes() {
    return [...Field.observedAttributes, 'placeholder']
  }
  protected readonly control = el('select', 'kc-control kc-control--select')
  readonly #empty = el('option')
  protected build(caption: HTMLElement) {
    this.control.prepend(this.#empty)
    this.control.addEventListener('change', () => {
      this.control.classList.toggle(
        'kc-control--empty',
        Boolean(this.attr('placeholder')) && !this.control.value,
      )
      this.commit(this.control.value)
    })
    const trailing = icon('chevron-down', 18)
    trailing.classList.add('kc-field__trailing')
    return [label(caption), el('div', 'kc-field__box', this.control, trailing)]
  }
  protected get submission() {
    return this.value || (this.#empty.disabled ? null : '')
  }
  protected updateOptions() {
    this.control.replaceChildren(
      this.#empty,
      ...this.options.map((item) => {
        const option = el('option', '', item.label)
        option.value = item.value
        option.disabled = Boolean(item.disabled)
        return option
      }),
    )
  }
  protected update() {
    const placeholder = this.attr('placeholder')
    this.#empty.value = ''
    this.#empty.textContent = placeholder
    this.#empty.disabled = this.required || !placeholder
    this.#empty.hidden = !placeholder
    this.control.value = this.value
    this.control.classList.toggle('kc-control--empty', Boolean(placeholder) && !this.value)
  }
}

export class KcRadioGroup extends OptionField<HTMLFieldSetElement> {
  protected readonly control = el('fieldset', 'kc-radio-group')
  readonly #legend = el('legend', 'kc-field__label')
  protected get submission() {
    return this.value || null
  }
  protected build(caption: HTMLElement) {
    this.#legend.append(caption)
    this.control.prepend(this.#legend)
    this.control.addEventListener('change', (event) => {
      if (event.target instanceof HTMLInputElement) this.commit(event.target.value)
    })
    return [this.control]
  }
  protected updateOptions() {
    this.control.replaceChildren(
      this.#legend,
      ...this.options.map((option) => {
        const input = el('input')
        input.value = option.value
        const item = el(
          'label',
          'kc-field__label kc-field__label--choice',
          choice(input, 'radio'),
          option.label,
        )
        item.classList.toggle('kc-field--disabled', Boolean(option.disabled))
        return item
      }),
    )
  }
  protected update() {
    const value = this.value
    this.control.querySelectorAll('input').forEach((input, index) => {
      input.name = this.name || 'kc-radio'
      input.required = this.required
      input.disabled = this.control.disabled || Boolean(this.options[index].disabled)
      input.checked = input.value === value
    })
  }
}

abstract class BoundedField extends Field<HTMLInputElement> {
  static get observedAttributes() {
    return [...Field.observedAttributes, 'min', 'max', 'readonly']
  }
  static get upgradeProperties() {
    return [...Field.upgradeProperties, 'min', 'max', 'readOnly']
  }
  protected readonly control = el('input', 'kc-control')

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
  get readOnly() {
    return this.hasAttribute('readonly')
  }
  set readOnly(value: boolean) {
    this.toggleAttribute('readonly', value)
  }

  get value() {
    return this.control.value
  }
  set value(value: string) {
    this.control.value = value ?? ''
    super.value = this.control.value
  }

  formResetCallback() {
    // A partial date or a lone minus sign can be invalid even with value === ''.
    this.control.value = this.attr('value')
    super.formResetCallback()
  }

  protected build(caption: HTMLElement): Node[] {
    const change = () => {
      const value = this.control.value
      // A partial edit can change badInput without changing the exposed value.
      if (value === super.value) this.syncForm()
      else {
        super.value = value
        this.emit('kc-change', value)
      }
    }
    this.control.addEventListener('input', change)
    this.control.addEventListener('change', change)
    return [label(caption), this.control]
  }

  protected update() {
    this.control.min = this.min
    this.control.max = this.max
    this.control.readOnly = this.readOnly
    if (this.control.value !== super.value) this.control.value = super.value
  }
}

abstract class PickerField extends BoundedField {
  protected abstract readonly picker: Picker

  formResetCallback() {
    this.picker.close()
    super.formResetCallback()
  }

  protected build(caption: HTMLElement) {
    const [title] = super.build(caption)
    return [title, this.picker.box]
  }
  protected update() {
    super.update()
    this.picker.update(this.attr('label'))
  }
  disconnectedCallback() {
    this.picker.close()
  }
}

export class KcDatePicker extends PickerField {
  static get observedAttributes() {
    return [...PickerField.observedAttributes, ...calendarLabels()]
  }
  protected readonly picker = new Picker(this, this.control, 'date', calendar)
}

export class KcTimePicker extends PickerField {
  static get observedAttributes() {
    return [
      ...PickerField.observedAttributes,
      'minute-step',
      ...pickerLabels,
      'choose-time-label',
      'hour-label',
      'minute-label',
      'increase-label',
      'decrease-label',
      'set-time-label',
    ]
  }
  static get upgradeProperties() {
    return [...PickerField.upgradeProperties, 'minuteStep']
  }
  protected readonly picker = new Picker(this, this.control, 'time', clock)
  get minuteStep() {
    const step = Number(this.attr('minute-step'))
    return Number.isInteger(step) && step > 0 && step <= 60 ? step : 1
  }
  set minuteStep(value: number) {
    this.setAttribute('minute-step', String(value))
  }
  protected update() {
    this.control.step = String(this.minuteStep * 60)
    super.update()
  }
}

/** Let the native number input handle decimals, range limits and keyboard stepping. */
export class KcNumberField extends BoundedField {
  static get observedAttributes() {
    return [
      ...BoundedField.observedAttributes,
      'step',
      'placeholder',
      'increment-label',
      'decrement-label',
    ]
  }
  static get upgradeProperties() {
    return [...BoundedField.upgradeProperties, 'step']
  }
  readonly #less = el('button', 'kc-number__step', icon('minus'))
  readonly #more = el('button', 'kc-number__step', icon('plus'))

  constructor() {
    super()
    this.control.type = 'number'
  }

  get step() {
    return this.attr('step')
  }
  set step(value: string) {
    this.setAttribute('step', value)
  }

  protected build(caption: HTMLElement) {
    const [title] = super.build(caption)
    for (const button of [this.#less, this.#more]) {
      button.type = 'button'
      button.onclick = () => {
        const previous = this.value
        if (button === this.#more) this.control.stepUp()
        else this.control.stepDown()
        if (this.value !== previous) this.commit(this.value, previous)
      }
    }
    return [title, el('div', 'kc-number', this.#less, this.control, this.#more)]
  }

  protected update() {
    // Without a min the value attribute sets the native step base.
    if (this.control.defaultValue !== this.attr('value'))
      this.control.defaultValue = this.attr('value')
    this.control.step = this.step
    this.control.placeholder = this.attr('placeholder')
    super.update()
    this.#less.setAttribute(
      'aria-label',
      this.attr('decrement-label') || 'Decrease ' + this.attr('label'),
    )
    this.#more.setAttribute(
      'aria-label',
      this.attr('increment-label') || 'Increase ' + this.attr('label'),
    )
    this.#less.disabled = this.#more.disabled =
      this.control.disabled || this.readOnly || this.step.toLowerCase() === 'any'
  }
}

export class KcFileUpload extends Field<HTMLInputElement> {
  static get observedAttributes() {
    return [...Field.observedAttributes, 'accept', 'multiple']
  }
  static get upgradeProperties() {
    return [...Field.upgradeProperties, 'accept', 'multiple', 'files']
  }
  protected readonly control = el('input', 'kc-control kc-control--file')

  constructor() {
    super()
    this.control.type = 'file'
  }

  get accept() {
    return this.attr('accept')
  }
  set accept(value: string) {
    this.setAttribute('accept', value)
  }
  get multiple() {
    return this.hasAttribute('multiple')
  }
  set multiple(value: boolean) {
    this.toggleAttribute('multiple', value)
  }
  get files(): readonly File[] {
    return Object.freeze(Array.from(this.control.files ?? []))
  }
  get value() {
    return this.control.value
  }
  set value(value: string) {
    if (value != null && value !== '')
      throw new DOMException('Only the user can select files.', 'InvalidStateError')
    this.clear()
  }

  clear() {
    this.control.value = ''
    this.refresh()
  }
  formResetCallback() {
    this.clear()
  }
  formStateRestoreCallback() {
    this.clear()
  }
  protected get restoreState() {
    return ''
  }
  protected get submission() {
    const files = this.files
    if (!files.length) return null
    // FormData entries retain the original File objects and support repeated names.
    const data = new FormData()
    if (this.name) for (const file of files) data.append(this.name, file)
    return data
  }

  protected build(caption: HTMLElement) {
    this.control.addEventListener('change', () => {
      this.syncForm()
      this.emit('kc-change', this.files)
    })
    return [label(caption), this.control]
  }
  protected update() {
    this.control.accept = this.accept
    if (!this.multiple && this.files.length > 1) this.control.value = ''
    this.control.multiple = this.multiple
  }
}

/** Editable combobox. A suggestion displays its label and submits its value. */
export class KcAutocomplete extends Field<HTMLInputElement> {
  static get observedAttributes() {
    return [...Field.observedAttributes, 'placeholder']
  }
  static get upgradeProperties() {
    return [...Field.upgradeProperties, 'options']
  }
  protected readonly control = el('input', 'kc-control')
  #query?: string
  readonly #suggestions: Suggestions

  constructor() {
    super()
    this.control.addEventListener('input', () => {
      this.#query = this.control.value
      this.commit(this.#query)
    })
    this.#suggestions = new Suggestions(
      this.control,
      () => this.#query ?? '',
      (item) => {
        if (this.control.disabled) return
        this.#suggestions.close()
        this.#query = undefined
        this.control.value = item.label
        this.commit(item.value)
      },
    )
  }

  get options() {
    return this.#suggestions.options
  }
  set options(options: readonly KcOption[]) {
    this.#suggestions.options = Array.isArray(options) ? options : []
    this.refresh()
  }
  protected get submission() {
    return this.value
  }

  formResetCallback() {
    this.#query = undefined
    this.#suggestions.close()
    super.formResetCallback()
  }
  disconnectedCallback() {
    this.#suggestions.close()
  }
  protected build(caption: HTMLElement) {
    return [label(caption), el('div', 'kc-field__box', this.control, this.#suggestions.list)]
  }
  protected update() {
    if (this.#query !== this.value) this.#query = undefined
    const selected = this.value && this.options.find((item) => item.value === this.value)
    const display = this.#query ?? (selected ? selected.label : this.value)
    if (this.control.value !== display) this.control.value = display
    this.control.placeholder = this.attr('placeholder')
    this.#suggestions.update(this.attr('label'))
  }
}

function uniqueValues(values: readonly string[]) {
  return Object.freeze(Array.isArray(values) ? [...new Set<string>(values)] : [])
}

/** Both multiple choice fields submit one entry per enabled ID in selection order. */
export abstract class MultiField<
  T extends HTMLInputElement | HTMLFieldSetElement,
> extends FieldFrame<T> {
  static get upgradeProperties() {
    return [...FieldFrame.upgradeProperties, 'options', 'defaultValue', 'value']
  }
  protected readonly enabled = new Map<string, KcOption>()
  #items: readonly KcOption[] = []
  #defaults: readonly string[] = Object.freeze([])
  #edited?: readonly string[]
  #selection = this.#defaults

  get options() {
    return this.#items
  }
  set options(options: readonly KcOption[]) {
    this.enabled.clear()
    const seen = new Set<string>()
    this.#items = (Array.isArray(options) ? options : []).filter((item: KcOption) => {
      if (!item.value || seen.has(item.value)) return false
      seen.add(item.value)
      if (!item.disabled) this.enabled.set(item.value, item)
      return true
    })
    // A removed or newly disabled default should only return on an explicit reset.
    if (this.#selection.some((id) => !this.enabled.has(id)))
      this.#edited = this.#selection.filter((id) => this.enabled.has(id))
    this.#resolve()
  }
  get defaultValue() {
    return this.#defaults
  }
  set defaultValue(values: readonly string[]) {
    this.#defaults = uniqueValues(values)
    this.#resolve()
  }
  get value() {
    return this.#selection
  }
  set value(values: readonly string[]) {
    this.#edited = uniqueValues(values)
    this.#resolve()
  }

  #resolve() {
    const requested = this.#edited ?? this.#defaults
    this.#selection = Object.freeze(requested.filter((id) => this.enabled.has(id)))
    // Properties may be assigned before the first batch of options arrives.
    if (this.#edited && this.options.length) this.#edited = this.#selection
    this.refresh()
  }

  protected get submission() {
    if (!this.#selection.length) return null
    const data = new FormData()
    if (this.name) for (const id of this.#selection) data.append(this.name, id)
    return data
  }
  protected get restoreState() {
    return JSON.stringify(this.#selection)
  }
  formResetCallback() {
    this.#edited = undefined
    this.#resolve()
  }
  formStateRestoreCallback(state: string) {
    this.formResetCallback()
    try {
      this.value = JSON.parse(state)
    } catch {
      // Ignore browser autofill text. Free text is never a selection.
    }
  }
}

export class KcMultiSelect extends MultiField<HTMLInputElement> {
  static get observedAttributes() {
    return [...MultiField.observedAttributes, 'placeholder', 'remove-label', 'empty-text']
  }
  protected readonly control = el('input', 'kc-control kc-control--multi')
  readonly #chips = el('div', 'kc-multi__chips')
  readonly #suggestions = new Suggestions(
    this.control,
    () => this.control.value,
    (item) => this.#toggle(item.value),
    (id) => this.value.includes(id),
  )

  formResetCallback() {
    this.control.value = ''
    this.#suggestions.close()
    super.formResetCallback()
  }
  disconnectedCallback() {
    this.#suggestions.close()
  }

  #toggle(id: string) {
    if (this.control.disabled || !this.enabled.has(id)) return
    this.control.value = ''
    this.value = this.value.includes(id)
      ? this.value.filter((value) => value !== id)
      : [...this.value, id]
    this.emit('kc-change', this.value)
  }

  protected build(caption: HTMLElement) {
    const input = this.control
    input.addEventListener('keydown', (event) => {
      if (event.isComposing) return
      if (event.key === 'Escape') input.value = ''
      if (event.key === 'Backspace' && !input.value && this.value.length && !event.repeat) {
        event.preventDefault()
        this.#toggle(this.value[this.value.length - 1])
      }
    })
    input.addEventListener('blur', () => {
      input.value = ''
    })
    const arrow = icon('chevron-down', 18)
    arrow.classList.add('kc-field__trailing')
    return [
      label(caption),
      el('div', 'kc-field__box', input, arrow, this.#suggestions.list),
      this.#chips,
    ]
  }

  protected update() {
    // The search box can be empty when the required field has a value.
    this.control.required = false
    this.control.setAttribute('aria-required', String(this.required))
    this.control.placeholder = this.attr('placeholder')
    this.#suggestions.options = this.options
    this.#suggestions.emptyText = this.attr('empty-text', 'No matches')
    this.#chips.hidden = !this.value.length
    const focused = this.root.activeElement
    const previous = focused instanceof HTMLButtonElement ? focused.value : undefined
    const buttons = this.value.map((id) => {
      const item = this.enabled.get(id)!
      const chip = el('button', 'kc-multi__chip', el('span', '', item.label), icon('close', 14))
      chip.type = 'button'
      chip.value = id
      chip.disabled = this.control.disabled
      chip.ariaLabel = this.attr('remove-label', 'Remove') + ' ' + item.label
      chip.onclick = () => {
        this.focus()
        this.#toggle(id)
      }
      return chip
    })
    this.#chips.replaceChildren(...buttons)
    if (previous) (buttons.find((button) => button.value === previous) ?? this.control).focus()
    this.#suggestions.update(this.attr('label'))
  }
}
