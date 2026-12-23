import type { KcColumn, KcRow, KcSort } from '../types/table.js'
import { activeSort, direction, nextSort, orderedRows } from '../utils/table.js'
import { el, icon } from './base.js'
import { LabelledElement, wording } from './labels.js'

// Index fallbacks work for column slots but cannot identify records across page changes.
function selectionId(value: KcRow[string]) {
  if (typeof value === 'string' && value.trim()) return value
  if (typeof value === 'number' && Number.isFinite(value)) return String(value)
}

function countIds(rows: readonly KcRow[], key: string) {
  const counts = new Map<string, number>()
  for (const row of rows) {
    const id = selectionId(row[key])
    if (id !== undefined) counts.set(id, (counts.get(id) ?? 0) + 1)
  }
  return counts
}

export class KcDataTable extends LabelledElement {
  static observedAttributes = [
    'server',
    'caption',
    'row-key',
    'row-label-key',
    'select-row-label',
    'select-all-label',
    'sort-label',
    'restore-label',
    'empty-text',
    'filter',
    'selectable',
    'sticky',
  ]
  static upgradeProperties = [
    'server',
    'columns',
    'rows',
    'sort',
    'filter',
    'selectable',
    'sticky',
    'selected',
  ]

  #fields: readonly KcColumn[] = []
  #records: readonly KcRow[] = []
  #order: KcSort = null
  readonly #captionNode = el('caption', 'kc-table__caption')
  readonly #headings = el('tr')
  readonly #body = el('tbody')

  readonly #region = el('div', 'kc-table')
  readonly #selectAll = this.#checkbox()
  readonly #selectionHeading = el('th', 'kc-table__heading kc-table__select', this.#selectAll)
  readonly #visible = new Map<string, HTMLInputElement>()
  #selection = new Set<string>()

  constructor() {
    super()
    this.#selectionHeading.scope = 'col'
    this.#selectAll.onchange = () => {
      for (const id of this.#visible.keys()) {
        if (this.#selectAll.checked) this.#selection.add(id)
        else this.#selection.delete(id)
      }
      this.#selectionChanged()
    }
  }

  /** Leave sorting and filtering to the application that supplied this page. */
  get server() {
    return this.hasAttribute('server')
  }
  set server(value: boolean) {
    this.toggleAttribute('server', value)
  }
  get selectable() {
    return this.hasAttribute('selectable')
  }
  set selectable(value: boolean) {
    this.toggleAttribute('selectable', value)
  }
  get sticky() {
    return this.hasAttribute('sticky')
  }
  set sticky(value: boolean) {
    this.toggleAttribute('sticky', value)
  }
  get filter() {
    return this.attr('filter')
  }
  set filter(value: string) {
    this.setAttribute('filter', value ?? '')
  }
  get selected(): readonly string[] {
    return Array.from(this.#selection)
  }
  set selected(ids: readonly string[]) {
    this.#selection = new Set((ids ?? []).map(String))
    this.#syncSelection()
  }

  get columns() {
    return this.#fields
  }
  set columns(columns: readonly KcColumn[]) {
    const focused = this.root.activeElement
    this.#fields = columns ?? []
    this.#headings.replaceChildren(...this.columns.map((column) => this.#heading(column)))
    this.refresh()
    if (focused === this.#selectAll) {
      const target = this.#selectAll.disabled ? this.#region : this.#selectAll
      target.focus()
    }
    if (focused instanceof HTMLButtonElement) {
      const buttons = Array.from(this.#headings.querySelectorAll('button'))
      const target = buttons.find((button) => button.value === focused.value) ?? this.#region
      target.focus()
    }
  }
  get rows() {
    return this.#records
  }
  set rows(rows: readonly KcRow[]) {
    this.#records = rows ?? []
    this.refresh()
  }
  get sort() {
    return this.#order
  }
  set sort(order: KcSort) {
    this.#order = order
    this.refresh()
  }

  #checkbox() {
    const box = el('input', 'kc-table__checkbox')
    box.type = 'checkbox'
    return box
  }

  // A page change or filter never discards IDs that are outside the current view.
  #syncSelection() {
    let checked = 0
    for (const [id, box] of this.#visible) {
      box.checked = this.#selection.has(id)
      if (box.checked) checked++
    }
    this.#selectAll.disabled = this.#visible.size === 0
    this.#selectAll.checked = checked > 0 && checked === this.#visible.size
    this.#selectAll.indeterminate = checked > 0 && checked < this.#visible.size
  }

