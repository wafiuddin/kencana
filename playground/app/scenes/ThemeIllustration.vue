<script setup lang="ts">
import { computed, defineAsyncComponent, h, useId } from 'vue'
import ThemeArt from '../../../stories/ui/ThemeArt.vue'
import { scenes, type IllustratedTheme } from './catalogue'

const props = defineProps<{ theme: IllustratedTheme; night: boolean }>()
const id = useId()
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
    <defs>
      <linearGradient :id="id" x2="0" y2="1">
        <stop stop-color="var(--kc-gold)" stop-opacity=".22" />
        <stop offset="1" stop-color="var(--kc-gold)" stop-opacity=".04" />
      </linearGradient>
    </defs>
    <g stroke="currentColor" fill="none">
      <circle cx="330" cy="252" r="210" :fill="'url(#' + id + ')'" stroke-width="1.25" />
      <circle
        cx="330"
        cy="252"
        r="217"
        stroke-dasharray=".1 6"
        stroke-linecap="round"
        stroke-width="2.2"
      />
    </g>
    <component :is="artwork" :night="night" />
  </svg>
</template>
