import type { KcOption } from '../types/forms.js'
import { KcElement, el, icon } from './base.js'

type Control = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

function choice(input: HTMLInputElement, kind: 'checkbox' | 'switch' | 'radio') {
  input.type = kind === 'radio' ? 'radio' : 'checkbox'
  input.className = 'kc-choice__input'
  if (kind === 'switch') input.setAttribute('role', 'switch')
  const face = el('span', 'kc-choice__face')
  face.setAttribute('aria-hidden', 'true')
  if (kind === 'checkbox') face.append(icon('check', 16))
  return el('span', 'kc-choice kc-choice--' + kind, input, face)
}

/** Keep the actual control mounted while the user types or a framework updates a label. */
abstract class Field<T extends Control | HTMLFieldSetElement> extends KcElement {
  static formAssociated = true
  static observedAttributes = [
    'name',
    'label',
    'hint',
    'error',
    'required',
    'disabled',
    'value',
    'error-live',
  ]
  static upgradeProperties = ['name', 'disabled', 'required', 'value']
  private readonly internals = this.attachInternals()
  private readonly frame = el('div', 'kc-field')
  private readonly caption = el('span')
  private readonly hintBox = el('div', 'kc-field__hint')
  private readonly errorBox = el('div', 'kc-field__error')
  private disabledByForm = false
  private editedValue?: string
  protected abstract readonly control: T

