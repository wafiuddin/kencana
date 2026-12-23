import styles from '../assets/css/charts.css?inline'
import lineStyles from '../assets/css/live-line.css?inline'
import type { ChartItem, ChartSeries, GraphNode, ScatterChartItem } from '../types/charts.js'
import { el, KcElement } from './base.js'

function shape<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attributes: Record<string, string | number>,
) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag)
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value))
  return node
}

// The visible HTML data also supplies the text alternative to the drawing.
function drawing(width: number, height: number) {
  return shape('svg', {
    viewBox: `0 0 ${width} ${height}`,
    'aria-hidden': 'true',
    focusable: 'false',
  })
}

function description(label: string, value: string) {
  return el('div', '', el('dt', '', label), el('dd', '', value))
}

function amount(value: number, unit: string) {
  return (
    value.toLocaleString(undefined, { maximumSignificantDigits: 17 }) + (unit ? ' ' + unit : '')
  )
}

// Normalize before subtracting so opposite finite extremes cannot overflow the range.
function position(value: number, min: number, max: number) {
  if (min === max) return 0.5
  const scale = Math.max(Math.abs(min), Math.abs(max))
  return (value / scale - min / scale) / (max / scale - min / scale)
}

function extent(values: number[]) {
  let min = values[0],
    max = min
  for (const value of values) {
    min = Math.min(value, min)
    max = Math.max(value, max)
  }
  return { min, max }
}

function grid(svg: SVGSVGElement, min: number, max: number) {
  for (const at of [8, 68, 128]) {
    svg.append(shape('path', { d: `M8 ${at}H312`, class: 'kc-chart__grid' }))
  }
  if (min <= 0 && max >= 0) {
    const zero = 128 - position(0, min, max) * 120
    svg.append(shape('path', { d: `M8 ${zero}H312`, stroke: 'var(--kc-edge)' }))
  }
}

function axes(
  svg: SVGSVGElement,
  min: number,
  max: number,
  unit: string,
  first: string,
  last?: string,
) {
  const axis = el('div', 'kc-chart__axis', el('span', '', amount(max, unit)))
  if (min !== max) axis.append(el('span', '', amount(min, unit)))
  const ends = el('div', 'kc-chart__ends', el('span', '', first))
  if (last !== undefined) ends.append(el('span', '', last))
  return el('div', 'kc-chart__plot', axis, svg, ends)
}

abstract class Chart extends KcElement {
  static styles = styles
  static observedAttributes = ['label', 'tone', 'unit']

  protected figure() {
    const name = this.attr('tone')
    const tone = ['neutral', 'good', 'caution', 'danger'].includes(name) ? name : 'brand'
    const figure = el('figure', 'kc-chart kc-tone--' + tone)
    if (this.attr('label')) figure.append(el('figcaption', '', this.attr('label')))
    return figure
  }
}

abstract class Series<T extends { label: string }> extends Chart {
  static upgradeProperties = ['items']
  private entries: readonly T[] = []
  private disclosureOpen = false

  get items() {
    return this.entries
  }
  set items(items: readonly T[]) {
    this.entries = Array.isArray(items) ? items : []
    this.refresh()
  }

  protected details(name: string, data: HTMLElement) {
    const panel = el('details', '', el('summary', '', name), data)
    panel.open = this.disclosureOpen
    return panel
  }

  protected render() {
    const active = this.root.activeElement
    this.disclosureOpen = this.root.querySelector('details')?.open ?? this.disclosureOpen
    const figure = this.figure()
    const items = this.items.filter(
      (item) => typeof item?.label === 'string' && item.label.trim(),
    )
    this.plot(figure, items)
    if (!figure.querySelector('svg')) figure.append(el('p', '', 'No data'))
    this.root.replaceChildren(figure)
    if (active) {
      // Keep focus on the same node through a reorder, or on the disclosure if it left.
      const node =
        active instanceof HTMLButtonElement
          ? Array.from(figure.querySelectorAll('button')).find(
              (button) => button.value === active.value,
            )
          : undefined
      const target = node ?? figure.querySelector('summary')
      target?.focus({ preventScroll: true })
    }
  }

  protected abstract plot(figure: HTMLElement, items: T[]): void
}

