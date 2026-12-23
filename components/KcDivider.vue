<script setup lang="ts">
import type { IconName } from '../utils/icons'
import KcIcon from './KcIcon.vue'

defineProps<{ motif?: IconName; decorative?: boolean }>()
</script>

<template>
  <div
    class="kc-divider"
    :role="decorative ? undefined : 'separator'"
    :aria-hidden="decorative ? 'true' : undefined"
  >
    <KcIcon v-if="motif" :name="motif" />
  </div>
</template>
