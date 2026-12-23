import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { defineDataTable, type KcRow, type KcSort } from '../web/index.js'

beforeAll(defineDataTable)
afterEach(() => document.body.replaceChildren())

const rows = [
  { id: 8, label: 'Batik', seats: 5, secret: 'admin' },
  { id: 4, label: 'Weaving', seats: 15 },
  { id: 7, label: 'BATIK printing', seats: 1 },
]

function setup(records: readonly KcRow[] = rows) {
  const table = document.createElement('kc-data-table')
  table.setAttribute('caption', 'Workshops')
  table.columns = [
    { key: 'label', label: 'Class' },
    { key: 'seats', label: 'Seats', sortable: true },
  ]
  table.rows = records
  document.body.append(table)
  const root = table.shadowRoot!
  const boxes = () => Array.from(root.querySelectorAll<HTMLInputElement>('tbody input'))
  const all = () => root.querySelector<HTMLInputElement>('thead input')!
  return { table, root, boxes, all }
}

it('enables and removes sticky headers and selection independently', () => {
  const { table, root, boxes, all } = setup()
  expect(boxes()).toHaveLength(0)
  table.sticky = true
  expect(table.hasAttribute('sticky')).toBe(true)
  expect(root.querySelector('.kc-table--sticky')).toBeTruthy()
  table.selectable = true
  expect(all().getAttribute('aria-label')).toBe('Select all visible rows')
  expect(boxes().map((box) => box.getAttribute('aria-label'))).toEqual([
    'Select row 8',
    'Select row 4',
    'Select row 7',
  ])
  table.selectable = false
  expect(root.querySelector('input')).toBeNull()
  expect(root.querySelectorAll('th')).toHaveLength(2)
  table.removeAttribute('sticky')
  expect(root.querySelector('.kc-table--sticky')).toBeNull()
})

it('selects only visible rows, retains off-page IDs and emits snapshots only for user changes', () => {
  const { table, root, boxes, all } = setup()
  table.selectable = true
  const changed = vi.fn()
  table.addEventListener('kc-change', changed)
  const events: CustomEvent<readonly string[]>[] = []
  table.addEventListener('kc-selection', (event) =>
    events.push(event as CustomEvent<readonly string[]>),
  )
  table.selected = ['off-page', '4', '4']
  expect(table.selected).toEqual(['off-page', '4'])
  expect(all().indeterminate).toBe(true)
  expect(boxes()[1].checked).toBe(true)
  table.filter = ' BATIK '
  expect(table.getAttribute('filter')).toBe(' BATIK ')
  expect(boxes()).toHaveLength(2)
  expect(all().indeterminate).toBe(false)
  expect(all().checked).toBe(false)
  expect(events).toHaveLength(0)
  all().click()
  expect(all().checked).toBe(true)
  expect(events[0]).toMatchObject({
    bubbles: true,
    composed: true,
    detail: ['off-page', '4', '8', '7'],
  })
  boxes()[1].click()
  expect(events[0].detail).toEqual(['off-page', '4', '8', '7'])
  expect(events[1].detail).toEqual(['off-page', '4', '8'])
  expect(all().indeterminate).toBe(true)
  table.rows = [{ id: 'off-page', label: 'Batik pins' }]
  expect(all().checked).toBe(true)
  all().click()
  expect(table.selected).toEqual(['4', '8'])
  table.removeAttribute('filter')
  table.rows = rows
  expect(boxes().map((box) => box.checked)).toEqual([true, true, false])
  expect(changed).not.toHaveBeenCalled()
  root.querySelector('button')!.click()
  expect(changed).toHaveBeenCalledOnce()
  expect(events).toHaveLength(3)
  expect(boxes().map((box) => box.value)).toEqual(['7', '8', '4'])
  expect(boxes().map((box) => box.checked)).toEqual([false, true, true])
})

it('keeps keyboard focus on the same selection after edits and on the region if the row disappears', () => {
  const { table, root, boxes, all } = setup()
  table.selectable = true
  const input = boxes()[1]
  input.focus()
  input.click()
  expect(root.activeElement).toBe(input)
  table.selected = []
  expect(root.activeElement).toBe(input)
  table.sort = { key: 'seats', direction: 'asc' }
  expect(root.activeElement).toBe(boxes()[2])
  table.filter = 'Batik'
  expect(root.activeElement).toBe(root.querySelector('[role=region]'))
  all().focus()
  table.columns = [...table.columns]
  expect(root.activeElement).toBe(all())
  table.selectable = false
  expect(root.activeElement).toBe(root.querySelector('[role=region]'))
})

it('keeps keyboard focus in the table when a sortable column disappears', () => {
  const { table, root } = setup()
  root.querySelector('button')!.focus()
  table.columns = table.columns.slice(0, 1)
  expect(root.activeElement).toBe(root.querySelector('[role=region]'))
})

it('filters by column values and keeps custom row keys, cell slots and the empty slot', () => {
  const { table, root, boxes, all } = setup()
  table.setAttribute('row-key', 'label')
  table.selectable = true
  table.innerHTML =
    '<span slot="cell-label-Weaving">Weave</span><span slot="empty">Try again</span>'
  table.filter = '15'
  expect(boxes()[0].value).toBe('Weaving')
  expect(
    root.querySelector<HTMLSlotElement>('slot[name="cell-label-Weaving"]')!.assignedElements()[0]
      .textContent,
  ).toBe('Weave')
  table.filter = 'admin'
  expect(root.querySelector('td')!.colSpan).toBe(3)
  expect(
    root.querySelector<HTMLSlotElement>('slot[name=empty]')!.assignedElements()[0].textContent,
  ).toBe('Try again')
  expect(all().disabled).toBe(true)
  table.filter = ''
  expect(boxes()).toHaveLength(3)
})

it('disables ambiguous and missing IDs, even when the duplicate is filtered away', () => {
  const { table, boxes, all } = setup([
    { id: '1', label: 'First' },
    { id: 1, label: 'Second' },
    { label: 'No ID' },
    { id: ' ', label: 'Blank' },
    { id: 0, label: 'Valid' },
  ])
  table.selectable = true
  expect(boxes().map((box) => box.disabled)).toEqual([true, true, true, true, false])
  all().click()
  expect(table.selected).toEqual(['0'])
  table.filter = 'first'
  expect(boxes()[0].disabled).toBe(true)
  expect(all().disabled).toBe(true)
})

it('reports server sort intent without filtering or ordering a returned page', () => {
  const { table, root, boxes } = setup()
  table.selectable = true
  table.server = true
  expect(table.hasAttribute('server')).toBe(true)
  table.filter = 'batik'
  const changes: KcSort[] = []
  table.addEventListener('kc-change', (event) =>
    changes.push((event as CustomEvent<KcSort>).detail),
  )
  const header = root.querySelector('button')!
  header.focus()
  header.click()
  expect(header.parentElement!.getAttribute('aria-sort')).toBe('ascending')
  expect(boxes().map((box) => box.value)).toEqual(['8', '4', '7'])
  table.rows = [rows[2], rows[0], rows[1]]
  header.click()
  expect(boxes().map((box) => box.value)).toEqual(['7', '8', '4'])
  expect(root.activeElement).toBe(header)
  header.click()
  expect(changes).toEqual([
    { key: 'seats', direction: 'asc' },
    { key: 'seats', direction: 'desc' },
    null,
  ])
  table.sort = { key: 'seats', direction: 'desc' }
  table.removeAttribute('server')
  expect(boxes().map((box) => box.value)).toEqual(['8', '7'])
  expect(changes).toHaveLength(3)
})
