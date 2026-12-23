import titleStyles from '../assets/css/title.css?inline'
import styles from '../assets/css/display.css?inline'
import type { BarChartItem, ListItem, TimelineItem, TreeItem } from '../types/display.js'
import { el, glyph, icon, KcElement } from './base.js'
import { iconButton } from './actions.js'
import { KcProgress } from './content.js'

export class KcChip extends KcElement {
  static styles = styles
  static observedAttributes = ['tone', 'icon', 'removable', 'remove-label', 'disabled']
  private readonly removeButton = iconButton(
    'close',
    '',
    'kc-button kc-icon-button kc-button--ghost kc-button--sm',
  )
  private readonly chip = el('span', '', el('span', '', el('slot')), this.removeButton)

  constructor() {
    super()
    this.chip.firstElementChild!.id = 'label'
    this.removeButton.onclick = () => this.emit('kc-remove')
    this.removeButton.onkeydown = (event) => {
      if (event.key === 'Backspace' || event.key === 'Delete') {
        event.preventDefault()
        this.removeButton.click()
      }
    }
    this.root.append(this.chip)
  }

  protected render() {
    const chip = this.chip
    chip.className = 'kc-chip kc-tone--' + this.attr('tone', 'brand')
    chip.querySelector(':scope > svg')?.remove()
    if (this.attr('icon')) chip.prepend(icon(this.attr('icon'), 16))
    const button = this.removeButton
    button.hidden = !this.hasAttribute('removable')
    button.disabled = button.hidden || this.hasAttribute('disabled')
    const label = this.attr('remove-label').trim()
    button.title = label || 'Remove'
    button.setAttribute('aria-label', button.title)
    if (label) button.removeAttribute('aria-describedby')
    else button.setAttribute('aria-describedby', 'label')
  }
}

export class KcTypography extends KcElement {
  static get styles() {
    return titleStyles + styles
  }
  static observedAttributes = ['variant', 'heading-level']

  protected render() {
    const level = this.attr('heading-level')
    const heading = /^[1-6]$/.test(level)
    const variant = this.attr('variant', heading ? 'title' : 'body')
    const text = el(
      heading ? (`h${level}` as 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') : 'p',
      'kc-type kc-type--' + variant,
      el('slot'),
    )
    if (variant === 'display') text.classList.add('kc-title')
    this.root.replaceChildren(text)
  }
}

export class KcAvatarGroup extends KcElement {
  static styles = styles
  static observedAttributes = ['label', 'max']

  protected render() {
    const slot = el('slot')
    const more = el('span', 'kc-avatar kc-tone--neutral')
    more.hidden = true
    const group = el('div', 'kc-avatars', slot, more)
    group.setAttribute('role', 'group')
    group.setAttribute('aria-label', this.attr('label', 'People'))
    const max = Number(this.attr('max'))
    if (Number.isSafeInteger(max) && max > 0) {
      // Keep the slotted avatars intact when their limit or order changes.
      slot.onslotchange = () => {
        const count =
          slot.assignedElements().filter((el) => el.localName === 'kc-avatar').length - max
        more.hidden = count <= 0
        more.textContent = count > 0 ? '+' + count : ''
        if (count > 0 && !group.querySelector('style')) {
          group.append(
            el('style', '', `::slotted(kc-avatar:nth-of-type(n+${max + 1})){display:none}`),
          )
        }
      }
    }
    this.root.replaceChildren(group)
  }
}

export class KcCircularProgress extends KcProgress {
  static styles = styles
  static get observedAttributes() {
    return [...KcProgress.observedAttributes, 'indeterminate']
  }

  protected render() {
    const pending = this.hasAttribute('indeterminate')
    const label = this.attr('label')
    const svg = glyph(72)
    const track = document.createElementNS('http://www.w3.org/2000/svg', 'circle')
    track.setAttribute('cx', '12')
    track.setAttribute('cy', '12')
    track.setAttribute('r', '10')
    track.setAttribute('pathLength', '100')
    const arc = track.cloneNode() as SVGCircleElement
    arc.setAttribute('stroke-dasharray', (pending ? 28 : this.value) + ' 100')
    arc.setAttribute('transform', 'rotate(-90 12 12)')
    svg.append(track, arc)
    const center =
      pending || this.hasAttribute('hide-value')
        ? icon('songket', 24)
        : el('span', '', Math.round(this.value) + '%')
    const ring = el('div', 'kc-ring kc-tone--' + this.attr('tone', 'brand'), svg, center)
    ring.setAttribute('role', 'progressbar')
    ring.setAttribute('aria-label', label)
    if (pending) svg.classList.add('kc-spinner')
    else ring.setAttribute('aria-valuenow', String(this.value))
    this.root.replaceChildren(el('div', 'kc-ring-label', ring, label))
  }
}

abstract class Collection<T> extends KcElement {
  static styles = styles
  static observedAttributes = ['label']
  static upgradeProperties = ['items']
  private entries: readonly T[] = []