abstract class Plot<T extends ChartItem> extends Series<T> {
  protected abstract kind: 'line' | 'area' | 'spark' | 'scatter'

  protected plot(figure: HTMLElement, items: T[]) {
    const spark = this.kind === 'spark'
    const scatter = this.kind === 'scatter'
    const unit = this.attr('unit').trim()
    const xUnit = this.attr('x-unit').trim()
    const points = items
      .filter((item) => Number.isFinite(item.value))
      .map((item, index) => ({
        label: item.label,
        x: scatter ? ('x' in item && typeof item.x === 'number' ? item.x : NaN) : index,
        y: item.value,
      }))
      .filter(({ x }) => Number.isFinite(x))
    if (!points.length) return

    const xRange = extent(points.map((point) => point.x))
    const values = points.map((point) => point.y)
    if (this.kind === 'area') values.push(0)
    const { min, max } = extent(values)
    const height = spark ? 56 : 136
    const svg = drawing(320, height)
    const y = (value: number) => height - 8 - position(value, min, max) * (height - 16)
    const coords = points.map((point) => ({
      x: 8 + position(point.x, xRange.min, xRange.max) * 304,
      y: y(point.y),
    }))

    if (!spark) grid(svg, min, max)
    if (!scatter && coords.length > 1) {
      const line = 'M' + coords.map(({ x, y }) => x + ' ' + y).join('L')
      if (this.kind === 'area') {
        svg.append(
          shape('path', { d: line + `V${y(0)}H8Z`, fill: 'currentColor', opacity: 0.16 }),
        )
      }
      svg.append(shape('path', { d: line, class: 'kc-chart__line' }))
    }

    const records = el('dl')
    for (const [i, point] of points.entries()) {
      const x = scatter ? amount(point.x, xUnit) + ' · ' : ''
      const value = x + amount(point.y, unit)
      records.append(description(point.label, value))
      if ((spark || points.length > 36) && !scatter && i !== points.length - 1) continue
      const marker = shape('circle', {
        cx: coords[i].x,
        cy: coords[i].y,
        r: scatter ? 6 : 4,
        class: 'kc-chart__point',
      })
      const title = shape('title', {})
      title.textContent = point.label + ' · ' + value
      marker.append(title)
      svg.append(marker)
    }

    if (spark) {
      figure.append(
        el('strong', 'kc-chart__last', amount(points[points.length - 1].y, unit)),
        svg,
      )
    } else {
      const edge = (n: number) => (scatter ? amount(n, xUnit) : points[n].label)
      figure.append(
        axes(
          svg,
          min,
          max,
          unit,
          edge(xRange.min),
          xRange.min !== xRange.max ? edge(xRange.max) : undefined,
        ),
      )
    }
    figure.append(this.details('View data', records))
  }
}

type Readings = Map<string, number | null>

function seriesTable(
  caption: string,
  columns: Map<string, Readings>,
  labels: string[],
  unit: string,
) {
  const table = el('table', 'kc-chart__values')
  table.setAttribute('aria-label', caption.trim() || 'Series values')
  const heading = el('tr')
  for (const label of ['Sample', ...columns.keys()]) {
    const title = el('th', '', label)
    title.scope = 'col'
    heading.append(title)
  }
  const body = el('tbody')
  for (const label of labels) {
    const name = el('th', '', label)
    name.scope = 'row'
    const row = el('tr', '', name)
    for (const column of columns.values()) {
      const value = column.get(label)
      row.append(el('td', '', value == null ? 'No sample' : amount(value, unit)))
    }
    body.append(row)
  }
  table.append(el('thead', '', heading), body)
  return table
}

function drawSeries(
  svg: SVGSVGElement,
  label: string,
  column: Readings,
  labels: string[],
  unit: string,
  min: number,
  max: number,
  alternate: boolean,
) {
  const group = shape('g', { color: alternate ? 'var(--kc-gold-ink)' : 'currentColor' })
  let path = ''
  let start = true
  for (const [index, sample] of labels.entries()) {
    const value = column.get(sample)
    if (value == null) {
      start = true
      continue
    }
    const x = 8 + position(index, 0, labels.length - 1) * 304
    const y = 128 - position(value, min, max) * 120
    path += (start ? 'M' : 'L') + x + ' ' + y
    start = false
    const marker = alternate
      ? shape('path', { d: `M${x} ${y - 5}l5 5-5 5-5-5Z` })
      : shape('circle', { cx: x, cy: y, r: 4 })
    marker.setAttribute('class', 'kc-chart__point')
    const title = shape('title', {})
    title.textContent = label + ' · ' + sample + ' · ' + amount(value, unit)
    marker.append(title)
    group.append(marker)
  }
  if (path) {
    const stroke = shape('path', { d: path, class: 'kc-chart__line' })
    if (alternate) stroke.setAttribute('stroke-dasharray', '7 4')
    group.prepend(stroke)
    svg.append(group)
  }
}

