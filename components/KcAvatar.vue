<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { Size, Tone } from '../types/appearance'
const props = withDefaults(
  defineProps<{ name: string; src?: string; size?: Size; tone?: Tone; decorative?: boolean }>(),
  { size: 'md', tone: 'brand' },
)
const failed = ref(false)
watch(
  () => props.src,
  () => {
    failed.value = false
  },
)
const initials = computed(() => {
  const parts = props.name.trim().split(/\s+/)
  return (
    (Array.from(parts[0])[0] ?? '') +
    (parts.length > 1 ? Array.from(parts[parts.length - 1])[0] : '')
  )
})
</script>
<template>
  <span
    class="kc-avatar"
    :class="['kc-avatar--' + size, 'kc-tone--' + tone]"
    :aria-label="!decorative ? name : undefined"
    :role="!decorative ? 'img' : undefined"
    :aria-hidden="decorative || undefined"
  >
    <img v-if="src && !failed" alt="" :src="src" @error="failed = true" />
    <template v-else>{{ initials.toUpperCase() }}</template>
  </span>
</template>
