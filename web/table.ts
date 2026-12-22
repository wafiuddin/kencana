import type { KcColumn, KcRow, KcSort } from '../types/table.js'
import { activeSort, direction, nextSort, orderedRows } from '../utils/table.js'
import { KcElement, el, icon } from './base.js'

export class KcDataTable extends KcElement {
  static observedAttributes = ['caption', 'row-key', 'empty-text']
  static upgradeProperties = ['columns', 'rows', 'sort']

  private fields: readonly KcColumn[] = []
  private records: readonly KcRow[] = []
  private order: KcSort = null
  private readonly captionNode = el('caption', 'kc-table__caption')
  private readonly headings = el('tr')
  private readonly body = el('tbody')

  get columns() {
    return this.fields
  }
  set columns(columns: readonly KcColumn[]) {
    const focused = this.root.activeElement
    this.fields = columns ?? []
    this.headings.replaceChildren(...this.columns.map((column) => this.heading(column)))
    this.refresh()
    if (focused instanceof HTMLButtonElement) {
      const buttons = Array.from(this.headings.querySelectorAll('button'))
      buttons.find((button) => button.value === focused.value)?.focus({ preventScroll: true })
    }
  }
  get rows() {
    return this.records
  }
  set rows(rows: readonly KcRow[]) {
    this.records = rows ?? []
    this.refresh()
  }
  get sort() {
    return this.order
  }
  set sort(order: KcSort) {
    this.order = order
    this.refresh()
  }

  private heading(column: KcColumn) {
    const cell = el('th', 'kc-table__heading')
    cell.scope = 'col'
    cell.classList.toggle('kc-table__end', column.align === 'end')
    if (column.sortable) {
      const button = el('button', 'kc-table__order', column.label)
      button.type = 'button'
      button.value = column.key
      button.onclick = () => {
        this.sort = nextSort(activeSort(this.columns, this.sort), column.key)
        this.emit('kc-change', this.sort)
      }
      cell.append(button)
    } else cell.textContent = column.label
    return cell
  }

  protected render() {
    if (!this.root.contains(this.body)) {
      this.captionNode.id = 'caption'
      const grid = el(
        'table',
        'kc-table__grid',
        this.captionNode,
        el('thead', '', this.headings),
        this.body,
      )
      const region = el('div', 'kc-table', grid)
      region.setAttribute('role', 'region')
      region.setAttribute('aria-labelledby', this.captionNode.id)
      region.tabIndex = 0
      this.root.append(region)
    }
    this.captionNode.textContent = this.attr('caption')
    const sort = activeSort(this.columns, this.sort)
    this.updateHeadings(sort)

    const rows = orderedRows(this.rows, this.attr('row-key', 'id'), sort)
    if (!rows.length) {
      const empty = el('slot', '', this.attr('empty-text', 'No results'))
      empty.name = 'empty'
      const cell = el('td', 'kc-table__empty', empty)
      cell.colSpan = Math.max(this.columns.length, 1)
      this.body.replaceChildren(el('tr', '', cell))
      return
    }
    const fragment = document.createDocumentFragment()
    for (const { row, id } of rows) {
      const tr = el('tr', 'kc-table__row')
      for (const column of this.columns) {
        const slot = el('slot', '', String(row[column.key] ?? '—'))
        slot.name = `cell-${column.key}-${id}`
        const cell = el('td', 'kc-table__cell', slot)
        cell.classList.toggle('kc-table__end', column.align === 'end')
        tr.append(cell)
      }
      fragment.append(tr)
    }
    this.body.replaceChildren(fragment)
  }

  // Preserve the sort button and the horizontal scroll position as the order changes.
  private updateHeadings(sort: KcSort) {
    for (const cell of this.headings.cells) {
      const button = cell.querySelector('button')
      if (!button) continue
      const state = direction(sort, button.value)
      if (state) cell.setAttribute('aria-sort', state)
      else cell.removeAttribute('aria-sort')
      button.title =
        state === 'descending' ? 'Restore original order' : 'Sort by ' + button.textContent
      const arrows = el('span', 'kc-table__arrows')
      arrows.setAttribute('aria-hidden', 'true')
      if (state !== 'descending') arrows.append(icon('chevron-up', 16))
      if (state !== 'ascending') arrows.append(icon('chevron-down', 16))
      button.querySelector('span')?.remove()
      button.append(arrows)
    }
  }
}