export class KcLineChart extends Plot<ChartItem> {
  // Delay concatenation so graph-only imports can omit the comparison controls.
  static get styles() {
    return styles + lineStyles
  }
  static upgradeProperties = ['items', 'series']
  protected kind = 'line' as const
  private lines: readonly ChartSeries[] = []
  private muted = new Set<string>()

  get series() {
    return this.lines
  }
  set series(value: readonly ChartSeries[]) {
    this.lines = Array.isArray(value) ? value : []
    const labels = new Set(this.lines.map((line) => line?.label))
    for (const label of this.muted) if (!labels.has(label)) this.muted.delete(label)
    this.refresh()
  }

  protected plot(figure: HTMLElement, items: ChartItem[]) {
    if (!this.series.length) return super.plot(figure, items)
    const unit = this.attr('unit').trim()
    // Match by observation label so a missing reading never shifts later samples.
    const columns = new Map<string, Readings>()
    const samples = new Set<string>()
    const values: number[] = []
    for (const line of this.series) {
      if (
        typeof line?.label !== 'string' ||
        !line.label.trim() ||
        columns.has(line.label) ||
        !Array.isArray(line.items)
      )
        continue
      const column = new Map<string, number | null>()
      for (const item of line.items) {
        if (typeof item?.label !== 'string' || !item.label.trim() || column.has(item.label))
          continue
        const value = Number.isFinite(item.value) ? item.value : null
        column.set(item.label, value)
        if (value !== null) values.push(value)
        samples.add(item.label)
      }
      columns.set(line.label, column)
    }
    if (!samples.size) return
    const labels = Array.from(samples)
    if (values.length) {
      // Keep both scales stable while a line is hidden.
      const { min, max } = extent(values)
      const svg = drawing(320, 136)
      grid(svg, min, max)
      const legend = el('div', 'kc-chart__legend')
      legend.setAttribute('role', 'group')
      legend.setAttribute('aria-label', 'Visible series')
      for (const [label, column] of columns) {
        const alternate = legend.childElementCount % 2 === 1
        const visible = !this.muted.has(label)
        const button = el(
          'button',
          'kc-button kc-button--secondary kc-button--sm',
          el('span'),
          label,
        )
        button.type = 'button'
        button.value = label
        button.setAttribute('aria-pressed', String(visible))
        button.onclick = () => {
          if (visible) this.muted.add(label)
          else this.muted.delete(label)
          this.refresh()
        }
        legend.append(button)
        if (!visible) continue
        drawSeries(svg, label, column, labels, unit, min, max, alternate)
      }
      figure.append(
        legend,
        axes(svg, min, max, unit, labels[0], labels.length > 1 ? labels.at(-1) : undefined),
      )
      if (!svg.querySelector('g')) figure.append(el('p', '', 'No visible samples'))
    }
    figure.append(
      this.details('View data', seriesTable(this.attr('label'), columns, labels, unit)),
    )
  }
}
export class KcAreaChart extends Plot<ChartItem> {
  protected kind = 'area' as const
}
export class KcSparkline extends Plot<ChartItem> {
  protected kind = 'spark' as const
}
export class KcScatterChart extends Plot<ScatterChartItem> {
  static observedAttributes = ['label', 'tone', 'unit', 'x-unit']
  protected kind = 'scatter' as const
}

abstract class Portions extends Series<ChartItem> {
  protected abstract hollow: boolean

