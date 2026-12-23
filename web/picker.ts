import { iconButton } from './actions.js'
import { el } from './base.js'
import { nameButton, wording } from './labels.js'

const small = 'kc-button kc-button--ghost kc-button--sm'
export const arrow = small + ' kc-icon-button'
export const pickerLabels = ['trigger-label', 'clear-label', 'cancel-label']

export function action(label: string, run: () => void) {
  const button = el('button', small, label)
  button.type = 'button'
  button.onclick = run
  return button
}

export type Choose = (time?: number) => void

// Parse the bounds with the same rules as the editable date or time input.
export function bounds(input: HTMLInputElement, first: string, last: string) {
  const probe = el('input')
  probe.type = input.type
  const parse = (value: string, fallback: string) => {
    probe.value = value
    if (!probe.value) probe.value = fallback
    return probe.valueAsNumber
  }
  return [parse(input.min, first), parse(input.max, last)]
}

type Panel = (
  host: HTMLElement,
  input: HTMLInputElement,
  choose: Choose,
  clear: HTMLButtonElement,
  cancel: HTMLButtonElement,
) => { content: Node[]; relabel: () => void } | undefined

/** Keep typing and dialog selections on the same native validation and form path. */
export class Picker {
  readonly #trigger: HTMLButtonElement
  readonly #dialog = el('dialog', 'kc-dialog kc-calendar')
  #relabel?: () => void
  readonly box: HTMLElement

  readonly #host: HTMLElement
  readonly #input: HTMLInputElement
  constructor(host: HTMLElement, input: HTMLInputElement, type: 'date' | 'time', panel: Panel) {
    this.#host = host
    this.#input = input
    input.type = type
    input.className = 'kc-control kc-control--date'
    const dialog = this.#dialog
    const trigger = (this.#trigger = iconButton(
      type === 'date' ? 'calendar' : 'clock',
      '',
      arrow,
    ))
    this.box = el('div', 'kc-field__box', input, trigger, dialog)
    trigger.setAttribute('aria-haspopup', 'dialog')

    const open = (opener: HTMLElement) => {
      if (trigger.disabled || dialog.open) return
      const dismiss = () => {
        this.close()
        opener.focus()
      }
      const choose: Choose = (time) => {
        dismiss()
        // WebKit rejects NaN on date inputs. Clear through the string setter.
        if (time === undefined) input.value = ''
        else input.valueAsNumber = time
        input.dispatchEvent(new Event('input', { bubbles: true, composed: true }))
      }
      const clear = action('', () => choose())
      const cancel = action('', dismiss)
      clear.disabled = !input.value && !input.validity.badInput
      const view = panel(host, input, choose, clear, cancel)
      if (!view) return
      // Label changes keep the focused control and any uncommitted choice.
      const state = () => [input.value, input.min, input.max, input.step].join()
      const initial = state()
      this.#relabel = () => {
        if (trigger.disabled || initial !== state()) return this.close()
        dialog.ariaLabel = trigger.title
        clear.textContent = wording(host, 'clear', 'Clear')
        cancel.textContent = wording(host, 'cancel', 'Cancel')
        view.relabel()
      }
      this.#relabel()
      dialog.replaceChildren(...view.content)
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
      dialog.showModal()
    }

    trigger.onclick = () => open(trigger)
    input.onclick = (event) => {
      event.preventDefault()
      open(input)
    }
    input.onkeydown = (event) => {
      if (
        event.key === ' ' ||
        event.key === 'F4' ||
        (event.altKey && event.key === 'ArrowDown')
      ) {
        event.preventDefault()
        open(input)
      }
    }
  }

  update(label: string) {
    const fallback = 'Choose ' + this.#input.type + (label ? ' for {label}' : '')
    nameButton(this.#trigger, wording(this.#host, 'trigger', fallback, { label }))
    this.#trigger.disabled = this.#input.disabled || this.#input.readOnly
    if (this.#dialog.open) this.#relabel?.()
    else this.close()
  }

  close() {
    this.#relabel = undefined
    if (this.#dialog.open) this.#dialog.close()
    this.#trigger.setAttribute('aria-expanded', 'false')
  }
}
