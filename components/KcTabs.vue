<script setup lang="ts">
import { computed, useId } from 'vue'
import type { NavigationItem } from '../types/navigation'

const props = defineProps<{
  /** Accessible name for the tab list. */
  label: string
  /** Each value names its panel slot. */
  items: readonly NavigationItem[]
}>()

const model = defineModel<string>({ default: '' })
const id = useId()
const available = computed(() => props.items.filter((item) => !item.disabled))
const active = computed(
  () => available.value.find((item) => item.value === model.value) ?? available.value[0],
)

function navigate(event: KeyboardEvent) {
  if (event.altKey || event.ctrlKey || event.metaKey || !active.value) return
  const button = event.currentTarget as HTMLButtonElement
  const choices = available.value
  let index = choices.indexOf(active.value)

  switch (event.key) {
    case 'Home':
      index = 0
      break
    case 'End':
      index = choices.length - 1
      break
    case 'ArrowLeft':
    case 'ArrowRight': {
      const rtl = getComputedStyle(button).direction === 'rtl'
      const step = (event.key === 'ArrowRight') !== rtl ? 1 : -1
      index = (index + step + choices.length) % choices.length
      break
    }
    default:
      return
  }

  event.preventDefault()
  const next = choices[index]
  if (!next) return
  model.value = next.value
  button.parentElement
    ?.querySelectorAll<HTMLButtonElement>('[role="tab"]:enabled')
    [index]?.focus()
}
</script>

<template>
  <div class="kc-tabs">
    <div class="kc-tabs__list" role="tablist" :aria-label="label">
      <button
        v-for="(item, index) in items"
        :id="id + '-tab-' + index"
        :key="item.value"
        class="kc-tabs__tab"
        type="button"
        role="tab"
        :aria-controls="id + '-panel-' + index"
        :aria-selected="item.value === active?.value"
        :tabindex="item.value === active?.value ? 0 : -1"
        :disabled="item.disabled"
        @click="model = item.value"
        @keydown="navigate"
      >
        {{ item.label }}
      </button>
    </div>
    <div
      v-for="(item, index) in items"
      :id="id + '-panel-' + index"
      :key="item.value"
      class="kc-tabs__panel"
      role="tabpanel"
      tabindex="0"
      :aria-labelledby="id + '-tab-' + index"
      :hidden="item.value !== active?.value"
    >
      <slot :name="item.value" />
    </div>
  </div>
</template>
