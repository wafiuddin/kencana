import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import {
  KcAreaChart,
  KcDonutChart,
  KcGauge,
  KcGraph,
  KcLineChart,
  KcPieChart,
  KcScatterChart,
  KcSparkline,
} from '../web/charts'

const constructors = {
  'kc-area-chart': KcAreaChart,
  'kc-donut-chart': KcDonutChart,
  'kc-gauge': KcGauge,
  'kc-graph': KcGraph,
  'kc-line-chart': KcLineChart,
  'kc-pie-chart': KcPieChart,
  'kc-scatter-chart': KcScatterChart,
  'kc-sparkline': KcSparkline,
}

beforeAll(() => {
  for (const [tag, ctor] of Object.entries(constructors))
    if (!customElements.get(tag)) customElements.define(tag, ctor)
})
afterEach(() => document.body.replaceChildren())

function mount(chart: HTMLElement) {
  document.body.append(chart)
  return chart.shadowRoot!
}

it('shows meaningful empty states for malformed and missing series', () => {
  for (const ctor of Object.values(constructors)) {
    const chart = new ctor()
    if (!('items' in chart)) continue
    const root = mount(chart)
    for (const items of [
      null,
      {},
      false,
      [null, { label: 2 }, { label: ' ', value: 1 }, { label: 'One', value: Infinity }],
    ]) {
      chart.items = items as never
      expect(root.querySelector('figure')?.textContent).toBe('No data')
      expect(root.querySelector('svg')).toBeNull()
    }
  }
})

