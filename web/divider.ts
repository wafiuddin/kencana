import { el, icon, KcElement } from './base.js'
import { icons } from '../utils/icons.js'

export class KcDivider extends KcElement {
  static observedAttributes = ['motif', 'decorative']

  protected render() {
    const line = el('div', 'kc-divider')
    if (this.hasAttribute('decorative')) line.setAttribute('aria-hidden', 'true')
    else line.setAttribute('role', 'separator')
    const motif = this.attr('motif')
    if (Object.hasOwn(icons, motif)) line.append(icon(motif, 24))
    this.root.replaceChildren(line)
  }
}
