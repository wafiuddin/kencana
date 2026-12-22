<script setup lang="ts">
import type { KcFieldProps } from '../types/forms'
import KcFieldFrame from './KcFieldFrame.vue'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<
    KcFieldProps & {
      rows?: number
      placeholder?: string
    }
  >(),
  { rows: 4 },
)
const model = defineModel<string>({ default: '' })
</script>

<template>
  <KcFieldFrame v-bind="$attrs" :field="props" v-slot="{ control }">
    <textarea
      v-bind="control"
      v-model="model"
      :rows="rows"
      :placeholder="placeholder"
      class="kc-control kc-control--area"
    />
  </KcFieldFrame>
</template>
