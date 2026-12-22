<script setup lang="ts">
import KcButton from './KcButton.vue'
import KcIcon from './KcIcon.vue'
import type { IconName } from '../utils/icons'
import type { ButtonVariant, Size } from '../types/appearance'
withDefaults(
  defineProps<{
    icon: IconName
    label: string
    variant?: ButtonVariant
    size?: Size
    disabled?: boolean
  }>(),
  { variant: 'secondary', size: 'md' },
)
defineEmits<{ click: [event: MouseEvent] }>()
</script>
<template>
  <KcButton
    class="kc-icon-button"
    @click="$emit('click', $event)"
    :size="size"
    :variant="variant"
    :disabled="disabled"
    :aria-label="label"
    :title="label"
  >
    <KcIcon :name="icon" :size="size === 'sm' ? 17 : size === 'lg' ? 24 : 20" />
  </KcButton>
</template>
