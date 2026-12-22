import { el, icon, KcElement } from './base.js'
import { iconButton } from './actions.js'
import type { Tone } from '../types/appearance.js'

export class KcBadge extends KcElement {
  static observedAttributes = ['tone', 'dot']
  protected render() {
    const badge = el('span', 'kc-badge kc-tone--' + this.attr('tone', 'neutral'), el('slot'))
    if (this.hasAttribute('dot')) {
      const dot = el('span', 'kc-badge__dot')
      dot.setAttribute('aria-hidden', 'true')
      badge.prepend(dot)
    }
    this.root.replaceChildren(badge)
  }
}

export class KcAvatar extends KcElement {
  static observedAttributes = ['name', 'src', 'size', 'tone', 'decorative']
  protected render() {
    const name = this.attr('name')
    const parts = name.trim().split(/\s+/)
    const initials =
      (Array.from(parts[0])[0] ?? '') +
      (parts.length > 1 ? Array.from(parts[parts.length - 1])[0] : '')
    const avatar = el(
      'span',
      'kc-avatar kc-avatar--' +
        this.attr('size', 'md') +
        ' kc-tone--' +
        this.attr('tone', 'brand'),
      initials.toUpperCase(),
    )
    if (this.hasAttribute('decorative')) avatar.setAttribute('aria-hidden', 'true')
    else {
      avatar.setAttribute('role', 'img')
      avatar.setAttribute('aria-label', name)
    }
    if (this.attr('src')) {
      const img = el('img')
      img.alt = ''
      img.onload = () => avatar.replaceChildren(img)
      img.src = this.attr('src')
    }
    this.root.replaceChildren(avatar)
  }
}

export class KcProgress extends KcElement {
  static observedAttributes = ['value', 'label', 'tone', 'hide-value']
  static upgradeProperties = ['value']
  get value() {
    const raw = Number(this.attr('value'))
    return Number.isFinite(raw) ? Math.min(100, Math.max(0, raw)) : 0
  }
  set value(value: number) {
    this.setAttribute('value', String(value))
  }
  protected render() {
    const label = el('div', 'kc-progress__label', el('span', '', this.attr('label')))
    if (!this.hasAttribute('hide-value'))
      label.append(el('span', '', Math.round(this.value) + '%'))
    const bar = el('div')
    bar.style.width = this.value + '%'
    const track = el('div', 'kc-progress__track', bar)
    track.setAttribute('role', 'progressbar')
    track.setAttribute('aria-label', this.attr('label'))
    track.setAttribute('aria-valuenow', String(this.value))
    this.root.replaceChildren(
      el('div', 'kc-progress kc-tone--' + this.attr('tone', 'brand'), label, track),
    )
  }
}

export class KcAlert extends KcElement {
  static observedAttributes = ['tone', 'title', 'dismissible', 'urgent', 'dismiss-label']
  protected render() {
    const tone = this.attr('tone', 'brand') as Tone
    const symbol = {
      neutral: 'info',
      brand: 'info',
      good: 'check-circle',
      caution: 'alert',
      danger: 'alert',
    }[tone]
    const body = el('div', '', el('slot'))
    if (this.title) body.prepend(el('strong', '', this.title))
    const alert = el('div', 'kc-alert kc-tone--' + tone, icon(symbol, 20), body)
    alert.setAttribute('role', this.hasAttribute('urgent') ? 'alert' : 'status')
    if (this.hasAttribute('dismissible')) {
      const close = iconButton(
        'close',
        this.attr('dismiss-label', 'Dismiss'),
        'kc-alert__close kc-button kc-icon-button kc-button--ghost kc-button--sm',
      )
      close.onclick = () => this.emit('kc-dismiss')
      alert.append(close)
    }
    this.root.replaceChildren(alert)
  }
}

// Empty header and footer slots must not reserve space. Slots also update after hydration.
function optionalSlot(name: string, className: string) {
  const slot = el('slot')
  slot.name = name
  const wrapper = el('div', className, slot)
  wrapper.hidden = true
  slot.onslotchange = () => {
    wrapper.hidden = slot.assignedNodes().length === 0
  }
  return wrapper
}

export class KcCard extends KcElement {
  static observedAttributes = ['raised']
  protected render() {
    const body = el(
      'div',
      'kc-card__body',
      optionalSlot('header', 'kc-card__header'),
      el('slot'),
      optionalSlot('footer', 'kc-card__footer'),
    )
    const card = el('div', 'kc-card', optionalSlot('media', 'kc-card__media'), body)
    card.classList.toggle('kc-card--raised', this.hasAttribute('raised'))
    this.root.replaceChildren(card)
  }
}

export class KcDialog extends KcElement {
  static observedAttributes = ['open', 'title']
  static upgradeProperties = ['open']
  private readonly dialog = el('dialog', 'kc-dialog')
  private readonly heading = el('h2', 'kc-dialog__title')

  constructor() {
    super()
    const close = iconButton('close', 'Close dialog', 'kc-dialog__close')
    close.onclick = () => this.close()
    this.heading.id = 'heading'
    this.dialog.setAttribute('aria-labelledby', 'heading')
    this.dialog.append(
      el('div', 'kc-dialog__header', this.heading, close),
      el('div', 'kc-dialog__body', el('slot')),
      optionalSlot('footer', 'kc-dialog__footer'),
    )
    this.dialog.onclose = () => {
      if (this.dialog.open) return
      this.open = false
      this.emit('kc-close')
    }
    this.root.append(this.dialog)
  }
  get open() {
    return this.hasAttribute('open')
  }
  set open(value: boolean) {
    this.toggleAttribute('open', value)
  }
  showModal() {
    this.open = true
  }
  close() {
    this.open = false
  }
  disconnectedCallback() {
    if (this.dialog.open) this.dialog.close()
  }
  protected render() {
    this.heading.textContent = this.title
    if (this.dialog.open === this.open) return
    if (this.open) this.dialog.showModal()
    else this.dialog.close()
  }
}
