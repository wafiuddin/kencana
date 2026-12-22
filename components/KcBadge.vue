<script setup lang="ts">
import type { Tone } from '../types/appearance'
withDefaults(defineProps<{ tone?: Tone; dot?: boolean }>(), { tone: 'neutral' })
</script>
<template>
  <span class="kc-badge" :class="'kc-tone--' + tone"
    ><span v-if="dot" class="kc-badge__dot" aria-hidden="true" /><slot
  /></span>
</template>
