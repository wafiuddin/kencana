import { KcElement, el } from './base.js'
import { resolveMode } from '../composables/mode.js'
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
    let theme = this.attr('theme')
    let mode = this.getAttribute('mode')
    // An intermediate app wrapper can gain or lose its theme after mount.
    let parent = this.parentElement
    while (parent && (!theme || mode === null)) {
      this.observer.observe(parent, {
        attributes: true,
        attributeFilter: ['data-kc-theme', 'data-kc-mode'],
      })
      theme ||= parent.dataset.kcTheme ?? ''
      mode ??= parent.dataset.kcMode ?? null
      parent = parent.parentElement
    }
    this.dataset.kcTheme = themeNames.find((t) => t === theme) ?? 'zamrud'
    this.dataset.kcMode = resolveMode(mode)
  }
}
