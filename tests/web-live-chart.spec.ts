import { mount } from '@vue/test-utils'
import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import LiveChart from '../stories/ui/LiveChart.vue'
import { defineLineChart, type ChartSeries } from '../web/plus'

const readings: readonly ChartSeries[] = [
  {
    label: 'Batik',
    items: [
      { label: 'Monday', value: -3 },
      { label: 'Tuesday', value: null },
      { label: 'Wednesday', value: 3 },
    ],
  },
  {
    label: 'Weaving',
    items: [
      { label: 'Wednesday', value: 0 },
      { label: 'Monday', value: 1 },
    ],
  },
]
const early = document.createElement('kc-line-chart')
early.series = readings

beforeAll(defineLineChart)
afterEach(() => {
  document.body.replaceChildren()
  vi.useRealTimers()
})

function chart() {
  const host = document.createElement('kc-line-chart')
  host.setAttribute('label', 'Bookings')
  host.setAttribute('unit', 'seats')
  host.series = readings
  document.body.append(host)
  return host
}

it('upgrades series independently and returns to the original items when series are cleared', () => {
  document.body.append(early)
  expect(customElements.get('kc-chat')).toBeUndefined()
  expect(customElements.get('kc-area-chart')).toBeUndefined()
  expect(Object.hasOwn(early, 'series')).toBe(false)
  expect(early.series).toEqual(readings)
  const root = early.shadowRoot!
  early.items = [{ label: 'Other', value: 8 }]
  expect(root.querySelector('table')).toBeTruthy()
  early.series = []
  expect(root.querySelector('table')).toBeNull()
  expect(root.querySelector('dt')!.textContent).toBe('Other')
})

it('aligns by label, breaks both missing lines and retains signed values and units in the table', () => {
  const root = chart().shadowRoot!
  const paths = root.querySelectorAll('.kc-chart__line')
  expect(paths).toHaveLength(2)
  expect(paths[0].getAttribute('d')).toBe('M8 128M312 8')
  expect(paths[1].getAttribute('d')).toBe('M8 48M312 68')
  expect(paths[1].getAttribute('stroke-dasharray')).toBeTruthy()
  expect(root.querySelectorAll('circle.kc-chart__point')).toHaveLength(2)
  expect(root.querySelectorAll('path.kc-chart__point')).toHaveLength(2)
  expect(root.querySelector('svg')!.getAttribute('aria-hidden')).toBe('true')
  expect(root.querySelector('table')!.getAttribute('aria-label')).toBe('Bookings')
  expect(root.querySelectorAll('th[scope=row]')).toHaveLength(3)
  expect(root.querySelectorAll('th[scope=col]')).toHaveLength(3)
  expect(
    Array.from(root.querySelectorAll('tr'), (row) =>
      Array.from(row.cells, (cell) => cell.textContent),
    ),
  ).toEqual([
    ['Sample', 'Batik', 'Weaving'],
    ['Monday', '-3 seats', '1 seats'],
    ['Tuesday', 'No sample', 'No sample'],
    ['Wednesday', '3 seats', '0 seats'],
  ])
})

it('keeps visibility, scale, disclosure and legend focus through live updates and reordering', () => {
  const host = chart()
  const root = host.shadowRoot!
  const button = () => root.querySelector<HTMLButtonElement>('button[value=Batik]')!
  root.querySelector('details')!.open = true
  button().focus()
  button().click()
  expect(button().getAttribute('aria-pressed')).toBe('false')
  expect(root.activeElement).toBe(button())
  expect(root.querySelectorAll('.kc-chart__line')).toHaveLength(1)
  expect(root.querySelector('.kc-chart__axis')!.textContent).toContain('-3 seats')
  host.series = [
    readings[1],
    {
      label: 'Batik',
      items: [
        { label: 'Wednesday', value: 7 },
        { label: 'Thursday', value: 8 },
      ],
    },
  ]
  expect(root.activeElement).toBe(button())
  expect(root.querySelector('details')!.open).toBe(true)
  expect(root.querySelector('table')!.textContent).toContain('8 seats')
  expect(button().getAttribute('aria-pressed')).toBe('false')
  root.querySelector<HTMLButtonElement>('button[value=Weaving]')!.click()
  expect(root.querySelector('p')!.textContent).toBe('No visible samples')
  button().click()
  expect(button().getAttribute('aria-pressed')).toBe('true')
  expect(root.querySelector('.kc-chart__line')!.getAttribute('d')).toContain('M')
})

it('handles malformed, missing and extreme samples without interpreting markup', () => {
  const host = chart()
  const root = host.shadowRoot!
  Reflect.set(host, 'series', [
    null,
    { label: ' ', items: [] },
    {
      label: '<em>Tea</em>',
      items: [
        null,
        { label: '<b>Monday</b>', value: Infinity },
        { label: '<b>Monday</b>', value: 2 },
      ],
    },
  ])
  expect(root.querySelector('em,b,svg')).toBeNull()
  expect(root.querySelector('td')!.textContent).toBe('No sample')
  expect(root.querySelector('p')!.textContent).toBe('No data')
  host.series = [
    {
      label: 'Large',
      items: [
        { label: 'A', value: -Number.MAX_VALUE },
        { label: 'B', value: Number.MAX_VALUE },
      ],
    },
  ]
  expect(root.querySelector('.kc-chart__line')!.getAttribute('d')).toBe('M8 128L312 8')
})

it('updates the example on request and cancels timers when the reader leaves', async () => {
  vi.useFakeTimers()
  const demo = mount(LiveChart, { attachTo: document.body })
  const root = demo.get('kc-line-chart').element.shadowRoot!
  const [play, correct, reset] = demo.findAll('button')
  await correct.trigger('click')
  expect(root.querySelector('table')!.textContent).not.toContain('No sample')
  await play.trigger('click')
  await vi.advanceTimersByTimeAsync(2400)
  expect(root.querySelector('table')!.textContent).toContain('Friday')
  await play.trigger('click')
  await vi.advanceTimersByTimeAsync(2400)
  expect(root.querySelector('table')!.textContent).not.toContain('Saturday')
  await reset.trigger('click')
  expect(root.querySelector('table')!.textContent).toContain('No sample')
  await play.trigger('click')
  demo.unmount()
  expect(vi.getTimerCount()).toBe(0)
})