  protected plot(figure: HTMLElement, items: ChartItem[]) {
    const slices = items.filter((item) => Number.isFinite(item.value) && item.value >= 0)
    if (!slices.length) return
    const unit = this.attr('unit').trim()
    // Only ratios matter here. Summing unscaled amounts could produce Infinity.
    const largest = extent(slices.map((item) => item.value)).max || 1
    const total = slices.reduce((sum, item) => sum + item.value / largest, 0)
    const chart = drawing(204, 204)
    const legend = el('dl')
    const radius = this.hollow ? 76 : 50
    const ring = { cx: 102, cy: 102, r: radius, 'stroke-width': (100 - radius) * 2, fill: 'none' }
    chart.append(shape('circle', { ...ring, stroke: 'var(--kc-soft)' }))
    const colors = ['tone', 'gold-ink', 'clay', 'ink', 'muted', 'edge']
    let offset = 0
    for (const [i, item] of slices.entries()) {
      const share = total ? item.value / largest / total : 0
      const color = 'var(--kc-' + colors[i % colors.length] + ')'
      const row = description(item.label, amount(item.value, unit))
      const number = el('span', '', String(i + 1))
      number.style.borderColor = color
      row.firstElementChild!.prepend(number)
      legend.append(row)
      if (!share) continue
      const slice = shape('circle', {
        ...ring,
        pathLength: 1,
        stroke: color,
        'stroke-dasharray': share + ' 1',
        'stroke-dashoffset': -offset,
        transform: 'rotate(-90 102 102)',
      })
      chart.append(slice)
      // Link larger sectors to the legend by number as well as color.
      if (share >= 0.08) {
        const angle = 2 * Math.PI * (offset + share / 2)
        const x = 102 + (this.hollow ? 76 : 63) * Math.sin(angle)
        const y = 102 - (this.hollow ? 76 : 63) * Math.cos(angle)
        const label = shape('text', {
          x,
          y: y + 5,
          'text-anchor': 'middle',
          fill: 'var(--kc-ink)',
        })
        label.textContent = String(i + 1)
        chart.append(shape('circle', { cx: x, cy: y, r: 12, fill: 'var(--kc-paper)' }), label)
      }
      offset += share
    }
    figure.append(el('div', 'kc-chart__parts', chart, legend))
  }
}

export class KcPieChart extends Portions {
  protected hollow = false
}
export class KcDonutChart extends Portions {
  protected hollow = true
}

export class KcGauge extends Chart {
  static observedAttributes = ['label', 'tone', 'unit', 'value', 'min', 'max']
  static upgradeProperties = ['value', 'min', 'max']

  private read(key: string, fallback: number) {
    const raw = this.attr(key).trim()
    return raw && Number.isFinite(Number(raw)) ? Number(raw) : fallback
  }
  private write(key: string, value: number) {
    if (Number.isFinite(value)) this.setAttribute(key, String(value))
    else this.removeAttribute(key)
  }
  get min() {
    const min = this.read('min', 0)
    return min < this.read('max', 100) ? min : 0
  }
  set min(value: number) {
    this.write('min', value)
  }
  get max() {
    const max = this.read('max', 100)
    return max > this.read('min', 0) ? max : 100
  }
  set max(value: number) {
    this.write('max', value)
  }
  get value() {
    return Math.min(this.max, Math.max(this.min, this.read('value', 0)))
  }
  set value(value: number) {
    this.write('value', value)
  }

  protected render() {
    const { min, max, value } = this
    const figure = this.figure()
    const progress = position(value, min, max)
    const svg = drawing(224, 122)
    const arc = {
      d: 'M16 108A96 96 0 0 1 208 108',
      fill: 'none',
      'stroke-width': 18,
      'stroke-linecap': 'round',
    }
    svg.append(shape('path', { ...arc, stroke: 'var(--kc-line)' }))
    if (progress)
      svg.append(
        shape('path', {
          ...arc,
          stroke: 'currentColor',
          pathLength: 1,
          'stroke-dasharray': progress + ' 1',
        }),
      )
    for (let n = 0; n <= 10; n++) {
      svg.append(
        shape('path', {
          d: n % 5 ? 'M34 108h4' : 'M34 108h10',
          stroke: 'var(--kc-muted)',
          transform: `rotate(${n * 18} 112 108)`,
        }),
      )
    }
    svg.append(
      shape('path', {
        d: 'M46 108L113 103V113Z',
        fill: 'var(--kc-ink)',
        transform: `rotate(${progress * 180} 112 108)`,
      }),
      shape('path', {
        d: 'M102 108L112 98L122 108L112 118Z',
        fill: 'var(--kc-gold)',
        stroke: 'var(--kc-gold-ink)',
        'stroke-width': 2,
      }),
    )
    const text = amount(value, this.attr('unit').trim())
    const readout = el(
      'div',
      'kc-chart__reading',
      el('span', '', amount(min, '')),
      el('strong', '', text),
      el('span', '', amount(max, '')),
    )
    const meter = el('div', 'kc-chart__gauge', svg, readout)
    meter.setAttribute('role', 'meter')
    meter.setAttribute('aria-label', this.attr('label').trim() || 'Gauge')
    meter.setAttribute('aria-valuemin', String(min))
    meter.setAttribute('aria-valuemax', String(max))
    meter.setAttribute('aria-valuenow', String(value))
    meter.setAttribute('aria-valuetext', text)
    figure.append(meter)
    this.root.replaceChildren(figure)
  }
}

