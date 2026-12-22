import type { KcColumn, KcRow, KcSort } from '../types/table.js'

const labels = new Intl.Collator('en', { numeric: true, sensitivity: 'base' })

export function activeSort(columns: readonly KcColumn[], order: KcSort) {
  return columns.some((column) => column.key === order?.key && column.sortable) ? order : null
}

export function direction(order: KcSort, key: string) {
  if (order?.key !== key) return
  return order.direction === 'asc' ? 'ascending' : 'descending'
}

export function nextSort(previous: KcSort, key: string): KcSort {
  if (previous?.key !== key) return { key, direction: 'asc' }
  return previous.direction === 'asc' ? { key, direction: 'desc' } : null
}

function compare(a: KcRow[string], b: KcRow[string], descending: boolean) {
  // Missing values stay at the end in both directions.
  const missingA = a == null || Number.isNaN(a)
  const missingB = b == null || Number.isNaN(b)
  if (missingA || missingB) return Number(missingA) - Number(missingB)

  // Compare like types together to keep mixed columns transitive.
  const numericA = typeof a === 'number'
  const numericB = typeof b === 'number'
  if (numericA !== numericB) return numericA !== descending ? -1 : 1
  const result = numericA && numericB ? a - b : labels.compare(String(a), String(b))
  return descending ? -result : result
}

export function orderedRows(source: readonly KcRow[], rowKey: string, order: KcSort) {
  const rows = source.map((row, index) => {
    const value = row[rowKey]
    const hasId = typeof value === 'string' || typeof value === 'number'
    const key = hasId ? `${typeof value}-${value}` : `index-${index}`
    return { row, key, id: hasId ? value : index }
  })
  if (!order) return rows
  // Sorting the fresh array preserves the input and the order of equal items.
  return rows.sort((a, b) =>
    compare(a.row[order.key], b.row[order.key], order.direction === 'desc'),
  )
}
