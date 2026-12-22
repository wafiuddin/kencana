<script setup lang="ts">
import { computed } from 'vue'
import { icons, type IconName } from '../utils/icons'

const props = withDefaults(
  defineProps<{
    name: IconName
    /** Width and height in CSS pixels. */
    size?: number
    /** Supply text only when the icon conveys information on its own. */
    label?: string
  }>(),
  { size: 24 },
)

const accessibleLabel = computed(() => props.label?.trim() || undefined)
</script>

<template>
  <svg
    class="kc-icon"
    viewBox="0 0 24 24"
    :width="size"
    :height="size"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linejoin="round"
    stroke-linecap="round"
    focusable="false"
    :role="accessibleLabel ? 'img' : undefined"
    :aria-label="accessibleLabel"
    :aria-hidden="accessibleLabel ? undefined : 'true'"
  >
    <path :d="icons[name]" />
  </svg>
</template>
