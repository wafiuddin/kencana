<script lang="ts">
import { computed, inject, provide, type ComputedRef, type InjectionKey } from 'vue'
import type { Mode, ThemeName } from '../composables/generated/tokens'

type Appearance = { theme: ThemeName; mode: Mode }
const appearanceKey: InjectionKey<ComputedRef<Appearance>> = Symbol('KcTheme')
</script>

<script setup lang="ts">
const props = defineProps<{ theme?: ThemeName; mode?: Mode }>()
const parent = inject(appearanceKey, null)
const appearance = computed<Appearance>(() => ({
  theme: props.theme ?? parent?.value.theme ?? 'zamrud',
  mode: props.mode ?? parent?.value.mode ?? 'suria',
}))
provide(appearanceKey, appearance)

// A bare wrapper inherits CSS from the surrounding document, including non-Vue hosts.
const boundary = computed(() => {
  if (!props.theme && !props.mode) return {}
  return { 'data-kc-theme': appearance.value.theme, 'data-kc-mode': appearance.value.mode }
})
</script>
<template>
  <div class="kc-theme" v-bind="boundary"><slot /></div>
</template>