  get items() {
    return this.entries
  }
  set items(items: readonly T[]) {
    this.entries = items ?? []
    this.refresh()
  }

  protected list(tag: 'ol' | 'ul', name: string) {
    const list = el(tag, name)
    // Preserve list semantics in Safari when the markers are replaced.
    list.setAttribute('role', 'list')
    if (this.attr('label')) list.setAttribute('aria-label', this.attr('label'))
    return list
  }
}

function description({ label, detail }: ListItem) {
  const copy = el('div', '', el('strong', '', label))
  if (detail) copy.append(el('span', '', detail))
  return copy
}

export class KcList extends Collection<ListItem> {
  protected render() {
    const list = this.list('ul', 'kc-list')
    for (const item of this.items) {
      const row = el('li', '', description(item))
      if (item.icon) row.prepend(icon(item.icon, 20))
      if (item.meta) row.append(el('span', '', item.meta))
      list.append(row)
    }
    this.root.replaceChildren(list)
  }
}

export class KcTimeline extends Collection<TimelineItem> {
  protected render() {
    const list = this.list('ol', 'kc-timeline')
    for (const item of this.items) {
      const row = el('li', '', description(item))
      if (item.time) row.prepend(el('span', '', item.time))
      if (item.current) row.setAttribute('aria-current', 'step')
      list.append(row)
    }
    this.root.replaceChildren(list)
  }
}

export class KcBarChart extends Collection<BarChartItem> {
  static observedAttributes = ['label', 'tone', 'unit']

  protected render() {
    const chart = el('figure', 'kc-bars kc-tone--' + this.attr('tone', 'brand'))
    if (this.attr('label')) chart.append(el('figcaption', '', this.attr('label')))
    const series = el('dl')
    const unit = this.attr('unit').trim()
    let min = 0,
      max = 0
    for (const { value } of this.items) {
      if (!Number.isFinite(value)) continue
      min = Math.min(min, value)
      max = Math.max(max, value)
    }
    const range = max - min || 1
    const origin = (-min / range) * 100
    for (const { label, value } of this.items) {
      const valid = Number.isFinite(value)
      const amount = valid ? value.toLocaleString() + (unit ? ' ' + unit : '') : '—'
      const bar = el('div')
      const length = valid ? (Math.abs(value) / range) * 100 : 0
      bar.style.width = length + '%'
      bar.style.marginInlineStart = (value < 0 ? origin - length : origin) + '%'
      const track = el('div', 'kc-progress__track', bar)
      if (min < 0 && max > 0) track.style.setProperty('--kc-zero', origin + '%')
      series.append(el('div', '', el('dt', '', label), el('dd', '', amount, track)))
    }
    chart.append(series)
    this.root.replaceChildren(chart)
  }
}

/** A single-selection tree. Focus can move independently of selection. */
export class KcTreeView extends Collection<TreeItem> {
  static observedAttributes = ['label', 'value']
  static upgradeProperties = ['items', 'value', 'expanded']
  private open = new Set<string>()
  private nodes = new Map<string, HTMLElement>()

  get value() {
    return this.attr('value')
  }
  set value(value: string) {
    this.setAttribute('value', value)
  }
  get expanded() {
    return Array.from(this.open)
  }
  set expanded(values: readonly string[]) {
    this.open = new Set(values)
    this.sync()
  }

  attributeChangedCallback(name: string, before: string | null, after: string | null) {
    if (name === 'value') this.sync(true)
    else super.attributeChangedCallback(name, before, after)
  }

