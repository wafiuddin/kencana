<script setup lang="ts">
import type { KcFieldProps } from './props'
import type { KcOption } from '../types/forms'
import KcFieldFrame from './KcFieldFrame.vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<KcFieldProps & { options: readonly KcOption[] }>()
const model = defineModel<string>({ default: '' })
</script>

<template>
  <KcFieldFrame v-bind="$attrs" :field="props" mode="group" v-slot="{ control }">
    <fieldset v-bind="control" class="kc-radio-group">
      <legend class="kc-field__label">
        {{ label }}<span v-if="required" class="kc-field__required" aria-hidden="true"> *</span>
      </legend>
      <label
        v-for="option in options"
        :key="option.value"
        class="kc-field__label kc-field__label--choice"
        :class="{ 'kc-field--disabled': option.disabled }"
      >
        <span class="kc-choice kc-choice--radio">
          <input
            v-model="model"
            type="radio"
            :name="name || control.id"
            :value="option.value"
            :disabled="disabled || option.disabled"
            :required="required"
            class="kc-choice__input"
          />
          <span class="kc-choice__face" aria-hidden="true" />
        </span>
        {{ option.label }}
      </label>
    </fieldset>
  </KcFieldFrame>
</template>
