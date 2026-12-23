<script setup lang="ts">
import { computed, ref } from 'vue'
import { KcIcon } from '../../components'
import {
  palettes,
  foundations,
  themeCollections,
  type Mode,
  type ThemeName,
} from '../../composables/generated/tokens'
import ThemeBuilder from './ThemeBuilder.vue'
import TypeSpecimen from './TypeSpecimen.vue'
import { collectionGuide, themeGuide } from './themeGuide'
const props = defineProps<{ theme: ThemeName; mode: Mode }>()
const colors = computed(() =>
  Object.entries(palettes[props.theme][props.mode]).filter(([, value]) => value.startsWith('#')),
)
const message = ref('Select a swatch to copy its CSS property.')
async function copy(role: string) {
  const name = 'var(--kc-' + role + ')'
  try {
    await navigator.clipboard.writeText(name)
    message.value = 'Copied ' + name
  } catch {
    message.value = 'Copy this value manually — ' + name
  }
}
const scale = Object.entries(foundations).filter(([key]) => key.startsWith('space-'))
</script>
<template>
  <section class="guide">
    <h1 class="kc-title">Foundations</h1>
    <p>
      Type and spacing scale with the browser’s base font size. Colors follow the selected theme
      and mode.
    </p>
    <h2 id="colors" tabindex="-1">
      Color · {{ themeGuide[theme].name }} · {{ mode === 'suria' ? 'Suria' : 'Purnama' }}
    </h2>
    <p>
      <strong>{{ collectionGuide[themeCollections[theme]].name }} collection.</strong>
      {{ themeGuide[theme].inspiration }}
    </p>
    <p role="status">{{ message }}</p>
    <div class="palette">
      <button
        v-for="[key, color] in colors"
        :key="key"
        type="button"
        :aria-label="'Copy --kc-' + key"
        @click="copy(key)"
      >
        <span class="swatch" :style="{ background: color }"></span>
        <span class="name">{{ key }} <KcIcon name="copy" :size="15" /></span>
        <span>{{ color.toUpperCase() }}</span>
      </button>
    </div>
    <ThemeBuilder :theme="theme" :mode="mode" />
    <h2 id="typography" tabindex="-1">Typography</h2>
    <TypeSpecimen />
    <h2>Spacing</h2>
    <div class="spacing">
      <div v-for="[key, value] in scale" :key="key">
        <code>{{ key }}</code
        ><span :style="{ width: value }"></span><code>{{ value }}</code>
      </div>
    </div>
    <h2>Shape</h2>
    <div class="shapes">
      <div
        v-for="key in ['radius-sm', 'radius', 'radius-lg', 'round'] as const"
        :key="key"
        :style="{ borderRadius: foundations[key] }"
      >
        {{ key }}
      </div>
    </div>
  </section>
</template>
<style scoped>
.guide {
  max-width: 68rem;
  margin: auto;
  font-family: var(--kc-font);
  color: var(--kc-ink);
}
h2 {
  font: 700 1.875rem/1.2 var(--kc-display);
  letter-spacing: -0.015em;
  margin: 2rem 0 0.5rem;
  scroll-margin-top: 1rem;
}
p {
  margin: 0.5rem 0 1.5rem;
  color: var(--kc-muted);
}
.palette,
.shapes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
  gap: 0.75rem;
}
button,
.spacing,
.shapes div {
  border-radius: var(--kc-radius);
  background: var(--kc-paper);
  border: 1px solid var(--kc-line);
  font: 0.8rem var(--kc-mono);
  color: var(--kc-muted);
  padding: 0.625rem;
}
button {
  cursor: pointer;
  text-align: left;
}
button:hover {
  border-color: var(--kc-brand);
}
button:focus-visible,
h2:focus-visible {
  outline: 3px solid var(--kc-focus);
  outline-offset: 2px;
}
.swatch {
  display: block;
  height: 5rem;
  border-radius: var(--kc-radius-sm);
  box-shadow: inset 0 0 0 1px #91866c40;
}
.name {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--kc-ink);
  font: 600 0.9375rem var(--kc-font);
  margin: 0.75rem 0 0.25rem;
}
.spacing {
  container-type: inline-size;
  padding: min(1.25rem, 5%);
}
.spacing > div {
  display: grid;
  grid-template-columns: 6rem 1fr 4.5rem;
  align-items: center;
  gap: 0.5rem;
  min-height: 2rem;
}
.spacing span {
  background: var(--kc-brand);
  display: block;
  height: 0.875rem;
}
/* Keep the 4rem sample at its actual size when the labels need their own line. */
@container (width < 15.5rem) {
  .spacing > div {
    grid-template-columns: 1fr auto;
    row-gap: 0.25rem;
    padding-block: 0.5rem;
  }
  .spacing span {
    grid-column: 1 / -1;
    grid-row: 2;
  }
}
.shapes div {
  display: grid;
  place-items: center;
  background: var(--kc-tint);
  color: var(--kc-brand);
  min-height: 4rem;
}
</style>