  #selectionChanged() {
    this.#syncSelection()
    this.emit('kc-selection', this.selected)
  }

  #selectionCell(id: string, enabled: boolean) {
    const box = this.#checkbox()
    box.disabled = !enabled
    if (enabled) {
      this.#visible.set(id, box)
      box.value = id
      box.onchange = () => {
        if (box.checked) this.#selection.add(id)
        else this.#selection.delete(id)
        this.#selectionChanged()
      }
    }
    return el('td', 'kc-table__cell kc-table__select', box)
  }

  #heading(column: KcColumn) {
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
    if (!this.root.contains(this.#body)) {
      this.#captionNode.id = 'caption'
      const grid = el(
        'table',
        'kc-table__grid',
        this.#captionNode,
        el('thead', '', this.#headings),
        this.#body,
      )
      const region = this.#region
      region.append(grid)
      region.role = 'region'
      region.setAttribute('aria-labelledby', this.#captionNode.id)
      region.tabIndex = 0
      this.root.append(region)
    }
    const focused = this.root.activeElement
    this.#region.classList.toggle('kc-table--sticky', this.sticky)
    if (this.selectable) {
      if (!this.#selectionHeading.parentNode) this.#headings.prepend(this.#selectionHeading)
    } else this.#selectionHeading.remove()
    const sort = activeSort(this.columns, this.sort)

    const rowKey = this.attr('row-key', 'id')
    const ordered = orderedRows(this.rows, rowKey, this.server ? null : sort)
    const query = !this.server && this.filter.trim().toLowerCase()
    const rows = query
      ? ordered.filter(({ row }) =>
          this.columns.some(({ key }) =>
            String(row[key] ?? '')
              .toLowerCase()
              .includes(query),
          ),
        )
      : ordered
    const counts = this.selectable ? countIds(this.rows, rowKey) : null
    this.#visible.clear()
    const fragment = document.createDocumentFragment()
    if (!rows.length) {
      const empty = el('slot', '', this.attr('empty-text', 'No results'))
      empty.name = 'empty'
      const cell = el('td', 'kc-table__empty', empty)
      cell.colSpan = Math.max(this.columns.length + Number(this.selectable), 1)
      fragment.append(el('tr', '', cell))
    }
    for (const { row, id } of rows) {
      const tr = el('tr', 'kc-table__row')
      if (counts) {
        const key = selectionId(row[rowKey])
        tr.append(this.#selectionCell(String(id), key !== undefined && counts.get(key) === 1))
      }
      for (const column of this.columns) {
        const slot = el('slot', '', String(row[column.key] ?? '—'))
        slot.name = `cell-${column.key}-${id}`
        const cell = el('td', 'kc-table__cell', slot)
        cell.classList.toggle('kc-table__end', column.align === 'end')
        tr.append(cell)
      }
      fragment.append(tr)
    }
    this.#body.replaceChildren(fragment)
    this.relabel = () => {
      this.#captionNode.textContent = this.attr('caption')
      this.#updateHeadings(sort)
      if (!counts) return
      this.#selectAll.setAttribute(
        'aria-label',
        wording(this, 'select-all', 'Select all visible rows'),
      )
      const key = this.attr('row-label-key')
      this.#body.querySelectorAll('input').forEach((box, i) => {
        const { row, id } = rows[i]
        const name = key && selectionId(row[key])
        box.setAttribute(
          'aria-label',
          wording(this, 'select-row', 'Select row {row}', { row: name || id, id }),
        )
      })
    }
    this.relabel()
    this.#syncSelection()
    if (focused instanceof HTMLInputElement) {
      const box = focused === this.#selectAll ? this.#selectAll : this.#visible.get(focused.value)
      const target = this.selectable && box && !box.disabled ? box : this.#region
      target.focus()
    }
  }

  // Preserve the sort button and the horizontal scroll position as the order changes.
  #updateHeadings(sort: KcSort) {
    for (const cell of this.#headings.cells) {
      const button = cell.querySelector('button')
      if (!button) continue
      const state = direction(sort, button.value)
      if (state) cell.setAttribute('aria-sort', state)
      else cell.removeAttribute('aria-sort')
      const column = button.textContent || ''
      button.title =
        state === 'descending'
          ? wording(this, 'restore', 'Restore original order', { column })
          : wording(this, 'sort', 'Sort by {column}', { column })
      const arrows = el('span', 'kc-table__arrows')
      arrows.ariaHidden = 'true'
      if (state !== 'descending') arrows.append(icon('chevron-up', 16))
      if (state !== 'ascending') arrows.append(icon('chevron-down', 16))
      button.querySelector('span')?.remove()
      button.append(arrows)
    }
  }
}
