<script setup lang="ts">
import { computed, useId } from 'vue'
import type { KcColumn, KcRow, KcSort } from '../../types/table'
import { activeSort, direction, nextSort, orderedRows } from '../../utils/table'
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
const active = computed(() => activeSort(props.columns, sort.value))
const ordered = computed(() => orderedRows(props.rows, props.rowKey, active.value))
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
            :aria-sort="direction(active, column.key)"
          >
            <button
              v-if="column.sortable"
              type="button"
              class="kc-table__order"
              :title="
                direction(active, column.key) === 'descending'
                  ? 'Restore original order'
                  : 'Sort by ' + column.label
              "
              @click="sort = nextSort(active, column.key)"
            >
              {{ column.label }}
              <span class="kc-table__arrows" aria-hidden="true">
                <KcIcon
                  v-if="direction(active, column.key) !== 'descending'"
                  name="chevron-up"
                  :size="16"
                />
                <KcIcon
                  v-if="direction(active, column.key) !== 'ascending'"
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
