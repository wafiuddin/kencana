import type { NavigationItem } from '../types/navigation.js'
import { pagination } from '../utils/pagination.js'
import { KcElement, el, icon } from './base.js'
import { LabelledElement, wording } from './labels.js'

abstract class Panels extends KcElement {
  static upgradeProperties = ['items', 'value']
  #entries: readonly NavigationItem[] = []

  get items() {
    return this.#entries
  }
  set items(items: readonly NavigationItem[]) {
    this.#entries = items ?? []
    this.refresh()
  }
  get value() {
    return this.selection(this.attr('value'))
  }
  set value(value: string) {
    this.setAttribute('value', value)
  }

  protected selection(value: string) {
    return value
  }

  protected choose(value: string) {
    if (value === this.value) return
    this.value = value
    this.emit('kc-change', value)
  }

  // Keep the focused button and the slotted content mounted during selection changes.
  attributeChangedCallback(name: string, before: string | null, after: string | null) {
    if (name === 'value') this.updateSelection()
    else super.attributeChangedCallback(name, before, after)
  }

  protected abstract updateSelection(): void

  protected pair(item: NavigationItem, index: number) {
    const button = el('button', '', item.label)
    button.type = 'button'
    button.value = item.value
    button.disabled = !!item.disabled
    button.id = 'trigger-' + index
    const slot = el('slot')
    slot.name = item.value
    const panel = el('div', '', slot)
    panel.id = 'panel-' + index
    button.setAttribute('aria-controls', panel.id)
    panel.setAttribute('aria-labelledby', button.id)
    return { button, panel }
  }

  protected mountPanels(wrapper: HTMLElement) {
    const focused = this.root.activeElement
    this.root.replaceChildren(wrapper)
    this.updateSelection()
    if (focused instanceof HTMLButtonElement) {
      const buttons = Array.from(wrapper.querySelectorAll<HTMLButtonElement>('button:enabled'))
      const target =
        buttons.find((button) => button.value === focused.value) ??
        buttons.find((button) => button.value === this.value) ??
        buttons[0]
      target?.focus()
    }
  }
}

abstract class SinglePanel extends Panels {
  protected selection(value: string) {
    const enabled = this.items.filter((item) => !item.disabled)
    return enabled.find((item) => item.value === value)?.value ?? enabled[0]?.value ?? ''
  }

  protected navigate(event: KeyboardEvent, button: HTMLButtonElement) {
    if (event.altKey || event.ctrlKey || event.metaKey || button.disabled) return
    const choices = Array.from(this.root.querySelectorAll<HTMLButtonElement>('button:enabled'))
    let index = choices.indexOf(button)
    switch (event.key) {
      case 'Home':
        index = 0
        break
      case 'End':
        index = choices.length - 1
        break
      case 'ArrowLeft':
      case 'ArrowRight': {
        const rtl = getComputedStyle(button).direction === 'rtl'
        const step = (event.key === 'ArrowRight') !== rtl ? 1 : -1
        index = (index + step + choices.length) % choices.length
        break
      }
      default:
        return
    }
    event.preventDefault()
    choices[index].focus()
    this.choose(choices[index].value)
  }
}

export class KcTabs extends SinglePanel {
  static observedAttributes = ['label', 'value']

  protected render() {
    const list = el('div', 'kc-tabs__list')
    list.role = 'tablist'
    list.ariaLabel = this.attr('label')
    const wrapper = el('div', 'kc-tabs', list)
    this.items.forEach((item, index) => {
      const { button, panel } = this.pair(item, index)
      button.className = 'kc-tabs__tab'
      button.role = 'tab'
      button.onclick = () => this.choose(item.value)
      button.onkeydown = (event) => this.navigate(event, button)
      panel.className = 'kc-tabs__panel'
      panel.role = 'tabpanel'
      panel.tabIndex = 0
      list.append(button)
      wrapper.append(panel)
    })
    this.mountPanels(wrapper)
  }

  protected updateSelection() {
    const active = this.value
    this.root.querySelectorAll('button').forEach((button, index) => {
      const selected = button.value === active
      button.setAttribute('aria-selected', String(selected))
      button.tabIndex = selected ? 0 : -1
      this.root.getElementById('panel-' + index)!.hidden = !selected
    })
  }
}

export class KcAccordion extends Panels {
  static observedAttributes = ['heading-level', 'value']

