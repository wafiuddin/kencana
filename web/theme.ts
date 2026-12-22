import { KcElement, el } from './base.js'
import { isMode, resolveMode } from '../composables/mode.js'
import { themeNames, type Mode, type ThemeName } from '../composables/generated/tokens.js'

export class KcTheme extends KcElement {
  static observedAttributes = ['theme', 'mode']
  static upgradeProperties = ['theme', 'mode']
  private readonly observer = new MutationObserver(() => this.refresh())

  get theme(): ThemeName {
    return (this.dataset.kcTheme || 'zamrud') as ThemeName
  }
  set theme(name: ThemeName) {
    this.setAttribute('theme', name)
  }
  get mode(): Mode {
    return resolveMode(this.dataset.kcMode)
  }
  set mode(name: Mode) {
    this.setAttribute('mode', name)
  }

  disconnectedCallback() {
    this.observer.disconnect()
  }

  protected render() {
    if (!this.root.querySelector('slot')) this.root.append(el('slot'))
    this.observer.disconnect()
    const name = this.attr('theme')
    const parent = this.parentElement?.closest<HTMLElement>(
      'kc-theme,[data-kc-theme],[data-kc-mode]',
    )
    if (parent && (!name || !this.hasAttribute('mode'))) {
      this.observer.observe(parent, {
        attributes: true,
        attributeFilter: ['data-kc-theme', 'data-kc-mode'],
      })
    }
    const theme = isMode(name) ? 'zamrud' : name || parent?.dataset.kcTheme
    this.dataset.kcTheme = themeNames.find((t) => t === theme) ?? 'zamrud'
    this.dataset.kcMode = resolveMode(
      this.getAttribute('mode') ?? (isMode(name) ? name : parent?.dataset.kcMode),
    )
  }
}
