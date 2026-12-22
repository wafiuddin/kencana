<script setup lang="ts">
import { computed, defineAsyncComponent, h } from 'vue'
import ThemeArt from '../../../stories/ui/ThemeArt.vue'
import { scenes, type IllustratedTheme } from './catalogue'

const props = defineProps<{ theme: IllustratedTheme; night: boolean }>()
const scene = computed(() => scenes[props.theme])

// The gallery drawing is already available if the detailed scene is slow or offline.
function preview() {
  return h(ThemeArt, {
    theme: props.theme,
    x: 140,
    y: 62,
    width: 380,
    height: 380,
    fill: 'none',
    stroke: 'var(--kc-brand)',
    'stroke-width': 1.8,
    'stroke-linecap': 'round',
    'stroke-linejoin': 'round',
    style: { '--thread': 'var(--kc-gold-ink)' },
  })
}
const artwork = computed(() =>
  defineAsyncComponent({
    loader: scene.value.load,
    suspensible: false,
    loadingComponent: preview,
    errorComponent: preview,
  }),
)
</script>

<template>
  <svg
    class="illustration"
    :data-scene="theme"
    viewBox="0 0 660 540"
    role="img"
    :aria-label="scene.description"
  >
    <component :is="artwork" :night="night" />
  </svg>
</template>
