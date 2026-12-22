<script lang="ts">
import { computed, inject, provide, type ComputedRef, type InjectionKey } from 'vue'
import type { Mode, Theme, ThemeName } from '../composables/generated/tokens'
import { isMode, resolveMode } from '../composables/mode'

type Appearance = { theme: ThemeName; mode: Mode }
const appearanceKey: InjectionKey<ComputedRef<Appearance>> = Symbol('KcTheme')
</script>

<script setup lang="ts">
const props = defineProps<{ theme?: ThemeName | Mode | Theme; mode?: Mode | Theme }>()
const parent = inject(appearanceKey, null)
const appearance = computed<Appearance>(() => {
  const { theme, mode } = props
  if (isMode(theme)) return { theme: 'zamrud', mode: resolveMode(mode ?? theme) }
  return {
    theme: theme ?? parent?.value.theme ?? 'zamrud',
    mode: resolveMode(mode ?? parent?.value.mode),
  }
})
provide(appearanceKey, appearance)

// A bare wrapper inherits CSS from the surrounding document, including non-Vue hosts.
const boundary = computed(() => {
  if (!props.theme && !props.mode) return {}
  if (!props.mode && (props.theme === 'siang' || props.theme === 'malam'))
    return { 'data-kc-theme': props.theme }
  return { 'data-kc-theme': appearance.value.theme, 'data-kc-mode': appearance.value.mode }
})
</script>
<template>
  <div class="kc-theme" v-bind="boundary"><slot /></div>
</template>
