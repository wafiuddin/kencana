import { el, glyph, icon, KcElement } from './base.js'

function glyphSize(value: string) {
  const size = Number(value)
  return value.trim() && Number.isFinite(size) && size >= 0 ? size : 24
}

function labelGlyph(svg: SVGSVGElement, label: string, role: string) {
  if (!label.trim()) return
  svg.removeAttribute('aria-hidden')
  svg.setAttribute('aria-label', label.trim())
  svg.setAttribute('role', role)
}

function spinner(size: number) {
  const svg = glyph(size)
  svg.setAttribute('class', 'kc-spinner')
  svg.setAttribute('stroke-width', '2.6')
  const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
  ring.setAttribute('cx', '12')
  ring.setAttribute('cy', '12')
  ring.setAttribute('r', '9')
  ring.setAttribute('opacity', '.22')
  const arc = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  arc.setAttribute('d', 'M12 3a9 9 0 0 1 9 9')
  arc.setAttribute('stroke-linecap', 'round')
  svg.append(ring, arc)
  return svg
}

export class KcIcon extends KcElement {
  static observedAttributes = ['name', 'size', 'label']
  protected render() {
    const svg = icon(this.attr('name'), glyphSize(this.attr('size')))
    labelGlyph(svg, this.attr('label'), 'img')
    this.root.replaceChildren(svg)
  }
}

export class KcSpinner extends KcElement {
  static observedAttributes = ['size', 'label']
  protected render() {
    const svg = spinner(glyphSize(this.attr('size')))
    labelGlyph(svg, this.attr('label'), 'status')
    this.root.replaceChildren(svg)
  }
}

export function iconButton(name: string, label: string, className: string) {
  const button = el('button', className, icon(name, 20))
  button.type = 'button'
  button.setAttribute('aria-label', label)
  button.title = label
  return button
}

export class KcButton extends KcElement {
  static observedAttributes = [
    'variant',
    'size',
    'type',
    'disabled',
    'loading',
    'icon',
    'trailing-icon',
    'label',
    'aria-label',
  ]
  static upgradeProperties = ['disabled', 'loading']
  static formAssociated = true
  private readonly internals = this.attachInternals()
  private readonly button = el('button')
  private formDisabled = false
  protected readonly iconOnly: boolean = false

  get disabled() {
    return this.hasAttribute('disabled')
  }
  set disabled(value: boolean) {
    this.toggleAttribute('disabled', value)
  }
  get loading() {
    return this.hasAttribute('loading')
  }
  set loading(value: boolean) {
    this.toggleAttribute('loading', value)
  }

  constructor() {
    super()
    this.button.type = 'button'
    this.button.addEventListener('click', (event) => {
      const form = this.internals.form
      const type = this.attr('type')
      if (!form || this.button.disabled || (type !== 'submit' && type !== 'reset')) return
      // A trusted click can run microtasks between listeners. Wait for the host
      // and framework handlers to finish bubbling so preventDefault() wins.
      setTimeout(() => {
        if (event.defaultPrevented || !this.isConnected || this.internals.form !== form) return
        // A form control's name or id (e.g. "reset") can shadow either method.
        if (type === 'submit') HTMLFormElement.prototype.requestSubmit.call(form)
        else HTMLFormElement.prototype.reset.call(form)
      }, 0)
    })
    this.root.append(this.button)
  }

  formDisabledCallback(disabled: boolean) {
    this.formDisabled = disabled
    this.refresh()
  }

  click() {
    this.button.click()
  }

  protected render() {
    const button = this.button
    const size = this.attr('size', 'md')
    const variant = this.attr('variant', this.iconOnly ? 'secondary' : 'primary')
    button.className = 'kc-button kc-button--' + variant + ' kc-button--' + size
    button.classList.toggle('kc-icon-button', this.iconOnly)
    button.disabled = this.disabled || this.loading || this.formDisabled
    if (this.loading) button.setAttribute('aria-busy', 'true')
    else button.removeAttribute('aria-busy')
    const label = this.attr('label') || this.attr('aria-label')
    if (label) button.setAttribute('aria-label', label)
    else button.removeAttribute('aria-label')
    if (this.iconOnly) button.title = label
    const px = this.iconOnly
      ? size === 'sm'
        ? 17
        : size === 'lg'
          ? 24
          : 20
      : size === 'sm'
        ? 16
        : 19
    button.replaceChildren()
    if (this.loading) button.append(spinner(18))
    else if (this.attr('icon')) button.append(icon(this.attr('icon'), px))
    if (!this.iconOnly) button.append(el('slot'))
    if (this.attr('trailing-icon') && !this.loading)
      button.append(icon(this.attr('trailing-icon'), px))
  }
}

export class KcIconButton extends KcButton {
  protected readonly iconOnly = true
}
