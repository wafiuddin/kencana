<script setup lang="ts">
import { computed } from 'vue'
import type { KcFieldProps } from './props'
import type { KcOption } from '../types/forms'
import KcFieldFrame from './KcFieldFrame.vue'
import KcIcon from './KcIcon.vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<
  KcFieldProps & {
    options: readonly KcOption[]
    placeholder?: string
  }
>()
const model = defineModel<string>({ default: '' })
const selectedValue = computed(
  () => props.options.find((option) => option.value === model.value)?.value ?? '',
)

function onChange(event: Event) {
  model.value = (event.currentTarget as HTMLSelectElement).value
}
</script>

<template>
  <KcFieldFrame v-bind="$attrs" :field="props" v-slot="{ control }">
    <div class="kc-field__box">
      <select
        @change="onChange"
        v-bind="control"
        :value.prop="selectedValue"
        class="kc-control kc-control--select"
        :class="{ 'kc-control--empty': placeholder && !selectedValue }"
      >
        <!-- Without a selected option, browsers submit the first enabled choice before hydration. -->
        <option
          v-if="placeholder || !selectedValue"
          value=""
          :hidden="!placeholder"
          :disabled="required || !placeholder"
          :selected="!selectedValue"
        >
          {{ placeholder }}
        </option>
        <option
          v-for="option in options"
          :key="option.value"
          :value="option.value"
          :selected="selectedValue === option.value"
          :disabled="option.disabled"
        >
          {{ option.label }}
        </option>
      </select>
      <KcIcon name="chevron-down" :size="18" class="kc-field__trailing" aria-hidden="true" />
    </div>
  </KcFieldFrame>
</template>