export class KcGraph extends Series<GraphNode> {
  static observedAttributes = ['label', 'value']
  static upgradeProperties = ['items', 'value']
  private highlight?: () => void

  get value() {
    return this.attr('value')
  }
  set value(value: string) {
    this.setAttribute('value', typeof value === 'string' ? value : '')
  }

  attributeChangedCallback(name: string, before: string | null, after: string | null) {
    if (name === 'value') this.highlight?.()
    else super.attributeChangedCallback(name, before, after)
  }

  protected plot(figure: HTMLElement, items: GraphNode[]) {
    this.highlight = undefined
    const index = new Map<string, number>()
    const nodes: GraphNode[] = []
    for (const node of items) {
      if (typeof node.value !== 'string' || !node.value.trim() || index.has(node.value)) continue
      index.set(node.value, nodes.length)
      nodes.push(node)
    }
    if (!nodes.length) return

    // Two columns leave a routing channel between the native node buttons.
    const svg = drawing(100, Math.ceil(nodes.length / 2) * 50)
    svg.setAttribute('preserveAspectRatio', 'none')
    const stage = el('div', 'kc-chart__network', svg)
    const neighbors = nodes.map(() => new Set<number>())
    const edges: [number, number, SVGPathElement][] = []
    for (const [a, node] of nodes.entries()) {
      if (!Array.isArray(node.links)) continue
      for (const link of node.links) {
        const b = index.get(link)
        if (b === undefined || a === b || neighbors[a].has(b)) continue
        neighbors[a].add(b)
        neighbors[b].add(a)
        const x = a % 2 ? 66 : 34,
          end = b % 2 ? 66 : 34
        const y = 25 + Math.floor(a / 2) * 50,
          bottom = 25 + Math.floor(b / 2) * 50
        const reach = x === end ? 17 : 13
        const path = shape('path', {
          d: `M${x} ${y}C${x < 50 ? x + reach : x - reach} ${y} ${end < 50 ? end + reach : end - reach} ${bottom} ${end} ${bottom}`,
          'vector-effect': 'non-scaling-stroke',
        })
        svg.append(path)
        edges.push([a, b, path])
      }
    }
    const data = el('dl')
    const controls = nodes.map(({ label, value }, i) => {
      const connected = Array.from(neighbors[i], (n) => nodes[n].label).join(', ')
      data.append(description(label, connected || 'None'))
      // A closed details element hides its descendants from accessible description lookup.
      const links = el('span', '', connected ? 'Connected to ' + connected : 'No connections')
      links.id = 'links-' + i
      links.hidden = true
      const button = el('button', '', label)
      button.type = 'button'
      button.value = value
      button.title = label
      button.setAttribute('aria-describedby', links.id)
      button.onclick = () => {
        this.value = this.value === value ? '' : value
        this.emit('kc-change', this.value)
      }
      stage.append(button, links)
      return button
    })
    this.highlight = () => {
      const selected = index.get(this.value)
      controls.forEach((button, i) => {
        button.setAttribute('aria-pressed', String(selected === i))
        button.classList.toggle('connected', selected !== undefined && neighbors[i].has(selected))
      })
      for (const [a, b, line] of edges)
        line.classList.toggle('connected', selected === a || selected === b)
    }
    this.highlight()
    figure.append(stage, this.details('Connections', data))
  }
}
