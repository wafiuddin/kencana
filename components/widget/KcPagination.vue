<script setup lang="ts">
import { computed } from 'vue'
import { pagination } from '../../utils/pagination'
import KcIcon from '../KcIcon.vue'

const props = defineProps<{
  /** Total number of pages. Pages start at one. */
  pages: number
  /** Name this navigation when multiple lists appear on a page. */
  label?: string
  disabled?: boolean
}>()

const model = defineModel<number>({ default: 1 })
const state = computed(() => pagination(props.pages, model.value))
</script>

<template>
  <nav class="kc-pagination" :aria-label="label ?? 'Pagination'">
    <button
      type="button"
      class="kc-pagination__button"
      aria-label="Previous page"
      :disabled="disabled || state.current === 1"
      @click="model = state.current - 1"
    >
      <KcIcon name="chevron-left" :size="18" />
    </button>
    <template v-for="(page, index) in state.links" :key="page ?? 'gap-' + index">
      <span v-if="page === null" class="kc-pagination__gap" aria-hidden="true">…</span>
      <button
        v-else
        type="button"
        class="kc-pagination__button"
        :aria-label="'Page ' + page"
        :aria-current="state.current === page ? 'page' : undefined"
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
      :disabled="disabled || state.current === state.total"
      @click="model = state.current + 1"
    >
      <KcIcon name="chevron-right" :size="18" />
    </button>
  </nav>
</template>
