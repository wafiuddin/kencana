<script setup lang="ts">
import { computed } from 'vue'
import KcIcon from '../KcIcon.vue'

const props = defineProps<{
  /** Total number of pages. Pages start at one. */
  pages: number
  /** Name this navigation when multiple lists appear on a page. */
  label?: string
  disabled?: boolean
}>()

const model = defineModel<number>({ default: 1 })
function positiveInteger(value: number) {
  return Number.isSafeInteger(value) && value > 0 ? value : 1
}
const total = computed(() => positiveInteger(props.pages))
const current = computed(() => Math.min(total.value, positiveInteger(model.value)))
const links = computed(() => {
  const end = total.value
  const page = current.value
  if (end <= 5) return Array.from({ length: end }, (_, i) => i + 1)
  if (page <= 2) return [1, 2, 3, null, end]
  if (page >= end - 1) return [1, null, end - 2, end - 1, end]
  return [1, null, page, null, end]
})
</script>

<template>
  <nav class="kc-pagination" :aria-label="label ?? 'Pagination'">
    <button
      type="button"
      class="kc-pagination__button"
      aria-label="Previous page"
      :disabled="disabled || current === 1"
      @click="model = current - 1"
    >
      <KcIcon name="chevron-left" :size="18" />
    </button>
    <template v-for="(page, index) in links" :key="page ?? 'gap-' + index">
      <span v-if="page === null" class="kc-pagination__gap" aria-hidden="true">…</span>
      <button
        v-else
        type="button"
        class="kc-pagination__button"
        :aria-label="'Page ' + page"
        :aria-current="current === page ? 'page' : undefined"
        :disabled="disabled"
        @click="model = page"
      >
        {{ page }}
      </button>
    </template>
    <button
      type="button"
      class="kc-pagination__button"
      aria-label="Next page"
      :disabled="disabled || current === total"
      @click="model = current + 1"
    >
      <KcIcon name="chevron-right" :size="18" />
    </button>
  </nav>
</template>
