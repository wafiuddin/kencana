import styles from './shadow.css?inline'
import { icons, type IconName } from '../utils/icons.js'

// Importing the module in a server process must not touch the DOM.
const Host: typeof HTMLElement = globalThis.HTMLElement ?? class {}
let sheet: CSSStyleSheet | undefined

export abstract class KcElement extends Host {
  static upgradeProperties: string[] = []
  protected readonly root = this.attachShadow({ mode: 'open', delegatesFocus: true })

  constructor() {
    super()
    if (
      typeof CSSStyleSheet !== 'undefined' &&
      typeof CSSStyleSheet.prototype.replaceSync === 'function'
    ) {
      if (!sheet) {
        sheet = new CSSStyleSheet()
        sheet.replaceSync(styles)
      }
      this.root.adoptedStyleSheets = [sheet]
    }
  }

  connectedCallback() {
    // Replay assignments made by a framework before customElements.define().
    for (const key of (this.constructor as typeof KcElement).upgradeProperties) {
      if (!Object.hasOwn(this, key)) continue
      const value = Reflect.get(this, key)
      Reflect.deleteProperty(this, key)
      Reflect.set(this, key, value)
    }
    this.refresh()
  }

  attributeChangedCallback(_name: string, oldValue: string | null, value: string | null) {
    if (oldValue !== value) this.refresh()
  }

  protected attr(name: string, fallback = '') {
    return this.getAttribute(name) ?? fallback
  }

  protected emit(name: string, detail?: unknown) {
    return this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }))
  }

  protected refresh() {
    if (!this.isConnected) return
    this.render()
    if (!sheet && !this.root.querySelector('style')) this.root.prepend(el('style', '', styles))
  }

  protected abstract render(): void
}

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = '',
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag)
  if (className) node.className = className
  node.append(...children)
  return node
}

export function glyph(size: number) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('width', String(size))
  svg.setAttribute('height', String(size))
  svg.setAttribute('aria-hidden', 'true')
  svg.setAttribute('focusable', 'false')
  svg.setAttribute('fill', 'none')
  svg.setAttribute('stroke', 'currentColor')
  return svg
}

export function icon(name: string, size = 18) {
  const svg = glyph(size)
  svg.setAttribute('class', 'kc-icon')
  svg.setAttribute('stroke-width', '1.8')
  svg.setAttribute('stroke-linecap', 'round')
  svg.setAttribute('stroke-linejoin', 'round')
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  if (Object.hasOwn(icons, name)) path.setAttribute('d', icons[name as IconName])
  svg.append(path)
  return svg
}
