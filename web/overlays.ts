import { el, icon, KcElement } from './base.js'
import { KcDialog } from './content.js'
import { iconButton } from './actions.js'
import type { BreadcrumbItem, NavigationItem } from '../types/navigation.js'

export class KcBreadcrumb extends KcElement {
  static observedAttributes = ['label']
  static upgradeProperties = ['items']
  private entries: readonly BreadcrumbItem[] = []
  get items() {
    return this.entries
  }
  set items(items: readonly BreadcrumbItem[]) {
    this.entries = items ?? []
    this.refresh()
  }
  protected render() {
    const focused = this.root.activeElement
    const list = el('ol', 'kc-trail')
    const nav = el('nav', '', list)
    nav.setAttribute('aria-label', this.attr('label') || 'Breadcrumb')
    this.items.forEach(({ label, href }, i) => {
      const item = el('li')
      if (i) item.append(icon('chevron-right', 16))
      const current = i === this.items.length - 1
      const link = el('a', '', label)
      if (href) link.href = href
      if (current) item.setAttribute('aria-current', 'page')
      item.append(!current && /^https?:$/.test(link.protocol) ? link : el('span', '', label))
      list.append(item)
    })
    this.root.replaceChildren(nav)
    if (focused instanceof HTMLAnchorElement) {
      const links = Array.from(list.querySelectorAll('a'))
      links.find((link) => link.href === focused.href)?.focus()
    }
  }
}

// Position a top-layer panel without assuming that it fits below the trigger.
abstract class Popup extends KcElement {
  protected readonly trigger = el('button', 'kc-button kc-button--secondary')
  protected readonly panel = el('div', 'kc-popup')
  protected readonly reposition = () => {
    const rect = this.trigger.getBoundingClientRect()
    const panel = this.panel
    // Without currentCSSZoom, compare the rendered and CSS widths of the same border box.
    const zoom =
      panel.currentCSSZoom ||
      panel.getBoundingClientRect().width / parseFloat(getComputedStyle(panel).width) ||
      1
    const width = innerWidth / zoom
    const top = rect.top / zoom
    const bottom = rect.bottom / zoom
    const margin = 8
    const above = top - margin
    const below = innerHeight / zoom - bottom - margin
    panel.style.setProperty('--kc-popup-width', Math.max(0, width - 2 * margin) + 'px')
    const up = below < panel.scrollHeight + margin && above > below
    panel.style.maxHeight = Math.max(0, (up ? above : below) - margin) + 'px'
    panel.style.left =
      Math.max(margin, Math.min(rect.left / zoom, width - panel.offsetWidth - margin)) + 'px'
    panel.style.top = (up ? top - panel.offsetHeight - margin : bottom + margin) + 'px'
  }

  constructor() {
    super()
    this.trigger.type = 'button'
    this.panel.id = 'panel'
    this.panel.hidden = true
    this.panel.setAttribute('popover', 'manual')
    this.root.append(this.trigger, this.panel)
    this.root.addEventListener('keydown', (e) => {
      if (e instanceof KeyboardEvent && e.key === 'Escape' && !this.panel.hidden) {
        e.preventDefault()
        e.stopPropagation()
        this.dismiss()
        this.trigger.focus()
      }
    })
  }

  protected show() {
    if (!this.panel.hidden) return
    this.panel.hidden = false
    this.panel.showPopover?.()
    this.reposition()
    window.addEventListener('resize', this.reposition)
    window.addEventListener('scroll', this.reposition, true)
  }

  protected dismiss() {
    if (this.isConnected && !this.panel.hidden) this.panel.hidePopover?.()
    this.panel.hidden = true
    window.removeEventListener('resize', this.reposition)
    window.removeEventListener('scroll', this.reposition, true)
  }

  disconnectedCallback() {
    this.dismiss()
  }
}

export class KcTooltip extends Popup {
  static observedAttributes = ['label']
  private pending?: number
  private readonly escape = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      this.dismiss()
    }
  }
  constructor() {
    super()
    this.trigger.append(el('slot'))
    this.trigger.setAttribute('aria-describedby', this.panel.id)
    this.panel.setAttribute('role', 'tooltip')
    this.panel.classList.add('kc-tip')
    const reveal = () => {
      window.clearTimeout(this.pending)
      this.show()
      document.addEventListener('keydown', this.escape)
    }
    this.trigger.onfocus = this.trigger.onclick = reveal
    this.trigger.addEventListener('pointerenter', reveal)
    this.trigger.onblur = () => this.dismiss()
    this.panel.addEventListener('pointerenter', () => window.clearTimeout(this.pending))
    const leave = () => {
      if (this.root.activeElement !== this.trigger)
        this.pending = window.setTimeout(() => this.dismiss(), 180)
    }
    this.trigger.addEventListener('pointerleave', leave)
    this.panel.addEventListener('pointerleave', leave)
  }
  protected dismiss() {
    window.clearTimeout(this.pending)
    document.removeEventListener('keydown', this.escape)
    super.dismiss()
  }
  protected render() {
    this.panel.textContent = this.attr('label')
    if (!this.panel.hidden) this.reposition()
  }
}

