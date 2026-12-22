<script setup lang="ts">
import { computed } from 'vue'
import type { Tone } from '../types/appearance'
const props = withDefaults(
  defineProps<{ label: string; value: number; tone?: Tone; hideValue?: boolean }>(),
  { tone: 'brand' },
)
const percent = computed(() =>
  Number.isFinite(props.value) ? Math.max(0, Math.min(props.value, 100)) : 0,
)
</script>
<template>
  <div class="kc-progress" :class="'kc-tone--' + tone">
    <div class="kc-progress__label">
      <span>{{ label }}</span
      ><span v-if="!hideValue">{{ Math.round(percent) }}%</span>
    </div>
    <div
      role="progressbar"
      :aria-label="label"
      :aria-valuenow="percent"
      aria-valuemin="0"
      aria-valuemax="100"
      class="kc-progress__track"
    >
      <div :style="{ width: percent + '%' }" />
    </div>
  </div>
</template>
