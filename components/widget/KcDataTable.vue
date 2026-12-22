<script setup lang="ts">
import { computed, useId } from 'vue'
import type { KcColumn, KcRow, KcSort } from '../../types/table'
import KcIcon from '../KcIcon.vue'

const props = withDefaults(
  defineProps<{
    /** Visible title and accessible name for the table. */
    caption: string
    columns: readonly KcColumn[]
    rows: readonly KcRow[]
    /** A unique string or number field for each row. */
    rowKey?: string
    emptyText?: string
  }>(),
  {
    rowKey: 'id',
    emptyText: 'No results',
  },
)

const sort = defineModel<KcSort>('sort', { default: null })
const captionId = useId()
const labels = new Intl.Collator('en', { numeric: true, sensitivity: 'base' })

const active = computed(() => {
  const order = sort.value
  return props.columns.some((column) => column.key === order?.key && column.sortable)
    ? order
    : null
})

function direction(key: string) {
  if (active.value?.key !== key) return
  return active.value.direction === 'asc' ? 'ascending' : 'descending'
}

function toggle(key: string) {
  const previous = active.value
  if (previous?.key !== key) sort.value = { key, direction: 'asc' }
  else if (previous.direction === 'asc') sort.value = { key, direction: 'desc' }
  else sort.value = null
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

const ordered = computed(() => {
  const rows = props.rows.map((row, index) => {
    const value = row[props.rowKey]
    const key =
      typeof value === 'string' || typeof value === 'number'
        ? `${typeof value}-${value}`
        : `index-${index}`
    return { row, key }
  })
  const order = active.value
  if (!order) return rows
  // Sorting the fresh array preserves the input and the order of equal items.
  return rows.sort((a, b) =>
    compare(a.row[order.key], b.row[order.key], order.direction === 'desc'),
  )
})
</script>

<template>
  <div class="kc-table" role="region" :aria-labelledby="captionId" tabindex="0">
    <table class="kc-table__grid">
      <caption :id="captionId" class="kc-table__caption">
        {{
          caption
        }}
      </caption>
      <thead>
        <tr>
          <th
            v-for="column in columns"
            :key="column.key"
            scope="col"
            class="kc-table__heading"
            :class="{ 'kc-table__end': column.align === 'end' }"
            :aria-sort="direction(column.key)"
          >
            <button
              v-if="column.sortable"
              type="button"
              class="kc-table__order"
              :title="
                direction(column.key) === 'descending'
                  ? 'Restore original order'
                  : 'Sort by ' + column.label
              "
              @click="toggle(column.key)"
            >
              {{ column.label }}
              <span class="kc-table__arrows" aria-hidden="true">
                <KcIcon
                  v-if="direction(column.key) !== 'descending'"
                  name="chevron-up"
                  :size="16"
                />
                <KcIcon
                  v-if="direction(column.key) !== 'ascending'"
                  name="chevron-down"
                  :size="16"
                />
              </span>
            </button>
            <template v-else>{{ column.label }}</template>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="!ordered.length">
          <td class="kc-table__empty" :colspan="Math.max(columns.length, 1)">
            <slot name="empty">{{ emptyText }}</slot>
          </td>
        </tr>
        <tr v-for="entry in ordered" :key="entry.key" class="kc-table__row">
          <td
            v-for="column in columns"
            :key="column.key"
            class="kc-table__cell"
            :class="{ 'kc-table__end': column.align === 'end' }"
          >
            <slot
              :name="`cell-${column.key}`"
              :column="column"
              :row="entry.row"
              :value="entry.row[column.key]"
            >
              {{ entry.row[column.key] ?? '—' }}
            </slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