/** A disclosure that closes on outside pointer or focus changes. */
export abstract class Disclosure extends Popup {
  static observedAttributes = ['label', 'disabled']
  static upgradeProperties = ['disabled']
  private readonly outside = (event: Event) => {
    if (!event.composedPath().includes(this)) this.dismiss()
  }
  get disabled() {
    return this.hasAttribute('disabled')
  }
  set disabled(value: boolean) {
    this.toggleAttribute('disabled', value)
  }
  constructor() {
    super()
    this.trigger.setAttribute('aria-controls', this.panel.id)
    this.trigger.setAttribute('aria-expanded', 'false')
  }
  protected show() {
    super.show()
    this.trigger.setAttribute('aria-expanded', 'true')
    document.addEventListener('pointerdown', this.outside, true)
    document.addEventListener('focusin', this.outside, true)
  }
  protected dismiss() {
    super.dismiss()
    this.trigger.setAttribute('aria-expanded', 'false')
    document.removeEventListener('pointerdown', this.outside, true)
    document.removeEventListener('focusin', this.outside, true)
  }
}

export class KcDropdown extends Disclosure {
  static upgradeProperties = ['items', 'disabled']
  private entries: readonly NavigationItem[] = []
  get items() {
    return this.entries
  }
  set items(items: readonly NavigationItem[]) {
    this.entries = items ?? []
    this.refresh()
  }
  constructor() {
    super()
    this.panel.setAttribute('role', 'menu')
    this.trigger.setAttribute('aria-haspopup', 'menu')
    this.trigger.onclick = () => (this.panel.hidden ? this.openMenu() : this.dismiss())
    this.trigger.onkeydown = (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault()
        this.openMenu(event.key === 'ArrowUp')
      }
    }
    this.panel.onkeydown = (event) => {
      const items = this.enabled()
      const index = items.indexOf(this.root.activeElement as HTMLButtonElement)
      let target
      switch (event.key) {
        case 'Home':
          target = 0
          break
        case 'End':
          target = items.length - 1
          break
        case 'ArrowDown':
          target = (index + 1) % items.length
          break
        case 'ArrowUp':
          target = (index - 1 + items.length) % items.length
          break
        case 'Tab':
          this.dismiss()
          this.trigger.focus()
          return
        default:
          return
      }
      event.preventDefault()
      items[target]?.focus()
    }
  }
  private enabled() {
    return Array.from(this.panel.querySelectorAll<HTMLButtonElement>('button:enabled'))
  }
  private openMenu(last = false) {
    if (this.trigger.disabled) return
    this.show()
    this.enabled()
      .at(last ? -1 : 0)
      ?.focus()
  }
  protected renderTrigger(label: string) {
    this.trigger.replaceChildren(label, icon('chevron-down', 16))
  }
  protected itemButton(item: NavigationItem) {
    return el('button', 'kc-menu-item', item.label)
  }
  protected render() {
    const focused = this.panel.contains(this.root.activeElement)
    this.dismiss()
    const label = this.attr('label') || 'Actions'
    this.renderTrigger(label)
    this.trigger.disabled = this.disabled || !this.items.some((item) => !item.disabled)
    this.panel.setAttribute('aria-label', label)
    this.panel.replaceChildren(
      ...this.items.map((item) => {
        const action = this.itemButton(item)
        action.type = 'button'
        action.setAttribute('role', 'menuitem')
        action.tabIndex = -1
        action.disabled = !!item.disabled
        action.onclick = () => {
          this.dismiss()
          this.trigger.focus()
          this.emit('kc-change', item.value)
        }
        return action
      }),
    )
    if (focused) this.trigger.focus()
  }
}

export class KcDrawer extends KcDialog {
  static observedAttributes = [...KcDialog.observedAttributes, 'side']
  protected render() {
    const dialog = this.root.querySelector('dialog')!
    dialog.classList.add('kc-drawer')
    dialog.classList.toggle('kc-drawer--start', this.attr('side') === 'start')
    super.render()
  }
}

export class KcToast extends KcElement {
  static observedAttributes = ['open', 'dismiss-label']
  static upgradeProperties = ['open']
  private readonly message = el('div', '', el('slot'))
  private readonly closeButton = iconButton('close', 'Dismiss', 'kc-dialog__close')
  private readonly notice = el(
    'div',
    'kc-toast',
    icon('check-circle', 22),
    this.message,
    this.closeButton,
  )
  get open() {
    return this.hasAttribute('open')
  }
  set open(value: boolean) {
    this.toggleAttribute('open', value)
  }
  constructor() {
    super()
    this.message.setAttribute('role', 'status')
    this.closeButton.onclick = () => {
      this.open = false
      this.emit('kc-dismiss')
    }
    this.root.append(this.notice)
  }
  protected render() {
    this.notice.hidden = !this.open
    const label = this.attr('dismiss-label') || 'Dismiss'
    this.closeButton.setAttribute('aria-label', label)
    this.closeButton.title = label
  }
}

export class KcSkeleton extends KcElement {
  static observedAttributes = ['lines', 'label']
  protected render() {
    const box = el('div', 'kc-skeleton')
    const label = this.attr('label').trim()
    if (label) {
      box.setAttribute('role', 'status')
      box.setAttribute('aria-label', label)
    } else box.setAttribute('aria-hidden', 'true')
    const lines = Math.min(12, Math.max(1, Math.trunc(Number(this.attr('lines', '3'))) || 1))
    for (let i = 0; i < lines; i++) box.append(el('span'))
    this.root.replaceChildren(box)
  }
}
