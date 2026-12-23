import type { KcOption } from '../types/forms.js'
import { el, icon } from './base.js'

/** Both comboboxes keep focus on the input. In a multi-select the active
 * descendant moves independently of the options that are checked. */
export class Suggestions {
  readonly list = el('ul', 'kc-autocomplete__list')
  options: readonly KcOption[] = []
  emptyText = ''
  #filtered: readonly KcOption[] = []
  #current = -1
  #suggesting = false

  readonly #input: HTMLInputElement
  readonly #query: () => string
  readonly #choose: (option: KcOption) => void
  readonly #selected?: (value: string) => boolean
  constructor(
    input: HTMLInputElement,
    query: () => string,
    choose: (option: KcOption) => void,
    selected?: (value: string) => boolean,
  ) {
    this.#input = input
    this.#query = query
    this.#choose = choose
    this.#selected = selected
    this.list.id = 'suggestions'
    this.list.hidden = true
    this.list.role = 'listbox'
    if (selected) this.list.setAttribute('aria-multiselectable', 'true')
    input.autocomplete = 'off'
    input.role = 'combobox'
    input.setAttribute('aria-autocomplete', 'list')
    input.setAttribute('aria-controls', this.list.id)
    input.setAttribute('aria-expanded', 'false')
    // A change handler can move focus or disconnect the field before composition ends.
    const suggestWhileFocused = () => {
      if ((input.getRootNode() as ShadowRoot).activeElement === input) this.#suggest()
    }
    input.addEventListener('input', (event) => {
      if (!(event instanceof InputEvent && event.isComposing)) suggestWhileFocused()
    })
    input.addEventListener('compositionstart', () => this.close())
    input.addEventListener('compositionend', suggestWhileFocused)
    input.addEventListener('click', () => this.#suggest())
    input.addEventListener('blur', () => this.close())
    input.addEventListener('keydown', (event) => this.#keydown(event))
    this.list.addEventListener('pointerdown', (event) => event.preventDefault())
  }

  readonly #reposition = () => {
    const rect = this.#input.getBoundingClientRect()
    const viewport = window.visualViewport
    const top = viewport?.offsetTop ?? 0
    const above = rect.top - top
    const below = top + (viewport?.height ?? innerHeight) - rect.bottom
    const up = below < this.list.scrollHeight + 8 && above > below
    this.list.toggleAttribute('data-above', up)
    this.list.style.setProperty(
      '--kc-autocomplete-space',
      Math.max(0, (up ? above : below) - 8) + 'px',
    )
  }

  update(label: string) {
    this.list.ariaLabel = label
    if (this.#input.disabled) this.close()
    else if (this.#suggesting) this.#suggest(this.#filtered[this.#current]?.value)
  }

  close() {
    this.#suggesting = false
    window.removeEventListener('scroll', this.#reposition, true)
    window.removeEventListener('resize', this.#reposition)
    window.visualViewport?.removeEventListener('resize', this.#reposition)
    window.visualViewport?.removeEventListener('scroll', this.#reposition)
    this.#current = -1
    this.list.hidden = true
    this.#input.setAttribute('aria-expanded', 'false')
    this.#input.removeAttribute('aria-activedescendant')
  }

  #suggest(active?: string) {
    this.close()
    if (this.#input.disabled) return
    // Keep watching for asynchronous results even when there are no matches yet.
    this.#suggesting = true
    const query = this.#query().trim().toLowerCase()
    this.#filtered = this.options.filter(
      (item) =>
        item.value &&
        (item.label.toLowerCase().includes(query) || item.value.toLowerCase().includes(query)),
    )
    this.list.replaceChildren(
      ...this.#filtered.map((item, index) => {
        const row = el('li', 'kc-autocomplete__option', item.label)
        row.id = 'suggestion-' + index
        row.role = 'option'
        const checked = this.#selected?.(item.value) ?? false
        row.setAttribute('aria-selected', String(checked))
        if (checked) row.append(icon('check', 16))
        if (item.disabled) row.setAttribute('aria-disabled', 'true')
        else row.addEventListener('click', () => this.#choose(item))
        return row
      }),
    )
    if (!this.#filtered.length) {
      if (!this.emptyText) return
      const message = el('li', 'kc-autocomplete__option', this.emptyText)
      message.role = 'option'
      message.setAttribute('aria-disabled', 'true')
      this.list.append(message)
    }
    this.list.hidden = false
    this.#input.setAttribute('aria-expanded', 'true')
    this.#reposition()
    window.addEventListener('scroll', this.#reposition, true)
    window.addEventListener('resize', this.#reposition)
    window.visualViewport?.addEventListener('resize', this.#reposition)
    window.visualViewport?.addEventListener('scroll', this.#reposition)
    if (active) {
      const index = this.#filtered.findIndex((item) => item.value === active && !item.disabled)
      if (index !== -1) this.#highlight(index)
    }
  }

  #highlight(index: number) {
    const previous = this.list.children[this.#current]
    previous?.removeAttribute('data-active')
    if (!this.#selected) previous?.setAttribute('aria-selected', 'false')
    this.#current = index
    const row = this.list.children[index]
    if (!this.#selected) row.setAttribute('aria-selected', 'true')
    else row.setAttribute('data-active', '')
    this.#input.setAttribute('aria-activedescendant', row.id)
    row.scrollIntoView?.({ block: 'nearest' })
  }

  #keydown(event: KeyboardEvent) {
    if (event.isComposing || this.#input.disabled) return
    if (event.key === 'Escape' && this.#suggesting) {
      if (!this.list.hidden) {
        event.preventDefault()
        // Close this popup before an enclosing dialog.
        event.stopPropagation()
      }
      this.close()
    } else if (event.key === 'Enter' && this.#current !== -1) {
      event.preventDefault()
      this.#choose(this.#filtered[this.#current])
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      if (this.list.hidden) this.#suggest()
      const count = this.#filtered.length
      if (!count || this.list.hidden) return
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      let next = this.#current < 0 && step < 0 ? 0 : this.#current
      for (let i = 0; i < count; i++) {
        next = (next + step + count) % count
        if (this.#filtered[next].disabled) continue
        this.#highlight(next)
        return
      }
    }
  }
}