  protected render() {
    const group = el('div', 'kc-accordion')
    const level = this.attr('heading-level')
    const tag = /^[2-6]$/.test(level) ? (`h${level}` as 'h2' | 'h3' | 'h4' | 'h5' | 'h6') : 'h3'
    this.items.forEach((item, index) => {
      const { button, panel } = this.pair(item, index)
      button.className = 'kc-accordion__trigger'
      button.onclick = () => this.choose(this.value === item.value ? '' : item.value)
      panel.className = 'kc-accordion__panel'
      panel.role = 'region'
      const heading = el(tag, 'kc-accordion__heading', button)
      group.append(el('div', 'kc-accordion__item', heading, panel))
    })
    this.mountPanels(group)
  }

  protected updateSelection() {
    this.root.querySelectorAll('button').forEach((button, index) => {
      const expanded = button.value === this.value
      button.setAttribute('aria-expanded', String(expanded))
      button.querySelector('svg')?.remove()
      button.append(icon(expanded ? 'minus' : 'plus'))
      this.root.getElementById('panel-' + index)!.hidden = !expanded
    })
  }
}

export class KcPagination extends LabelledElement {
  static observedAttributes = [
    'pages',
    'value',
    'label',
    'disabled',
    'previous-label',
    'next-label',
    'page-label',
  ]
  static upgradeProperties = ['pages', 'value', 'disabled']

  get pages() {
    return Number(this.attr('pages', '1'))
  }
  set pages(pages: number) {
    this.setAttribute('pages', String(pages))
  }
  get #state() {
    return pagination(this.pages, Number(this.attr('value')))
  }
  get value() {
    return this.#state.current
  }
  set value(page: number) {
    this.setAttribute('value', String(page))
  }
  get disabled() {
    return this.hasAttribute('disabled')
  }
  set disabled(disabled: boolean) {
    this.toggleAttribute('disabled', disabled)
  }

  protected render() {
    const { current, total, links } = this.#state
    const nav = el('nav', 'kc-pagination')

    const labels: (() => void)[] = []
    const addButton = (
      page: number,
      key: string,
      fallback: string,
      child: string | SVGSVGElement,
    ) => {
      const button = el('button', 'kc-pagination__button', child)
      button.type = 'button'
      button.disabled = this.disabled || page < 1 || page > total
      button.value = key === 'page' ? String(page) : key
      labels.push(() => (button.ariaLabel = wording(this, key, fallback, { page })))
      if (page === current) button.setAttribute('aria-current', 'page')
      button.onclick = () => {
        if (page === current) return
        this.value = page
        this.emit('kc-change', page)
      }
      nav.append(button)
    }
    addButton(current - 1, 'previous', 'Previous page', icon('chevron-left'))
    for (const page of links) {
      if (page === null) {
        const gap = el('span', 'kc-pagination__gap', '…')
        gap.ariaHidden = 'true'
        nav.append(gap)
      } else addButton(page, 'page', 'Page {page}', String(page))
    }
    addButton(current + 1, 'next', 'Next page', icon('chevron-right'))
    const focus = (this.root.activeElement as HTMLButtonElement | null)?.value
    this.relabel = () => {
      nav.ariaLabel = this.attr('label').trim() || 'Pagination'
      for (const update of labels) update()
    }
    this.relabel()
    this.root.replaceChildren(nav)
    if (focus && !this.disabled) {
      const buttons = Array.from(nav.querySelectorAll<HTMLButtonElement>('button:enabled'))
      const target =
        buttons.find((button) => button.value === focus) ??
        buttons.find((button) => button.hasAttribute('aria-current'))
      target?.focus()
    }
  }
}

export class KcStepper extends SinglePanel {
  static observedAttributes = ['label', 'value']

  protected render() {
    const list = el('ol', 'kc-stepper__steps')
    list.ariaLabel = this.attr('label', 'Steps')
    const wrapper = el('div', 'kc-stepper', list)
    this.items.forEach((item, index) => {
      const { button, panel } = this.pair(item, index)
      button.className = 'kc-stepper__button'
      button.onclick = () => this.choose(item.value)
      button.onkeydown = (event) => this.navigate(event, button)
      const number = el('span', 'kc-stepper__number', String(index + 1))
      number.ariaHidden = 'true'
      button.prepend(number)
      panel.role = 'region'
      list.append(el('li', '', button))
      wrapper.append(panel)
    })
    this.mountPanels(wrapper)
  }

  protected updateSelection() {
    const active = this.value
    this.root.querySelectorAll('button').forEach((button, index) => {
      const selected = !button.disabled && button.value === active
      if (selected) button.setAttribute('aria-current', 'step')
      else button.removeAttribute('aria-current')
      this.root.getElementById('panel-' + index)!.hidden = !selected
    })
  }
}