it('plots valid observations in order and keeps the complete text alternative available', () => {
  const line = new KcLineChart()
  line.setAttribute('label', 'Flora')
  line.setAttribute('unit', 'cm')
  line.setAttribute('tone', 'good')
  line.items = [
    { label: 'Jan', value: NaN },
    { label: 'Feb', value: 12.5 },
    { label: 'Mar', value: Infinity },
    { label: 'Apr', value: 0 },
  ]
  const root = mount(line)
  expect(root.querySelector('figcaption')?.textContent).toBe('Flora')
  expect(root.querySelector('figure')?.classList.contains('kc-tone--good')).toBe(true)
  expect(root.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true')
  expect(root.querySelector('.kc-chart__line')?.getAttribute('d')).toBe('M8 8L312 128')
  expect(Array.from(root.querySelectorAll('dt'), (n) => n.textContent)).toEqual(['Feb', 'Apr'])
  expect(Array.from(root.querySelectorAll('dd'), (n) => n.textContent)).toEqual([
    '12.5 cm',
    '0 cm',
  ])
  expect(root.querySelector('.kc-chart__ends')?.textContent).toBe('FebApr')
  root.querySelector('details')!.open = true
  line.items = [{ label: '<b>Only</b>', value: -2 }]
  expect(root.querySelector('details')?.open).toBe(true)
  expect(root.querySelector('b')).toBeNull()
  expect(root.querySelector('dt')?.textContent).toBe('<b>Only</b>')
  expect(root.querySelector('circle')?.getAttribute('cx')).toBe('160')
  expect(root.querySelector('circle')?.getAttribute('cy')).toBe('68')
  expect(root.querySelector('.kc-chart__line')).toBeNull()
})

it.each([KcLineChart, KcAreaChart, KcSparkline, KcScatterChart])(
  'keeps the data disclosure open and focused during updates to %s',
  (ctor) => {
    const chart = new ctor()
    const point = { label: 'Start', value: 12, x: 1 }
    chart.items = [point]
    const root = mount(chart)
    const summary = root.querySelector('summary')!
    summary.focus()
    summary.click()
    chart.items = [point, { ...point, label: 'End', value: 20, x: 2 }]
    expect(root.activeElement).toBe(root.querySelector('summary'))
    expect(root.querySelector('details')?.open).toBe(true)
    chart.setAttribute('unit', 'm')
    expect(root.activeElement).toBe(root.querySelector('summary'))
    const outside = document.createElement('button')
    document.body.append(outside)
    outside.focus()
    chart.items = []
    chart.items = [point]
    expect(document.activeElement).toBe(outside)
    expect(root.querySelector('details')?.open).toBe(true)
    root.querySelector('summary')!.click()
    chart.items = [point]
    expect(root.querySelector('details')?.open).toBe(false)
  },
)

it('formats fractional values with the same locale as integers without rounding small values to zero', () => {
  const chart = new KcLineChart()
  chart.items = [
    { label: 'First', value: 1200.5 },
    { label: 'Second', value: 0.0000234 },
  ]
  const root = mount(chart)
  expect(root.textContent).toContain((1200.5).toLocaleString())
  expect(root.textContent).toContain(
    (0.0000234).toLocaleString(undefined, { maximumSignificantDigits: 17 }),
  )
})

it('closes the area on the zero line, including negative and extreme finite values', () => {
  const area = new KcAreaChart()
  const root = mount(area)
  for (const [first, last, baseline] of [
    [2, 6, 128],
    [-5, -3, 8],
    [-Number.MAX_VALUE, Number.MAX_VALUE, 68],
    [0, 0, 68],
  ]) {
    area.items = [
      { label: 'Start', value: first },
      { label: 'End', value: last },
    ]
    const d = root.querySelector('path[fill=currentColor]')?.getAttribute('d')
    expect(d).toContain('V' + baseline + 'H8Z')
    expect(d).not.toMatch(/NaN|Infinity/)
  }
})

it('keeps sparklines compact with a latest reading and a full data list', () => {
  const spark = new KcSparkline()
  spark.items = Array.from({ length: 100 }, (_, i) => ({ label: 'Day ' + i, value: i }))
  const root = mount(spark)
  expect(root.querySelector('strong')?.textContent).toBe('99')
  expect(root.querySelectorAll('circle')).toHaveLength(1)
  expect(root.querySelectorAll('dd')).toHaveLength(100)
})

it('scales scatter coordinates independently, preserving point labels and units', () => {
  const scatter = new KcScatterChart()
  scatter.setAttribute('x-unit', 's')
  scatter.setAttribute('unit', 'm')
  scatter.items = [
    { label: 'One', x: 4, value: -2 },
    { label: 'Two', x: -1, value: 2 },
    { label: 'Invalid', x: NaN, value: 0 },
  ]
  const root = mount(scatter)
  expect(root.querySelectorAll('circle')).toHaveLength(2)
  expect(root.querySelector('circle')?.getAttribute('cx')).toBe('312')
  expect(root.querySelector('circle')?.getAttribute('cy')).toBe('128')
  expect(root.querySelector('.kc-chart__ends')?.textContent).toBe('-1 s4 s')
  expect(root.querySelector('dd')?.textContent).toBe('4 s · -2 m')
  expect(root.querySelector('.kc-chart__line')).toBeNull()
  scatter.items = [{ label: 'Bad', value: 5, x: '12' }] as never
  expect(root.querySelector('svg')).toBeNull()
})

it.each([KcPieChart, KcDonutChart])(
  'renders numbered portions and reports zeros without drawing phantom arcs in %s',
  (ctor) => {
    const chart = new ctor()
    chart.items = [
      { label: 'Large', value: Number.MAX_VALUE },
      { label: 'Small', value: Number.MAX_VALUE / 2 },
      { label: 'Zero', value: 0 },
      { label: 'Debt', value: -1 },
    ]
    const root = mount(chart)
    const arcs = root.querySelectorAll('circle[stroke-dasharray]')
    expect(arcs).toHaveLength(2)
    expect(parseFloat(arcs[0].getAttribute('stroke-dasharray')!)).toBeCloseTo(2 / 3)
    expect(Number(arcs[1].getAttribute('stroke-dashoffset'))).toBeCloseTo(-2 / 3)
    expect(root.querySelectorAll('text')).toHaveLength(2)
    expect(root.querySelectorAll('dt')).toHaveLength(3)
    expect(root.querySelector('dl')?.textContent).not.toContain('Debt')
    chart.items = [{ label: 'Zero', value: 0 }]
    expect(root.querySelector('dd')?.textContent).toBe('0')
    expect(root.querySelector('circle[stroke-dasharray]')).toBeNull()
  },
)

it('bounds the gauge and exposes its numeric reading and units to assistive technology', () => {
  const gauge = new KcGauge()
  gauge.setAttribute('label', 'Reservoir')
  gauge.setAttribute('unit', 'm')
  gauge.min = -10
  gauge.max = 10
  gauge.value = -5
  const root = mount(gauge)
  const meter = () => root.querySelector('[role=meter]')!
  expect(meter().getAttribute('aria-label')).toBe('Reservoir')
  expect(meter().getAttribute('aria-valuemin')).toBe('-10')
  expect(meter().getAttribute('aria-valuemax')).toBe('10')
  expect(meter().getAttribute('aria-valuenow')).toBe('-5')
  expect(meter().getAttribute('aria-valuetext')).toBe('-5 m')
  expect(root.querySelector('[stroke-dasharray]')?.getAttribute('stroke-dasharray')).toBe(
    '0.25 1',
  )
  gauge.value = 15
  expect(gauge.value).toBe(10)
  gauge.value = -20
  expect(gauge.value).toBe(-10)
  gauge.min = 20
  expect([gauge.min, gauge.max, gauge.value]).toEqual([0, 100, 0])
  gauge.value = Symbol() as never
  gauge.setAttribute('max', 'Infinity')
  expect(meter().outerHTML).not.toMatch(/NaN|Infinity/)
})

it('deduplicates undirected edges, labels connections and highlights neighbors without losing focus', () => {
  const graph = new KcGraph()
  graph.items = [
    { label: 'Reed', value: 'a', links: ['a', 'b', 'b', 'missing'] },
    { label: 'Grass', value: 'b', links: ['a', 'c'] },
    { label: 'River', value: 'c' },
    { label: 'Duplicate', value: 'b' },
    { label: 'Island', value: 'd' },
  ]
  graph.value = 'a'
  const root = mount(graph)
  const changes = vi.fn()
  graph.addEventListener('kc-change', changes)
  const buttons = root.querySelectorAll('button')
  expect(buttons).toHaveLength(4)
  expect(root.querySelectorAll('path')).toHaveLength(2)
  expect(root.querySelectorAll('path.connected')).toHaveLength(1)
  expect(buttons[0].getAttribute('aria-pressed')).toBe('true')
  const links = (i: number) => root.getElementById(buttons[i].getAttribute('aria-describedby')!)!
  expect(root.querySelector('details')?.open).toBe(false)
  expect(links(1).closest('details')).toBeNull()
  expect(links(1).textContent).toBe('Connected to Reed, River')
  expect(links(3).textContent).toBe('No connections')
  expect(root.querySelector('dl > div:last-child dd')?.textContent).toBe('None')
  graph.value = 'c'
  expect(changes).not.toHaveBeenCalled()
  buttons[1].focus()
  buttons[1].click()
  expect(graph.value).toBe('b')
  expect(root.activeElement).toBe(buttons[1])
  expect(root.querySelectorAll('button.connected')).toHaveLength(2)
  expect(root.querySelectorAll('path.connected')).toHaveLength(2)
  expect(changes.mock.calls[0][0]).toMatchObject({ detail: 'b', bubbles: true, composed: true })
  buttons[1].click()
  expect(changes.mock.calls[1][0].detail).toBe('')
  expect(root.querySelectorAll('.connected')).toHaveLength(0)
  graph.items = [{ label: 'Only', value: 'a', links: 10 }] as never
  expect(root.querySelectorAll('button')).toHaveLength(1)
  expect(root.querySelector('path')).toBeNull()
})

it('keeps keyboard focus by node value through reordering and falls back to Connections on removal', () => {
  const graph = new KcGraph()
  const first = { label: 'Workshop', value: 'room 1' }
  const second = { label: 'Workshop', value: 'room "2"' }
  graph.items = [first, second]
  const root = mount(graph)
  root.querySelector('summary')!.click()
  root.querySelectorAll('button')[1].focus()
  graph.items = [{ ...second, label: 'Gallery' }, first]
  expect(root.activeElement?.textContent).toBe('Gallery')
  expect(root.querySelector('details')?.open).toBe(true)
  graph.items = [first]
  expect(root.activeElement).toBe(root.querySelector('summary'))
  expect(root.querySelector('details')?.open).toBe(true)
})
