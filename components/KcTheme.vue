<script setup lang="ts">
import type { Theme } from '../composables/generated/tokens'
defineProps<{ theme?: Theme }>()
</script>
<template>
  <div class="kc-theme" :data-kc-theme="theme"><slot /></div>
</template>
