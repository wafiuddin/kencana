<script setup lang="ts">
withDefaults(defineProps<{ size?: number; label?: string }>(), { size: 24 })
</script>
<template>
  <svg
    class="kc-spinner"
    viewBox="0 0 24 24"
    :role="label ? 'status' : undefined"
    :aria-hidden="!label || undefined"
    :aria-label="label"
    :width="size"
    :height="size"
    fill="none"
    stroke="currentColor"
    stroke-width="2.6"
  >
    <circle cx="12" cy="12" r="9" opacity=".22" />
    <path d="M12 3a9 9 0 0 1 9 9" stroke-linecap="round" />
  </svg>
</template>
