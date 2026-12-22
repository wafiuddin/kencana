import { afterEach, beforeAll, expect, it } from 'vitest'
import { defineKencana } from '../web/index'

const items = [
  { value: 'route', label: 'Route' },
  { value: 'weather', label: 'Weather', disabled: true },
  { value: 'notes', label: 'Notes' },
  { value: 'gear', label: 'Gear' },
]

beforeAll(defineKencana)
afterEach(() => document.body.replaceChildren())

function mount(host: HTMLElement) {
  const container = document.createElement('div')
  const changes: unknown[] = []
  container.addEventListener('kc-change', (event) => {
    if (event.composed) changes.push((event as CustomEvent).detail)
  })
  container.append(host)
  document.body.append(container)
  return { root: host.shadowRoot!, changes }
}

it('links slotted tab panels and moves focus across enabled tabs in either direction', () => {
  const tabs = document.createElement('kc-tabs')
  const notes = document.createElement('p')
  notes.slot = 'notes'
  tabs.append(notes)
  tabs.items = items
  tabs.setAttribute('label', 'Flight log')
  tabs.value = 'weather'
  const { root, changes } = mount(tabs)
  const buttons = root.querySelectorAll('button')
  const key = (index: number, key: string) =>
    buttons[index].dispatchEvent(new KeyboardEvent('keydown', { key }))
  expect(root.querySelector('[role="tablist"]')?.getAttribute('aria-label')).toBe('Flight log')
  expect(tabs.value).toBe('route')
  expect(buttons[0].tabIndex).toBe(0)
  key(0, 'ArrowRight')
  expect(root.activeElement).toBe(buttons[2])
  expect(buttons[2].getAttribute('aria-selected')).toBe('true')
  expect(buttons[0].tabIndex).toBe(-1)
  const panel = root.querySelector('[role="tabpanel"]:not([hidden])')!
  expect(panel.id).toBe(buttons[2].getAttribute('aria-controls'))
  expect(panel.getAttribute('aria-labelledby')).toBe(buttons[2].id)
  expect(panel.querySelector('slot')?.assignedElements()).toEqual([notes])
  key(2, 'End')
  key(3, 'ArrowRight')
  buttons[0].style.direction = 'rtl'
  key(0, 'ArrowRight')
  key(3, 'Home')
  expect(changes).toEqual(['notes', 'gear', 'route', 'gear', 'route'])
  tabs.items = [...items]
  expect(root.activeElement).toBe(root.querySelector('button'))
  tabs.items = []
  expect(root.querySelector('button')).toBeNull()
})

it('toggles one accordion panel at a time and respects heading level and disabled items', () => {
  const accordion = document.createElement('kc-accordion')
  accordion.items = items
  accordion.setAttribute('heading-level', '4')
  const { root, changes } = mount(accordion)
  const buttons = root.querySelectorAll('button')
  expect(buttons[0].parentElement?.localName).toBe('h4')
  buttons[1].click()
  buttons[0].click()
  buttons[2].click()
  expect(buttons[0].getAttribute('aria-expanded')).toBe('false')
  expect(buttons[2].getAttribute('aria-expanded')).toBe('true')
  expect(root.querySelectorAll('[role="region"]:not([hidden])')).toHaveLength(1)
  buttons[2].click()
  expect(root.querySelector('[role="region"]:not([hidden])')).toBeNull()
  expect(changes).toEqual(['route', 'notes', ''])
})

it('keeps paging controls bounded and focus usable when reaching the final page', () => {
  const pager = document.createElement('kc-pagination')
  pager.pages = 10000
  pager.value = 9999
  const { root, changes } = mount(pager)
  const next = () => root.querySelector<HTMLButtonElement>('[aria-label="Next page"]')!
  expect(root.querySelectorAll('button').length).toBeLessThanOrEqual(7)
  next().focus()
  next().click()
  expect(next().disabled).toBe(true)
  expect(root.activeElement).toBe(root.querySelector('[aria-current="page"]'))
  expect(pager.value).toBe(10000)
  pager.pages = 3
  expect(pager.value).toBe(3)
  pager.disabled = true
  expect(root.querySelector('button:enabled')).toBeNull()
  expect(changes).toEqual([10000])
})

it('cycles table sorting without losing focus, reordering source data or moving custom cells to another row', () => {
  const table = document.createElement('kc-data-table')
  const custom = document.createElement('strong')
  custom.slot = 'cell-title-two'
  table.append(custom)
  table.setAttribute('caption', 'Flights')
  table.setAttribute('row-key', 'key')
  table.columns = [
    { key: 'title', label: 'Title' },
    { key: 'distance', label: 'Distance', sortable: true, align: 'end' },
  ]
  const rows = [
    { key: 'one', title: 'A', distance: 30 },
    { key: 'two', title: 'B', distance: null },
    { key: 'three', title: 'C', distance: 5 },
  ]
  table.rows = rows
  const { root, changes } = mount(table)
  expect(root.querySelector('caption')?.textContent).toBe('Flights')
  const titles = () =>
    Array.from(root.querySelectorAll('td:first-child'), (cell) => cell.textContent)
  const button = root.querySelector('button')!
  button.focus()
  button.click()
  expect(titles()).toEqual(['C', 'A', 'B'])
  expect(button.parentElement?.getAttribute('aria-sort')).toBe('ascending')
  expect(
    root.querySelector<HTMLSlotElement>('tbody tr:last-child slot')?.assignedElements(),
  ).toEqual([custom])
  button.click()
  expect(titles()).toEqual(['A', 'C', 'B'])
  expect(button.parentElement?.getAttribute('aria-sort')).toBe('descending')
  button.click()
  expect(root.activeElement).toBe(button)
  expect(root.querySelector('[aria-sort]')).toBeNull()
  expect(titles()).toEqual(['A', 'B', 'C'])
  expect(rows.map((row) => row.title)).toEqual(['A', 'B', 'C'])
  table.sort = { key: 'distance', direction: 'asc' }
  expect(titles()).toEqual(['C', 'A', 'B'])
  table.rows = []
  expect(root.querySelector('td')?.colSpan).toBe(2)
  expect(root.querySelector('slot')?.name).toBe('empty')
  expect(changes).toEqual([
    { key: 'distance', direction: 'asc' },
    { key: 'distance', direction: 'desc' },
    null,
  ])
})
