<script setup lang="ts">
import type { KcButtonProps } from '../types/appearance'
import KcIcon from './KcIcon.vue'
import KcSpinner from './KcSpinner.vue'

withDefaults(defineProps<KcButtonProps>(), { variant: 'primary', size: 'md', type: 'button' })
defineEmits<{ click: [event: MouseEvent] }>()
</script>
<template>
  <button
    class="kc-button"
    @click="$emit('click', $event)"
    :class="['kc-button--' + variant, 'kc-button--' + size]"
    :type="type"
    :disabled="disabled || loading"
    :aria-busy="loading || undefined"
  >
    <KcSpinner v-if="loading" :size="18" />
    <KcIcon v-else-if="icon" :name="icon" :size="size === 'sm' ? 16 : 19" />
    <slot />
    <KcIcon
      v-if="trailingIcon && !loading"
      :name="trailingIcon"
      :size="size === 'sm' ? 16 : 19"
    />
  </button>
</template>
