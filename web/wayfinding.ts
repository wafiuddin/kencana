import styles from '../assets/css/wayfinding.css?inline'
import type { WayfindingItem } from '../types/wayfinding.js'
import { KcIconButton } from './actions.js'
import { el, icon, KcElement } from './base.js'
import { Disclosure, KcDropdown } from './overlays.js'

export class KcAppBar extends KcElement {
  static styles = styles
  protected render() {
    const start = el('slot', '', icon('wau', 28))
    start.name = 'start'
    const actions = el('slot')
    actions.name = 'actions'
    this.root.replaceChildren(el('div', 'kc-app-bar', start, el('div', '', el('slot')), actions))
  }
}

export class KcLink extends KcElement {
  static styles = styles
  static observedAttributes = ['href', 'target']
  private readonly link = el('a', 'kc-link', el('slot'))

  protected render() {
    const link = this.link
    const href = this.attr('href').trim()
    link.href = href
    if (!href || !/^(https?|mailto|tel):$/.test(link.protocol)) {
      this.root.replaceChildren(el('slot'))
      return
    }
    link.querySelector('svg')?.remove()
    if (this.attr('target') === '_blank') {
      link.target = '_blank'
      link.rel = 'noopener noreferrer'
      link.append(icon('arrow-up-right', 16))
    } else {
      link.removeAttribute('target')
      link.removeAttribute('rel')
    }
    if (!link.isConnected) this.root.replaceChildren(link)
  }
}

export class KcFab extends KcIconButton {
  static styles = styles
  protected render() {
    super.render()
    const button = this.root.querySelector('button')!
    if (!this.attr('variant')) button.classList.remove('kc-button--secondary')
    button.classList.add('kc-fab')
    if (!this.attr('icon') && !this.loading) button.prepend(icon('plus', 24))
  }
}

export class KcSpeedDial extends KcDropdown {
  static styles = styles
  static get observedAttributes() {
    return [...KcDropdown.observedAttributes, 'icon']
  }
  get items(): readonly WayfindingItem[] {
    return super.items
  }
  set items(items: readonly WayfindingItem[]) {
    super.items = items
  }
  protected itemButton(item: WayfindingItem) {
    const button = super.itemButton(item)
    if (item.icon) button.prepend(icon(item.icon))
    return button
  }
  protected renderTrigger(label: string) {
    this.trigger.className = 'kc-button kc-icon-button kc-fab'
    this.trigger.title = label
    this.trigger.setAttribute('aria-label', label)
    this.trigger.replaceChildren(icon(this.attr('icon') || 'plus', 24), icon('close', 24))
    this.panel.classList.add('kc-dial')
  }
}

export class KcPopover extends Disclosure {
  static styles = styles
  constructor() {
    super()
    this.panel.classList.add('kc-popover')
    this.panel.setAttribute('role', 'region')
    this.panel.append(el('slot'))
    this.trigger.onclick = () => {
      if (this.panel.hidden) {
        // Keep Escape and Tab anchored here even on browsers that don't focus clicked buttons.
        this.trigger.focus()
        this.show()
      } else this.dismiss()
    }
  }
  protected render() {
    const label = this.attr('label') || 'Details'
    this.trigger.replaceChildren(label, icon('chevron-down', 16))
    this.panel.setAttribute('aria-label', label)
    this.trigger.disabled = this.disabled
    if (this.disabled) this.dismiss()
    else if (!this.panel.hidden) this.reposition()
  }
}

abstract class Commands extends KcElement {
  static styles = styles
  static observedAttributes = ['label']
  static upgradeProperties = ['items']
  protected readonly menu: boolean = false
  private entries: readonly WayfindingItem[] = []
  get items() {
    return this.entries
  }
  set items(items: readonly WayfindingItem[]) {
    this.entries = items ?? []
    this.refresh()
  }
  protected choose(value: string) {
    this.emit('kc-change', value)
  }
  protected render() {
    const focused = this.root.activeElement
    const bar = this.menu ? el('div', 'kc-menubar') : el('nav', 'kc-bottom-navigation')
    bar.setAttribute('aria-label', this.attr('label') || (this.menu ? 'Commands' : 'Navigation'))
    if (this.menu) bar.setAttribute('role', 'menubar')
    const buttons: HTMLButtonElement[] = []
    for (const item of this.items) {
      const button = el('button', 'kc-button kc-button--ghost', item.label)
      if (item.icon) button.prepend(icon(item.icon, 20))
      button.type = 'button'
      button.value = item.value
      button.disabled = !!item.disabled
      button.onclick = () => this.choose(item.value)
      if (this.menu) {
        button.setAttribute('role', 'menuitem')
        button.tabIndex = buttons.length ? -1 : 0
        button.onfocus = () => {
          for (const other of buttons) other.tabIndex = button === other ? 0 : -1
        }
      }
      if (!button.disabled) buttons.push(button)
      bar.append(button)
    }
    bar.onkeydown = (event) => {
      if (event.altKey || event.metaKey || event.ctrlKey) return
      const index = buttons.indexOf(event.target as HTMLButtonElement)
      if (index < 0) return
      let target
      if (event.key === 'Home') target = 0
      else if (event.key === 'End') target = buttons.length - 1
      else if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        const rtl = getComputedStyle(bar).direction === 'rtl'
        const step = (event.key === 'ArrowRight') !== rtl ? 1 : -1
        target = (index + buttons.length + step) % buttons.length
      } else return
      event.preventDefault()
      buttons[target].focus()
    }
    this.root.replaceChildren(bar)
    if (focused instanceof HTMLButtonElement) {
      const target = buttons.find((button) => button.value === focused.value) ?? buttons[0]
      target?.focus()
    }
  }
}

export class KcMenubar extends Commands {
  protected readonly menu = true
}

export class KcBottomNavigation extends Commands {
  static observedAttributes = ['label', 'value']
  static upgradeProperties = ['items', 'value']

  get value() {
    const enabled = this.items.filter((item) => !item.disabled)
    return (
      enabled.find((item) => item.value === this.attr('value'))?.value ?? enabled[0]?.value ?? ''
    )
  }
  set value(value: string) {
    this.setAttribute('value', value)
  }
  protected choose(value: string) {
    if (value === this.value) return
    this.value = value
    super.choose(value)
  }
  attributeChangedCallback(name: string, before: string | null, after: string | null) {
    if (name === 'value') this.updateSelection()
    else super.attributeChangedCallback(name, before, after)
  }
  protected render() {
    super.render()
    this.updateSelection()
  }
  private updateSelection() {
    const current = this.value
    for (const button of this.root.querySelectorAll('button')) {
      if (!button.disabled && button.value === current)
        button.setAttribute('aria-current', 'page')
      else button.removeAttribute('aria-current')
    }
  }
}

export class KcBackdrop extends KcElement {
  static styles = styles
  static observedAttributes = ['open', 'label']
  static upgradeProperties = ['open']
  private readonly content = el('div', '', el('slot'))
  private readonly status = el('div')
  constructor() {
    super()
    this.status.setAttribute('role', 'status')
    this.root.append(el('div', 'kc-backdrop', this.content, this.status))
  }
  get open() {
    return this.hasAttribute('open')
  }
  set open(value: boolean) {
    this.toggleAttribute('open', value)
  }
  protected render() {
    this.content.toggleAttribute('inert', this.open)
    this.content.setAttribute('aria-busy', String(this.open))
    this.status.replaceChildren()
    if (this.open) {
      const message = this.attr('label') || 'Loading'
      this.status.append(el('span', '', icon('songket', 22), message))
    }
  }
}
