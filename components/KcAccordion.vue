<script setup lang="ts">
import { useId } from 'vue'
import KcIcon from './KcIcon.vue'
import type { NavigationItem } from '../types/navigation'

defineProps<{
  /** Supply one slot per value. Select an empty string to collapse all panels. */
  items: readonly NavigationItem[]
  /** Choose a heading level that fits the surrounding document. */
  headingLevel?: 2 | 3 | 4 | 5 | 6
}>()

const model = defineModel<string>({ default: '' })
const id = useId()
</script>

<template>
  <div class="kc-accordion">
    <div v-for="(item, index) in items" :key="item.value" class="kc-accordion__item">
      <component :is="'h' + (headingLevel ?? 3)" class="kc-accordion__heading">
        <button
          :id="id + '-heading-' + index"
          class="kc-accordion__trigger"
          type="button"
          :aria-expanded="item.value === model"
          :aria-controls="id + '-region-' + index"
          :disabled="item.disabled"
          @click="model = item.value === model ? '' : item.value"
        >
          {{ item.label }}
          <KcIcon :name="item.value === model ? 'minus' : 'plus'" :size="18" />
        </button>
      </component>
      <div
        :id="id + '-region-' + index"
        class="kc-accordion__panel"
        role="region"
        :aria-labelledby="id + '-heading-' + index"
        :hidden="item.value !== model"
      >
        <slot :name="item.value" />
      </div>
    </div>
  </div>
</template>
