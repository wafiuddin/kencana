<script setup lang="ts">
import { computed, useAttrs, useId } from 'vue'
import type { KcFieldProps } from '../types/forms'

defineOptions({ inheritAttrs: false })
const { field, mode = 'field' } = defineProps<{
  field: KcFieldProps
  mode?: 'field' | 'choice' | 'group'
}>()

const attrs = useAttrs()
const fallbackId = useId()
const id = computed(() => field.id || `kc-field-${fallbackId}`)

// Forward native attributes and listeners to the focusable control or fieldset.
// Read attrs during render so changing a parent's attributes updates the input.
function controlAttrs() {
  const descriptions = [
    attrs['aria-describedby'],
    field.hint && `${id.value}-hint`,
    field.error && `${id.value}-error`,
  ]
  return {
    ...attrs,
    ...(mode === 'group' ? {} : { name: field.name, required: field.required }),
    id: id.value,
    disabled: field.disabled,
    ...(field.error && { 'aria-invalid': true }),
    'aria-describedby': descriptions.filter(Boolean).join(' ') || undefined,
  }
}
</script>

<template>
  <div class="kc-field" :class="{ 'kc-field--disabled': field.disabled }">
    <label
      v-if="mode !== 'group'"
      :for="id"
      class="kc-field__label"
      :class="{ 'kc-field__label--choice': mode === 'choice' }"
    >
      <slot v-if="mode === 'choice'" :control="controlAttrs()" />
      <span>
        {{ field.label }}
        <span v-if="field.required" class="kc-field__required" aria-hidden="true">*</span>
      </span>
    </label>
    <slot v-if="mode !== 'choice'" :control="controlAttrs()" />
    <div v-if="field.hint" :id="`${id}-hint`" class="kc-field__hint">{{ field.hint }}</div>
    <div v-if="field.error" :id="`${id}-error`" class="kc-field__error" role="alert">
      {{ field.error }}
    </div>
  </div>
</template>
