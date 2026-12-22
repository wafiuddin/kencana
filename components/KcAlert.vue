<script setup lang="ts">
import type { Tone } from '../types/appearance'
import KcIcon from './KcIcon.vue'
import KcIconButton from './KcIconButton.vue'
const symbols = {
  neutral: 'info',
  brand: 'info',
  caution: 'alert',
  good: 'check-circle',
  danger: 'alert',
} as const
withDefaults(
  defineProps<{
    tone?: Tone
    title?: string
    dismissible?: boolean
    urgent?: boolean
    dismissLabel?: string
  }>(),
  { tone: 'brand', dismissLabel: 'Dismiss' },
)
defineEmits<{ dismiss: [] }>()
</script>
<template>
  <div class="kc-alert" :class="'kc-tone--' + tone" :role="urgent ? 'alert' : 'status'">
    <KcIcon :name="symbols[tone]" :size="20" />
    <div>
      <strong v-if="title">{{ title }}</strong
      ><slot />
    </div>
    <KcIconButton
      v-if="dismissible"
      class="kc-alert__close"
      variant="ghost"
      size="sm"
      icon="close"
      :label="dismissLabel"
      @click="$emit('dismiss')"
    />
  </div>
</template>
