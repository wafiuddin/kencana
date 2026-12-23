<script lang="ts">
import { extraIcons } from '../utils/extra-icons'
import { icons } from '../utils/icons'

export const galleryIcons = { ...icons, ...extraIcons }
export type GalleryIconName = keyof typeof galleryIcons
</script>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    name: GalleryIconName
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
    <path :d="galleryIcons[name]" />
  </svg>
</template>
