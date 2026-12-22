<script setup lang="ts">
defineProps<{ raised?: boolean }>()
</script>
<template>
  <div class="kc-card" :class="{ 'kc-card--raised': raised }">
    <div v-if="$slots.media" class="kc-card__media"><slot name="media" /></div>
    <div class="kc-card__body">
      <div v-if="$slots.header" class="kc-card__header"><slot name="header" /></div>
      <slot />
      <div v-if="$slots.footer" class="kc-card__footer"><slot name="footer" /></div>
    </div>
  </div>
</template>
