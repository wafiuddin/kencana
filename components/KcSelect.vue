<script setup lang="ts">
import type { KcFieldProps, KcOption } from '../types/forms'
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
</script>

<template>
  <KcFieldFrame v-bind="$attrs" :field="props" v-slot="{ control }">
    <div class="kc-field__box">
      <select
        v-bind="control"
        v-model="model"
        class="kc-control kc-control--select"
        :class="{ 'kc-control--empty': placeholder && !model }"
      >
        <option v-if="placeholder" value="" :disabled="required">{{ placeholder }}</option>
        <option
          v-for="option in options"
          :key="option.value"
          :value="option.value"
          :disabled="option.disabled"
        >
          {{ option.label }}
        </option>
      </select>
      <KcIcon name="chevron-down" :size="18" class="kc-field__trailing" aria-hidden="true" />
    </div>
  </KcFieldFrame>
</template>
