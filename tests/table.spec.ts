import { mount } from '@vue/test-utils'
import { h } from 'vue'
import { describe, expect, it } from 'vitest'
import KcDataTable from '../components/widget/KcDataTable.vue'

const props = {
  caption: 'Daily observations',
  columns: [
    { key: 'site', label: 'Location', sortable: true },
    { key: 'wind', label: 'Wind', sortable: true, align: 'end' },
    { key: 'code', label: 'Code' },
  ],
  rows: [
    { code: 'A', site: 'Point 12', wind: 12.5 },
    { code: 'B', site: 'Bay', wind: null },
    { code: 'C', site: 'Point 2', wind: 3 },
    { code: 'D', site: 'Cove', wind: 3 },
  ],
  rowKey: 'code',
} as const

describe('KcDataTable', () => {
  it('labels the keyboard-scrollable region and exposes only sortable headers as buttons', () => {
    const table = mount(KcDataTable, { props })
    const caption = table.get('caption')
    expect(caption.text()).toBe(props.caption)
    expect(table.attributes('aria-labelledby')).toBe(caption.attributes('id'))
    expect(table.attributes('tabindex')).toBe('0')
    expect(table.findAll('th[scope=col]')).toHaveLength(3)
    expect(table.findAll('button[type=button]')).toHaveLength(2)
    expect(table.find('[aria-sort]').exists()).toBe(false)
  })

  it('cycles stable numeric order, leaves gaps last and returns to the untouched input', async () => {
    const table = mount(KcDataTable, { props })
    const codes = () => table.findAll('tbody tr td:last-child').map((cell) => cell.text())
    const wind = table.findAll('button')[1]
    await wind.trigger('click')
    expect(codes()).toEqual(['C', 'D', 'A', 'B'])
    expect(table.get('[aria-sort=ascending]').text()).toBe('Wind')
    await wind.trigger('click')
    expect(codes()).toEqual(['A', 'C', 'D', 'B'])
    expect(table.get('[aria-sort=descending]').text()).toBe('Wind')
    await wind.trigger('click')
    expect(codes()).toEqual(['A', 'B', 'C', 'D'])
    expect(props.rows.map((row) => row.code)).toEqual(['A', 'B', 'C', 'D'])
    expect(table.find('[aria-sort]').exists()).toBe(false)
    expect(table.emitted('update:sort')).toEqual([
      [{ key: 'wind', direction: 'asc' }],
      [{ key: 'wind', direction: 'desc' }],
      [null],
    ])
  })

  it('sorts strings naturally and accepts external sort changes', async () => {
    const table = mount(KcDataTable, {
      props: { ...props, sort: { key: 'site', direction: 'asc' } },
    })
    expect(table.findAll('tbody td:first-child').map((cell) => cell.text())).toEqual([
      'Bay',
      'Cove',
      'Point 2',
      'Point 12',
    ])
    await table.setProps({ sort: { key: 'wind', direction: 'desc' } })
    expect(table.findAll('[aria-sort]')).toHaveLength(1)
    expect(table.get('[aria-sort]').text()).toBe('Wind')
    await table.setProps({ sort: { key: 'code', direction: 'asc' } })
    expect(table.find('[aria-sort]').exists()).toBe(false)
  })

  it('orders mixed values consistently and switches to a new column in ascending order', async () => {
    const table = mount(KcDataTable, {
      props: {
        ...props,
        rows: [{ wind: -2 }, { wind: 'Light' }, { wind: -12 }, { wind: 'Breezy' }],
      },
    })
    const [site, wind] = table.findAll('button')
    await wind.trigger('click')
    expect(table.findAll('tbody td:nth-child(2)').map((cell) => cell.text())).toEqual([
      '-12',
      '-2',
      'Breezy',
      'Light',
    ])
    await wind.trigger('click')
    expect(wind.attributes('title')).toBe('Restore original order')
    await site.trigger('click')
    expect(table.get('[aria-sort=ascending]').text()).toBe('Location')
    expect(table.findAll('[aria-sort]')).toHaveLength(1)
  })

  it('passes row and cell data to named slots and handles missing values', () => {
    const table = mount(KcDataTable, {
      props,
      slots: {
        'cell-site': ({ row, value }) => h('strong', `${row.code} / ${value}`),
      },
    })
    expect(table.get('strong').text()).toBe('A / Point 12')
    expect(table.findAll('tbody tr')[1].findAll('td')[1].text()).toBe('—')
  })

  it('uses a full-width empty state with optional custom content', () => {
    const empty = { ...props, rows: [], emptyText: 'No readings' }
    const table = mount(KcDataTable, { props: empty })
    expect(table.get('tbody td').attributes('colspan')).toBe('3')
    expect(table.get('tbody td').text()).toBe('No readings')
    const custom = mount(KcDataTable, { props: empty, slots: { empty: () => 'Try another day' } })
    expect(custom.get('tbody td').text()).toBe('Try another day')
  })
})