  get form() {
    return this.internals.form
  }
  get validity() {
    return this.internals.validity
  }
  get validationMessage() {
    return this.internals.validationMessage
  }
  checkValidity() {
    return this.internals.checkValidity()
  }
  reportValidity() {
    return this.internals.reportValidity()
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
  get value() {
    return this.editedValue ?? this.attr('value')
  }
  set value(value: string) {
    this.editedValue = String(value ?? '')
    this.refresh()
  }

  formDisabledCallback(disabled: boolean) {
    this.disabledByForm = disabled
    this.refresh()
  }
  formResetCallback() {
    this.editedValue = undefined
    this.refresh()
  }
  formStateRestoreCallback(state: string) {
    this.value = state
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

  protected get submission(): string | null {
    return this.active?.value ?? null
  }

  protected get restoreState() {
    return this.value
  }

  protected commit(value: string) {
    // Multiline paste can deliver several input events with the same final value.
    if (this.value === value) return
    this.editedValue = value
    this.syncForm()
    this.emit('kc-change', value)
  }

  protected syncForm() {
    const input = this.active
    const submitted = this.control.disabled ? null : this.submission
    this.internals.setFormValue?.(submitted, this.restoreState)
    const message = this.attr('error')
    if (message) this.internals.setValidity?.({ customError: true }, message, input ?? undefined)
    else if (input && !input.validity.valid)
      this.internals.setValidity?.(input.validity, input.validationMessage, input)
    else if (this.required && submitted === null && !this.control.disabled)
      this.internals.setValidity?.(
        { valueMissing: true },
        'Please select an option.',
        input ?? undefined,
      )
    else this.internals.setValidity?.({})
  }

  protected render() {
    if (!this.frame.parentNode) {
      // IDs only need to be unique within this shadow root.
      this.control.id = 'control'
      this.hintBox.id = 'hint'
      this.errorBox.id = 'error'
      this.frame.append(...this.build(this.caption), this.hintBox, this.errorBox)
      this.root.append(this.frame)
    }
    const disabled = this.disabled || this.disabledByForm
    this.control.disabled = disabled
    this.frame.classList.toggle('kc-field--disabled', disabled)
    this.caption.textContent = this.attr('label')
    if (this.required) {
      const mark = el('span', 'kc-field__required', ' *')
      mark.setAttribute('aria-hidden', 'true')
      this.caption.append(mark)
    }
    // Focus-driven validation needs one error relation, without an additional live alert
    // or an accessible-description change during the same focus announcement.
    const polite = this.attr('error-live') === 'polite'
    if (polite) {
      this.errorBox.removeAttribute('role')
      this.errorBox.setAttribute('aria-live', 'polite')
    } else {
      this.errorBox.removeAttribute('aria-live')
      this.errorBox.setAttribute('role', 'alert')
    }
    const ids = []
    for (const node of [this.hintBox, this.errorBox]) {
      const text = this.attr(node.id)
      if (node.textContent !== text) node.textContent = text
      node.hidden = !text
      if (text && (node === this.hintBox || !polite)) ids.push(node.id)
    }
    if (polite && !this.errorBox.hidden) this.control.setAttribute('aria-errormessage', 'error')
    else this.control.removeAttribute('aria-errormessage')
    if (ids.length) this.control.setAttribute('aria-describedby', ids.join(' '))
    else this.control.removeAttribute('aria-describedby')
    if (this.errorBox.hidden) this.control.removeAttribute('aria-invalid')
    else this.control.setAttribute('aria-invalid', 'true')
    if (!(this.control instanceof HTMLFieldSetElement)) {
      this.control.required = this.required
      this.control.name = this.name
    }
    this.update()
    this.syncForm()
  }
}

function label(caption: HTMLElement) {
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
  static observedAttributes = [...Field.observedAttributes, ...attributes]
  protected build(caption: HTMLElement, container: HTMLElement = this.control) {
    this.control.addEventListener('input', () => this.commit(this.control.value))
    return [label(caption), container]
  }
  protected update() {
    for (const attr of attributes) {
      if (this.hasAttribute(attr)) this.control.setAttribute(attr, this.attr(attr))
      else this.control.removeAttribute(attr)
    }
    if (this.control.value !== this.value) this.control.value = this.value
  }
}

export class KcTextField extends TextField<HTMLInputElement> {
  static observedAttributes = [...TextField.observedAttributes, 'type', 'icon', 'pattern']
  protected readonly control = el('input', 'kc-control')
  private readonly box = el('div', 'kc-field__box', this.control)
  protected build(caption: HTMLElement) {
    return super.build(caption, this.box)
  }
  protected update() {
    const requested = this.attr('type')
    const type = ['email', 'password', 'tel', 'url', 'search'].includes(requested)
      ? requested
      : 'text'
    if (this.control.type !== type) this.control.type = type
    if (this.hasAttribute('pattern')) this.control.pattern = this.attr('pattern')
    else this.control.removeAttribute('pattern')
    this.box.querySelector('svg')?.remove()
    if (this.attr('icon')) {
      const leading = icon(this.attr('icon'), 18)
      leading.classList.add('kc-field__leading')
      this.box.prepend(leading)
    }
    super.update()
  }
}

export class KcTextarea extends TextField<HTMLTextAreaElement> {
  static observedAttributes = [...TextField.observedAttributes, 'rows']
  protected readonly control = el('textarea', 'kc-control kc-control--area')
  protected update() {
    this.control.setAttribute('rows', this.attr('rows', '4'))
    super.update()
  }
}

export class KcCheckbox extends Field<HTMLInputElement> {
  static observedAttributes = [...Field.observedAttributes, 'checked']
  static upgradeProperties = [...Field.upgradeProperties, 'checked']
  protected readonly control = el('input')
  protected readonly kind: 'checkbox' | 'switch' = 'checkbox'
  private editedChecked?: boolean

  get checked() {
    return this.editedChecked ?? this.hasAttribute('checked')
  }
  set checked(value: boolean) {
    this.editedChecked = Boolean(value)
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
    this.editedChecked = undefined
    super.formResetCallback()
  }
  formStateRestoreCallback(state: string) {
    this.checked = state === 'checked'
  }
  protected build(caption: HTMLElement) {
    const title = label(caption)
    title.classList.add('kc-field__label--choice')
    title.prepend(choice(this.control, this.kind))
    this.control.addEventListener('change', () => {
      this.editedChecked = this.control.checked
      this.syncForm()
      this.emit('kc-change', this.checked)
    })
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
  static upgradeProperties = [...Field.upgradeProperties, 'options']
  private choices: readonly KcOption[] = []
  get options() {
    return this.choices
  }
  set options(options: readonly KcOption[]) {
    const refocus = this.root.activeElement instanceof HTMLInputElement
    this.choices = Array.isArray(options) ? options : []
    this.updateOptions()
    this.refresh()
    if (refocus) this.focus()
  }
  get value() {
    const value = super.value
    return this.choices.find((item) => item.value === value && !item.disabled)?.value ?? ''
  }
  set value(value: string) {
    super.value = value
  }
  protected abstract updateOptions(): void
}

export class KcSelect extends OptionField<HTMLSelectElement> {
  static observedAttributes = [...Field.observedAttributes, 'placeholder']
  protected readonly control = el('select', 'kc-control kc-control--select')
  private readonly empty = el('option')
  protected build(caption: HTMLElement) {
    this.control.prepend(this.empty)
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
    return this.value || (this.empty.disabled ? null : '')
  }
  protected updateOptions() {
    this.control.replaceChildren(
      this.empty,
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
    this.empty.value = ''
    this.empty.textContent = placeholder
    this.empty.disabled = this.required || !placeholder
    this.empty.hidden = !placeholder
    this.control.value = this.value
    this.control.classList.toggle('kc-control--empty', Boolean(placeholder) && !this.value)
  }
}

export class KcRadioGroup extends OptionField<HTMLFieldSetElement> {
  protected readonly control = el('fieldset', 'kc-radio-group')
  private readonly legend = el('legend', 'kc-field__label')
  protected get submission() {
    return this.value || null
  }
  protected build(caption: HTMLElement) {
    this.legend.append(caption)
    this.control.prepend(this.legend)
    this.control.addEventListener('change', (event) => {
      if (event.target instanceof HTMLInputElement) this.commit(event.target.value)
    })
    return [this.control]
  }
  protected updateOptions() {
    this.control.replaceChildren(
      this.legend,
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
