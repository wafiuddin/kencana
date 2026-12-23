import { el, KcElement } from './base.js'
import styles from '../assets/css/layout.css?inline'

/** Keep one slot so that changing the layout preserves focus and the slotted subtree. */
abstract class Layout extends KcElement {
  static styles = styles
  protected readonly frame = el('div', '', el('slot'))

  protected render() {
    this.frame.className = this.localName
    if (!this.frame.parentNode) this.root.append(this.frame)
  }

  protected space(name: string, fallback: string) {
    const size = this.attr(name)
    return size === 'none'
      ? '0px'
      : size === 'sm'
        ? 'var(--kc-space-2)'
        : size === 'md'
          ? 'var(--kc-space-4)'
          : size === 'lg'
            ? 'var(--kc-space-6)'
            : fallback
  }
}

export class KcBox extends Layout {
  static observedAttributes = ['padding', 'surface']
  protected render() {
    super.render()
    this.frame.style.padding = this.space('padding', '0px')
    const surface = this.attr('surface')
    this.frame.classList.toggle('kc-box--tint', surface === 'tint')
    this.frame.classList.toggle('kc-box--soft', surface === 'soft')
  }
}

export class KcPaper extends Layout {
  static observedAttributes = ['padding', 'raised']
  protected render() {
    super.render()
    this.frame.style.padding = this.space('padding', 'var(--kc-space-5)')
    this.frame.classList.toggle('kc-paper--raised', this.hasAttribute('raised'))
  }
}

export class KcContainer extends Layout {
  static observedAttributes = ['size', 'gutter']
  protected render() {
    super.render()
    const size = this.attr('size')
    this.frame.style.maxWidth = size === 'sm' ? '40rem' : size === 'lg' ? '90rem' : '68rem'
    this.frame.style.paddingInline = this.space('gutter', 'var(--kc-space-4)')
  }
}

export class KcStack extends Layout {
  static observedAttributes = ['gap', 'direction', 'align', 'wrap']
  protected render() {
    super.render()
    const align = this.attr('align')
    this.frame.style.gap = this.space('gap', 'var(--kc-space-3)')
    this.frame.style.alignItems = ['start', 'center', 'end'].includes(align) ? align : 'stretch'
    this.frame.style.flexDirection = this.attr('direction') === 'row' ? 'row' : 'column'
    this.frame.style.flexWrap = this.hasAttribute('wrap') ? 'wrap' : 'nowrap'
  }
}

export class KcGrid extends Layout {
  static observedAttributes = ['columns', 'min-width', 'gap']
  protected render() {
    super.render()
    const columns = Number(this.attr('columns'))
    const width = Number(this.attr('min-width'))
    const style = this.frame.style
    style.setProperty(
      '--kc-cols',
      String(Number.isInteger(columns) && columns >= 1 && columns <= 12 ? columns : 3),
    )
    style.setProperty('--kc-cell', (Number.isFinite(width) && width > 0 ? width : 160) + 'px')
    style.setProperty('--kc-gap', this.space('gap', 'var(--kc-space-4)'))
  }
}

export class KcMasonry extends KcGrid {}

export class KcImageList extends KcGrid {
  static get observedAttributes() {
    return [...KcGrid.observedAttributes, 'label', 'ratio']
  }
  protected render() {
    super.render()
    const ratio = this.attr('ratio')
    this.frame.style.setProperty(
      '--kc-ratio',
      ratio === 'portrait'
        ? '3 / 4'
        : ratio === 'landscape'
          ? '4 / 3'
          : ratio === 'natural'
            ? 'auto'
            : '1',
    )
    this.frame.setAttribute('role', 'group')
    this.frame.setAttribute('aria-label', this.attr('label') || 'Images')
  }
}
