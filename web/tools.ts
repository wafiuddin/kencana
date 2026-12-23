import { el, icon, KcElement } from './base.js'
import styles from '../assets/css/tools.css?inline'

export class KcStat extends KcElement {
  static styles = styles
  static observedAttributes = ['label', 'value', 'change', 'tone']
  protected render() {
    const title = el('dt', '', this.attr('label'))
    const value = el('dd', '', this.attr('value'))
    if (this.attr('change')) value.append(el('span', '', this.attr('change')))
    this.root.replaceChildren(
      el('dl', 'kc-stat kc-tone--' + this.attr('tone', 'brand'), title, value),
    )
  }
}

export class KcEmptyState extends KcElement {
  static styles = styles
  static observedAttributes = ['label', 'description', 'icon']
  protected render() {
    const content = el(
      'div',
      'kc-empty',
      icon(this.attr('icon', 'perahu'), 40),
      el('strong', '', this.attr('label')),
    )
    if (this.attr('description')) content.append(el('p', '', this.attr('description')))
    content.append(el('slot'))
    this.root.replaceChildren(content)
  }
}

export class KcCodeBlock extends KcElement {
  static styles = styles
  static observedAttributes = ['code', 'language', 'copy-label', 'copied-label', 'error-label']
  static upgradeProperties = ['code']
  get code() {
    return this.attr('code')
  }
  set code(value: string) {
    this.setAttribute('code', value)
  }

  protected render() {
    const copy = el('button', '', icon('copy', 16), this.attr('copy-label', 'Copy'))
    copy.type = 'button'
    const status = el('span')
    status.setAttribute('role', 'status')
    const code = el('code', '', this.code)
    const listing = el('pre', '', code)
    listing.tabIndex = 0
    copy.onclick = async () => {
      status.textContent = ''
      try {
        await navigator.clipboard.writeText(this.code)
        status.textContent = this.attr('copied-label', 'Copied')
      } catch {
        const range = document.createRange()
        range.selectNodeContents(code)
        const selection = document.getSelection()
        selection?.removeAllRanges()
        selection?.addRange(range)
        status.textContent = this.attr('error-label', 'Copy manually')
      }
    }
    const header = el(
      'div',
      'kc-code__head',
      el('strong', '', this.attr('language')),
      status,
      copy,
    )
    this.root.replaceChildren(el('div', 'kc-code', header, listing))
  }
}

export class KcHighlight extends KcElement {
  static styles = styles
  static observedAttributes = ['text', 'query']
  protected render() {
    const text = this.attr('text')
    const highlighted = el('span', 'kc-highlight')
    const query = this.attr('query')
    let start = 0
    if (query) {
      const pattern = new RegExp(query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'giu')
      for (const match of text.matchAll(pattern)) {
        highlighted.append(text.slice(start, match.index), el('mark', '', match[0]))
        start = match.index + match[0].length
      }
    }
    highlighted.append(text.slice(start))
    this.root.replaceChildren(highlighted)
  }
}
