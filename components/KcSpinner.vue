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
    fill="currentColor"
  >
    <path
      v-for="i in 8"
      :key="i"
      :transform="`rotate(${i * 45} 12 12)`"
      d="M12 0Q7 5 12 9Q17 5 12 0Z"
    />
  </svg>
</template>