  protected render() {
    const tree = el('div', 'kc-tree')
    tree.setAttribute('role', 'tree')
    tree.setAttribute('aria-label', this.attr('label', 'Tree'))
    tree.onkeydown = (event) => this.navigate(event)
    const focused = (this.root.activeElement as HTMLElement | null)?.dataset.key
    const reveal = !this.nodes.has(this.value)
    this.nodes.clear()
    const add = (parent: HTMLElement, items: readonly TreeItem[]) => {
      for (const { label, value, children } of items) {
        if (!value || this.nodes.has(value)) continue
        const row = el('div', 'kc-tree__row', label)
        const node = el('div', '', row)
        this.nodes.set(value, node)
        node.setAttribute('role', 'treeitem')
        node.setAttribute('aria-label', label)
        node.dataset.key = value
        node.tabIndex = -1
        node.onfocus = () => {
          const stop = tree.querySelector<HTMLElement>('[tabindex="0"]')
          if (stop) stop.tabIndex = -1
          node.tabIndex = 0
        }
        row.onclick = () => {
          node.focus()
          this.select(value)
        }
        parent.append(node)
        if (children?.length) {
          const group = el('div')
          group.setAttribute('role', 'group')
          add(group, children)
          if (!group.children.length) continue
          const toggle = el('span', '', icon('chevron-right', 18))
          toggle.onclick = (event) => {
            event.stopPropagation()
            node.focus()
            this.toggle(value)
          }
          row.prepend(toggle)
          node.append(group)
        }
      }
    }
    add(tree, this.items)
    this.root.replaceChildren(tree)
    this.sync(reveal, focused)
  }

  private parent(node?: HTMLElement) {
    return node?.parentElement?.closest<HTMLElement>('[role="treeitem"]')
  }

  private sync(
    reveal = false,
    focused = (this.root.activeElement as HTMLElement | null)?.dataset.key,
  ) {
    const selected = this.nodes.get(this.value)
    if (reveal) {
      for (let node = this.parent(selected); node; node = this.parent(node))
        this.open.add(node.dataset.key!)
    }
    for (const [key, node] of this.nodes) {
      node.setAttribute('aria-selected', String(node === selected))
      const group = node.children[1] as HTMLElement | undefined
      if (group) {
        node.setAttribute('aria-expanded', String(this.open.has(key)))
        group.hidden = !this.open.has(key)
      }
      node.tabIndex = -1
    }
    // If a branch closes around the focus, keep its nearest visible parent reachable.
    let stop =
      (focused && this.nodes.get(focused)) || selected || this.nodes.values().next().value
    while (stop?.closest('[hidden]')) stop = this.parent(stop) ?? undefined
    if (stop) stop.tabIndex = 0
    if (focused) stop?.focus()
  }

  private toggle(value: string) {
    if (!this.open.delete(value)) this.open.add(value)
    this.sync()
    this.emit('kc-expand', this.expanded)
  }

  private select(value: string) {
    if (this.value === value) return
    this.value = value
    this.emit('kc-change', value)
  }

  private navigate(event: KeyboardEvent) {
    if (event.ctrlKey || event.altKey || event.metaKey) return
    const node = event.target as HTMLElement
    const key = node.dataset.key
    if (!key) return
    const visible = Array.from(this.nodes.values()).filter((item) => !item.closest('[hidden]'))
    const index = visible.indexOf(node)
    const expanded = node.getAttribute('aria-expanded')
    const rtl = getComputedStyle(node).direction === 'rtl'
    switch (event.key) {
      case 'ArrowDown':
        visible[index + 1]?.focus()
        break
      case 'ArrowUp':
        visible[index - 1]?.focus()
        break
      case 'Home':
        visible[0]?.focus()
        break
      case 'End':
        visible.at(-1)?.focus()
        break
      case rtl ? 'ArrowLeft' : 'ArrowRight':
        if (expanded === 'false') this.toggle(key)
        else if (expanded === 'true') visible[index + 1]?.focus()
        break
      case rtl ? 'ArrowRight' : 'ArrowLeft':
        if (expanded === 'true') this.toggle(key)
        else this.parent(node)?.focus()
        break
      case 'Enter':
      case ' ':
        this.select(key)
        break
      default:
        if (event.key.length !== 1) return
        visible
          .slice(index + 1)
          .concat(visible.slice(0, index + 1))
          .find((item) =>
            item
              .getAttribute('aria-label')
              ?.toLocaleLowerCase()
              .startsWith(event.key.toLocaleLowerCase()),
          )
          ?.focus()
    }
    event.preventDefault()
  }
}
