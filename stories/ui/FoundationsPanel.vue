<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  KcIcon,
  palettes,
  foundations,
  themeCollections,
  type Mode,
  type ThemeName,
} from '../../index'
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
    <h2 id="colors">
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
    <h2 id="type">Typography</h2>
    <div class="type">
      <div class="title-example">
        <span>Marhey · Title</span>
        <div class="kc-title">Kencana <bdi lang="ms-Arab" dir="rtl">کنچان</bdi></div>
        <code>--kc-title</code>
      </div>
      <div><span>Fraunces · Heading</span><b>Clear skies</b></div>
      <div>
        <span>DM Sans · Body</span>
        <p>Steady winds at the coast make this an ideal afternoon for a first flight.</p>
      </div>
      <div><span>System mono · Code</span><code>--kc-space-4</code></div>
    </div>
    <p>
      Marhey’s sweeping strokes give short titles the rhythm of hand lettering. Here the same name
      appears in Rumi and Jawi. Use <code>.kc-title</code> on a heading and keep longer text in DM
      Sans.
    </p>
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
h2,
b {
  font-family: var(--kc-display);
  letter-spacing: -0.045em;
}
h2 {
  font-size: 1.65rem;
  margin: 2rem 0 0.5rem;
  scroll-margin-top: 1rem;
}
p {
  margin: 0.5rem 0 1.5rem;
  color: var(--kc-muted);
}
.palette,
.type,
.shapes {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
  gap: 0.75rem;
}
button,
.type > div,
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
button:focus-visible {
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
.type {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
}
.type > div,
.spacing {
  padding: 1.25rem;
}
.type :is(code, b, p) {
  display: block;
  margin: 1rem 0;
  color: var(--kc-ink);
}
.type p {
  font: 400 1rem/1.5 var(--kc-font);
}
.type b {
  font-size: clamp(2rem, 4vw, 3rem);
}
.type code {
  font-size: 1.3rem;
}
.title-example .kc-title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.125em 0.35em;
  color: var(--kc-brand);
  font-size: 2.125rem;
  margin-top: 1rem;
}
.title-example bdi {
  color: var(--kc-gold-ink);
  font-size: 0.9em;
}
.title-example code {
  font-size: 0.875rem;
  margin: 0.5rem 0 0;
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
.shapes div {
  display: grid;
  place-items: center;
  background: var(--kc-tint);
  color: var(--kc-brand);
  min-height: 4rem;
}
</style>
