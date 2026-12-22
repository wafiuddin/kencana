export interface KcColumn {
  /** Unique field name and suffix for the cell slot. */
  key: string
  label: string
  sortable?: boolean
  align?: 'start' | 'end'
}

export type KcRow = Record<string, string | number | boolean | null | undefined>

/** Null restores the supplied row order. */
export type KcSort = { key: string; direction: 'asc' | 'desc' } | null
