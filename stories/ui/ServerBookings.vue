<script setup lang="ts">
import { h, onMounted, ref, shallowRef, useTemplateRef } from 'vue'
import { KcButton, KcTextField } from '../../components'
import {
  defineDataTable,
  definePagination,
  type KcColumn,
  type KcRow,
  type KcSort,
} from '../../web/index'
import { orderedRows } from '../../utils/table'

const columns: KcColumn[] = [
  { key: 'workshop', label: 'Workshop', sortable: true },
  { key: 'town', label: 'Town', sortable: true },
  { key: 'seats', label: 'Seats', align: 'end', sortable: true },
]
const bookings = [
  { id: 'B01', workshop: 'Songket weaving', town: 'Kuching', seats: 6 },
  { id: 'B02', workshop: 'Wau making', town: 'Kota Bharu', seats: 12 },
  { id: 'B03', workshop: 'Batik painting', town: 'Ipoh', seats: 4 },
  { id: 'B04', workshop: 'Wood carving', town: 'Kuching', seats: 2 },
  { id: 'B05', workshop: 'Batik printing', town: 'Kuala Lumpur', seats: 8 },
  { id: 'B06', workshop: 'Pandan weaving', town: 'Kuching', seats: 10 },
]
const limit = 3
// The sample service owns the complete dataset. Only one page reaches the table.
async function request(text: string, page: number, sort: KcSort, fail: boolean) {
  const search = text.trim().toLowerCase()
  // A broader search takes longer. Type a second letter to overtake it.
  await new Promise((resolve) => setTimeout(resolve, search.length === 1 ? 950 : 220))
  if (fail) throw new Error('Service unavailable')
  const matches = bookings.filter(({ workshop, town }) =>
    (workshop + ' ' + town).toLowerCase().includes(search),
  )
  const start = (page - 1) * limit
  return {
    total: matches.length,
    rows: orderedRows(matches, 'id', sort)
      .slice(start, start + limit)
      .map(({ row }) => row),
  }
}

const page = ref(1)
const pages = ref(1)
const query = ref('')
const sort = ref<KcSort>(null)
const rows = shallowRef<KcRow[]>([])
const selected = ref<readonly string[]>([])
const state = ref<'loading' | 'failed' | 'ready'>('loading')
const status = useTemplateRef<HTMLElement>('status')
let latest = 0
async function load(target: number, fail = false) {
  const ticket = ++latest
  page.value = target
  state.value = 'loading'
  rows.value = []
  try {
    const result = await request(query.value, target, sort.value, fail)
    if (ticket !== latest) return
    pages.value = Math.max(1, Math.ceil(result.total / limit))
    rows.value = result.rows
    state.value = 'ready'
  } catch {
    if (ticket === latest) state.value = 'failed'
  }
}
function search(text: string) {
  query.value = text
  void load(1)
}
function tryAgain() {
  // Keep focus on the page when the retry action disappears.
  status.value?.focus()
  void load(page.value)
}
defineDataTable()
definePagination()
onMounted(() => {
  void load(1)
})

const Table = () =>
  h('kc-data-table', {
    caption: 'Workshop bookings',
    server: true,
    selectable: true,
    columns,
    rows: rows.value,
    sort: sort.value,
    selected: selected.value,
    'aria-busy': String(state.value === 'loading'),
    'empty-text':
      state.value === 'loading'
        ? 'Loading bookings…'
        : state.value === 'failed'
          ? 'Bookings unavailable'
          : 'No matching bookings',
    'onKc-selection': (event: CustomEvent<string[]>) => {
      selected.value = event.detail
    },
    'onKc-change': (event: CustomEvent<KcSort>) => {
      sort.value = event.detail
      void load(1)
    },
  })
const Pager = () =>
  h('kc-pagination', {
    label: 'Booking pages',
    pages: pages.value,
    value: page.value,
    'onKc-change': (event: CustomEvent<number>) => void load(event.detail),
  })
</script>
<template>
  <section class="bookings" aria-label="Booking dashboard">
    <div class="tools">
      <KcTextField
        label="Workshop or town"
        type="search"
        icon="search"
        :model-value="query"
        @update:model-value="search"
      />
      <KcButton variant="secondary" size="sm" @click="load(page, true)"
        >Simulate failure</KcButton
      >
    </div>
    <div class="summary">
      <span ref="status" tabindex="-1" role="status">
        {{
          state === 'loading'
            ? 'Loading page ' + page + '…'
            : state === 'failed'
              ? 'Could not load page ' + page + '.'
              : 'Page ' + page + ' of ' + pages
        }}
        · {{ selected.length }} selected
      </span>
      <KcButton v-if="state === 'failed'" size="sm" @click="tryAgain">Retry</KcButton>
    </div>
    <Table />
    <Pager />
  </section>
</template>
<style scoped>
.bookings {
  display: grid;
  gap: 1rem;
  max-width: 46rem;
  min-width: 0;
  margin-inline: auto;
  background: var(--kc-paper);
  padding: clamp(0.75rem, 3vw, 1.5rem);
  border: 1px solid var(--kc-line);
  border-radius: var(--kc-radius-lg);
  grid-template-columns: minmax(0, 1fr);
}
.tools,
.summary {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  align-items: end;
  justify-content: space-between;
}
.tools > :first-child {
  flex: 1 1 14rem;
  min-width: 0;
}
.summary {
  align-items: center;
  color: var(--kc-brand);
  font-weight: 600;
}
[role='status']:focus-visible {
  outline: 2px solid var(--kc-focus);
  outline-offset: 3px;
}
</style>
