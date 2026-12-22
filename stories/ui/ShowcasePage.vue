<script setup lang="ts">
import { computed, ref, watch, onMounted, onUnmounted, nextTick, useTemplateRef } from 'vue'
import {
  KcButton,
  KcIcon,
  KcTheme,
  collectionNames,
  collections,
  palettes,
  useTheme,
  type Mode,
  type ThemeName,
} from '../../index'
import { version } from '../../package.json'
import bungaEmas from '../../assets/brand/mark.svg?raw'
import flight from '../../assets/brand/flight.svg'
import ComponentLab from './ComponentLab.vue'
import StartGuide from './StartGuide.vue'
import IconGallery from './IconGallery.vue'
import FoundationsPanel from './FoundationsPanel.vue'
import ThemeGallery from './ThemeGallery.vue'
import { collectionGuide, themeGuide } from './themeGuide'
import { resolveCollection, themeInCollection, type CollectionFilter } from './collection'
import { resolveMode } from '../../composables/mode'

const props = defineProps<{
  standalone?: boolean
  collection?: CollectionFilter
  theme?: ThemeName
  mode?: Mode
}>()
const emit = defineEmits<{
  change: [mode: Mode]
  themeChange: [theme: ThemeName]
  collectionChange: [collection: CollectionFilter]
}>()
const items = {
  overview: 'Overview',
  themes: 'Themes',
  foundations: 'Foundations',
  components: 'Components',
  icons: 'Icons',
  start: 'Get started',
}
type Page = keyof typeof items
const page = ref<Page>('overview')
const { theme, mode, toggle } = useTheme(props.theme ?? 'zamrud', props.mode)
const mark = computed(() => {
  const palette = palettes[theme.value][mode.value]
  // Keep the original gold in Zamrud Suria. Other light palettes use their deeper accent.
  const lightGold = theme.value === 'zamrud' ? '#bd862e' : palette['gold-ink']
  const gold = mode.value === 'purnama' ? palette.gold : lightGold
  const svg = bungaEmas.replace('#075449', palette.brand).replace('#bd862e', gold)
  return 'data:image/svg+xml,' + encodeURIComponent(svg)
})
const collection = ref<CollectionFilter>(props.collection ?? 'all')
const groups = computed(() => (collection.value === 'all' ? collectionNames : [collection.value]))
const selectedCollection = computed({ get: () => collection.value, set: selectCollection })
const selectedTheme = computed({ get: () => theme.value, set: selectTheme })
const main = useTemplateRef<HTMLElement>('main')
watch(
  () => props.collection,
  (value) => {
    if (value) collection.value = value
  },
)
watch(
  () => props.mode,
  (value) => {
    if (value) mode.value = value
  },
)
watch(
  () => props.theme,
  (value) => {
    if (value) theme.value = value
  },
)

function selectCollection(value: CollectionFilter) {
  collection.value = value
  theme.value = themeInCollection(value, theme.value)
  emit('collectionChange', value)
  updateLink()
}
function selectTheme(name: ThemeName) {
  theme.value = name
  emit('themeChange', name)
  updateLink()
}
function flip() {
  toggle()
  emit('change', mode.value)
  updateLink()
}
// Storybook owns its globals. In the standalone playground each combination has a shareable URL.
function updateLink() {
  if (!props.standalone) return
  const url = new URL(window.location.href)
  if (collection.value === 'all') url.searchParams.delete('collection')
  else url.searchParams.set('collection', collection.value)
  url.searchParams.set('theme', theme.value)
  url.searchParams.set('mode', mode.value)
  window.history.replaceState(window.history.state, '', url)
}
function fromLocation() {
  const { hash, searchParams } = new URL(window.location.href)
  collection.value = resolveCollection(searchParams.get('collection'))
  theme.value = themeInCollection(collection.value, searchParams.get('theme'))
  mode.value = resolveMode(searchParams.get('mode'))
  const slug = hash.slice(1)
  if (slug === 'typography' || slug === 'colors') {
    page.value = 'foundations'
    void nextTick(() => document.getElementById(slug)?.scrollIntoView())
    return
  }
  page.value = Object.hasOwn(items, slug) ? (slug as Page) : 'overview'
}
onMounted(() => {
  if (props.standalone) {
    fromLocation()
    window.addEventListener('hashchange', fromLocation)
    window.addEventListener('popstate', fromLocation)
  }
})
onUnmounted(() => {
  if (props.standalone) {
    window.removeEventListener('hashchange', fromLocation)
    window.removeEventListener('popstate', fromLocation)
  }
})
async function go(dest: Page, section?: 'colors' | 'typography') {
  page.value = dest
  const hash = '#' + (section ?? dest)
  if (props.standalone && window.location.hash !== hash) window.history.pushState(null, '', hash)
  await nextTick()
  main.value?.focus({ preventScroll: true })
  if (section) document.getElementById(section)?.scrollIntoView()
  else window.scrollTo(0, 0)
}
</script>
<template>
  <KcTheme :theme="theme" :mode="mode" class="showcase">
    <header>
      <div class="container top">
        <button class="brand" @click="go('overview')">
          <img :src="mark" width="38" height="38" alt="" />Kencana
        </button>
        <nav aria-label="Design system">
          <button
            v-for="(title, key) in items"
            :key="key"
            :aria-current="page === key ? 'page' : undefined"
            @click="go(key)"
          >
            {{ title }}
          </button>
        </nav>
        <div class="appearance">
          <label class="picker">
            <KcIcon
              class="collection-icon"
              :name="collection === 'all' ? 'layers' : collectionGuide[collection].icon"
              :size="18"
            />
            <select v-model="selectedCollection" aria-label="Collection">
              <option value="all">All collections</option>
              <option v-for="key in collectionNames" :key="key" :value="key">
                {{ collectionGuide[key].name }}
              </option>
            </select>
            <KcIcon name="chevron-down" :size="16" />
          </label>
          <label class="picker">
            <span aria-hidden="true" />
            <select v-model="selectedTheme" aria-label="Theme">
              <optgroup v-for="key in groups" :key="key" :label="collectionGuide[key].name">
                <option v-for="name in collections[key]" :key="name" :value="name">
                  {{ themeGuide[name].name }}
                </option>
              </optgroup>
            </select>
            <KcIcon name="chevron-down" :size="16" />
          </label>
          <button
            class="mode"
            :aria-label="
              mode === 'suria' ? 'Switch to Purnama (dark)' : 'Switch to Suria (light)'
            "
            @click="flip"
          >
            <KcIcon :name="mode === 'suria' ? 'sun' : 'moon'" :size="19" />{{
              mode === 'suria' ? 'Suria' : 'Purnama'
            }}<span class="mode-track"><span /></span>
          </button>
        </div>
      </div>
    </header>
    <main ref="main" class="container" tabindex="-1">
      <template v-if="page === 'overview'">
        <section
          class="hero"
          :style="{
            '--hero-ink': palettes[theme].purnama.canvas,
            '--hero-brand': palettes[theme].suria.brand,
            '--hero-accent': palettes[theme].purnama.gold,
          }"
        >
          <div class="intro">
            <div class="overline">
              <span />Vue 3 design system <span class="version">v{{ version }}</span>
            </div>
            <h1 class="kc-title">
              <span>Kencana</span>
              <bdi lang="ms-Arab" dir="rtl" aria-hidden="true">کنچان</bdi>
            </h1>
            <p>
              Vue components, colors and icons inspired by the patterns of Malaysian textiles and
              the curves of the wau bulan.
            </p>
            <div class="hero-actions">
              <KcButton trailing-icon="arrow-right" @click="go('start')">Get started</KcButton>
              <KcButton variant="secondary" icon="grid" @click="go('components')"
                >Components</KcButton
              >
            </div>
          </div>
          <img
            class="wau"
            :src="flight"
            alt="A green, gold and terracotta wau bulan with floral ornament and a crescent tail"
          />
        </section>
        <div class="section-head">
          <h2>Foundations</h2>
          <button @click="go('foundations')">
            All foundations <KcIcon name="arrow-right" :size="17" />
          </button>
        </div>
        <div class="tiles">
          <button @click="go('foundations', 'colors')">
            <span class="sample colors"
              ><span
                v-for="role in ['brand', 'tint', 'gold', 'clay', 'ink']"
                :key="role"
                :style="{ background: 'var(--kc-' + role + ')' }"
            /></span>
            <span class="caption">Color palette<KcIcon name="arrow-up-right" :size="20" /></span>
          </button>
          <button @click="go('foundations', 'typography')">
            <span class="sample type" aria-hidden="true">
              <span>Aa</span><i /><bdi lang="ms-Arab" dir="rtl">چ</bdi>
            </span>
            <span class="caption">Typography<KcIcon name="arrow-up-right" :size="20" /></span>
          </button>
          <button @click="go('icons')">
            <span class="sample motifs"
              ><KcIcon
                v-for="icon in ['wau', 'bunga', 'ketupat', 'perahu', 'pelita'] as const"
                :key="icon"
                :name="icon"
                :size="34"
            /></span>
            <span class="caption">Icon library<KcIcon name="arrow-up-right" :size="20" /></span>
          </button>
        </div>
        <div class="section-head">
          <h2>Components</h2>
          <button @click="go('components')">
            All components <KcIcon name="arrow-right" :size="17" />
          </button>
        </div>
        <ComponentLab compact />
      </template>
      <ThemeGallery
        v-else-if="page === 'themes'"
        :collection="collection"
        @filter="selectCollection"
        :theme="theme"
        :mode="mode"
        @select="selectTheme"
      />
      <FoundationsPanel v-else-if="page === 'foundations'" :theme="theme" :mode="mode" />
      <IconGallery v-else-if="page === 'icons'" />
      <StartGuide v-else-if="page === 'start'" :theme="theme" :mode="mode" />
      <template v-else
        ><h1 class="kc-title">Components</h1>
        <p class="hint">Try the controls and open the code for a Vue example.</p>
        <ComponentLab
      /></template>
    </main>
    <footer class="container">
      <span><img :src="mark" alt="" height="23" width="23" /> Kencana</span
      ><code>kencana-vue · {{ version }}</code>
    </footer>
  </KcTheme>
</template>
<style scoped>
.showcase {
  min-height: 100vh;
  overflow-wrap: anywhere;
}
.container {
  width: min(91%, 75rem);
  margin-inline: auto;
}
header {
  border-bottom: 1px solid var(--kc-line);
  background: var(--kc-paper);
}
.top,
.brand,
nav,
.appearance,
.picker,
button,
.section-head,
.overline,
.hero-actions,
.caption,
.sample,
footer,
footer span {
  display: flex;
  align-items: center;
}
.top,
.section-head,
.caption,
footer {
  justify-content: space-between;
}
.top {
  width: min(95%, 75rem);
  min-height: 5.25rem;
  gap: 1rem;
  white-space: nowrap;
}
button:not(.kc-button) {
  background: none;
  border: 0;
  color: inherit;
  cursor: pointer;
  font: inherit;
  padding: 0;
}
button:not(.kc-button):focus-visible,
.picker select:focus-visible {
  outline: 3px solid var(--kc-focus);
  outline-offset: 4px;
}
.top .brand {
  font: 600 2.25rem/1 var(--kc-title);
  letter-spacing: -0.02em;
  gap: 0.575rem;
  color: var(--kc-brand);
}
nav {
  gap: clamp(1rem, 1.35vw, 1.25rem);
}
nav button:not(.kc-button) {
  position: relative;
  color: var(--kc-muted);
  font-size: 0.9375rem;
  font-weight: 550;
  min-height: 2.75rem;
}
nav button[aria-current],
nav button:not(.kc-button):hover {
  color: var(--kc-brand);
}
nav button[aria-current]::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--kc-gold);
}
.appearance {
  gap: 0.75rem;
}
.picker {
  position: relative;
}
.picker span,
.picker svg {
  position: absolute;
  pointer-events: none;
}
.picker span {
  left: 0.75rem;
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--kc-brand) 55%, var(--kc-gold) 55%);
}
.picker svg {
  right: 0.65rem;
}
.picker .collection-icon {
  left: 0.7rem;
  right: auto;
  color: var(--kc-brand);
}
.picker select {
  appearance: none;
  cursor: pointer;
  border: 1px solid var(--kc-line);
  border-radius: var(--kc-round);
  background: var(--kc-canvas);
  padding: 0.5rem 1.95rem 0.5rem 2.15rem;
  color: var(--kc-ink);
  font: 600 0.925rem/1.5 var(--kc-font);
  min-height: 2.5rem;
}
.picker select:hover {
  border-color: var(--kc-brand);
}
@media (min-width: 46rem) {
  .picker + .picker select {
    width: 9rem;
  }
}
.top .mode {
  gap: 0.5rem;
  font-size: 0.925rem;
  font-weight: 600;
  min-height: 2.75rem;
}
.mode svg {
  color: var(--kc-gold-ink);
}
.mode-track {
  width: 2rem;
  box-sizing: content-box;
  padding: 3px;
  border-radius: 2rem;
  background: var(--kc-tint);
  border: 1px solid var(--kc-line);
}
.mode-track span {
  display: block;
  width: 0.875rem;
  height: 0.875rem;
  border-radius: 50%;
  background: var(--kc-brand);
  transition: transform var(--kc-duration);
}
[data-kc-mode='purnama'] .mode-track span {
  transform: translateX(1.125rem);
}
main {
  padding-block: 2rem 4.5rem;
  outline: 0;
}
.hero {
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-columns: 1.02fr 1fr;
  align-items: center;
  background:
    radial-gradient(ellipse at 80% 60%, var(--hero-brand) 0%, transparent 60%),
    linear-gradient(
      110deg,
      color-mix(in srgb, var(--hero-ink) 70%, var(--hero-brand)),
      var(--hero-ink)
    );
  border: 1px solid var(--hero-brand);
  border-radius: 1.125rem;
  overflow: hidden;
  color: #fffae8;
}
.hero::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 24px;
  background: url('../../assets/brand/songket.svg') repeat-x center/54px 24px;
  opacity: 0.75;
}
.intro {
  padding: clamp(2.875rem, 4.5vw, 4.25rem) 0 clamp(3.5rem, 5.4vw, 5rem) clamp(2.5rem, 5vw, 5rem);
  z-index: 1;
}
.overline {
  font: 650 0.75rem/1.3 var(--kc-font);
  letter-spacing: 0.155em;
  text-transform: uppercase;
  color: color-mix(in srgb, var(--hero-accent), white 35%);
  gap: 0.825rem;
}
.overline span:first-child {
  background: var(--hero-accent);
  width: 2rem;
  height: 1px;
}
.version {
  font: 500 0.725rem/1.4 var(--kc-mono);
  letter-spacing: 0;
  text-transform: none;
  border: 1px solid color-mix(in srgb, var(--hero-accent) 50%, transparent);
  padding: 0.125rem 0.45rem;
  border-radius: 0.25rem;
}
h2 {
  margin: 0;
  font: 700 clamp(2rem, 3vw, 2.5rem) / 1.1 var(--kc-display);
  letter-spacing: -0.02em;
}
.hero .kc-title {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 0.22em;
  font-size: clamp(3rem, 7.8vw, 6.375rem);
  line-height: 1.12;
  margin-top: 1rem;
}
.hero bdi {
  color: color-mix(in srgb, var(--hero-accent), white 20%);
  font-size: 0.68em;
}
.hero p,
.hint {
  font-size: clamp(1rem, 1.35vw, 1.17rem);
  max-width: 27rem;
  line-height: 1.62;
  text-wrap: balance;
  color: #e2e9d9;
  margin: 1.05rem 0 1.85rem;
  letter-spacing: -0.005em;
}
.hero-actions {
  flex-wrap: wrap;
  gap: 0.875rem;
}
.hero .kc-button {
  min-height: 2.875rem;
  background: color-mix(in srgb, var(--hero-accent), white 14%);
  color: var(--hero-ink);
  border-color: transparent;
}
.hero .kc-button:hover {
  background: color-mix(in srgb, var(--hero-accent), white 35%);
}
.hero .kc-button--secondary {
  color: #fff9e9;
  background: transparent;
  border-color: #f1ead999;
}
.hero .kc-button--secondary:hover {
  background: #ffffff18;
}
.hero .kc-button:focus-visible {
  outline-color: #f9db9e;
}
.wau {
  display: block;
  width: 100%;
  padding: 0 4% 3% 0;
  box-sizing: border-box;
  pointer-events: none;
  align-self: center;
}
.section-head {
  gap: 0.75rem;
  margin: 2.6rem 0 1.25rem;
  flex-wrap: wrap;
}
.section-head button {
  gap: 0.5rem;
  color: var(--kc-brand);
  font-size: 0.9375rem;
  font-weight: 650;
  min-height: 2.25rem;
}
.section-head button:hover {
  text-decoration: underline;
}
.tiles {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.125rem;
}
.tiles button {
  display: block;
  background: var(--kc-paper);
  color: var(--kc-ink);
  border: 1px solid var(--kc-line);
  border-radius: var(--kc-radius-lg);
  padding: 0 1.375rem;
  text-align: left;
  transition:
    border-color var(--kc-duration),
    box-shadow var(--kc-duration);
}
.tiles button:hover {
  border-color: var(--kc-gold);
  box-shadow: var(--kc-shadow);
}
.caption {
  border-top: 1px solid var(--kc-line);
  font: 700 1.375rem/1.2 var(--kc-display);
  letter-spacing: -0.01em;
  padding: 1rem 0;
}
.caption svg {
  color: var(--kc-gold-ink);
}
.sample {
  height: 8.125rem;
  justify-content: center;
  color: var(--kc-brand);
}
.colors span {
  display: block;
  width: min(20%, 3.5rem);
  aspect-ratio: 1;
  border-radius: 50%;
  margin-inline: -0.16rem;
  box-shadow: 0 0 0 3px var(--kc-paper);
}
.type {
  font: 600 clamp(3.25rem, 5.25vw, 4.5rem) / 1 var(--kc-title);
}
.type span {
  letter-spacing: -0.04em;
  color: var(--kc-clay);
}
.type bdi {
  font: 500 0.9em/1.5 var(--kc-jawi);
}
.type i {
  width: 1px;
  background: var(--kc-line);
  height: 38%;
  margin-inline: 11%;
}
.motifs {
  gap: min(8%, 1.6rem);
}
.motifs svg {
  width: 14%;
  max-width: 2.4rem;
  height: auto;
}
.motifs svg:nth-child(even) {
  color: var(--kc-gold-ink);
}
.hint {
  margin: 0.65rem 0;
  color: var(--kc-muted);
  max-width: 100%;
}
footer {
  border-top: 1px solid var(--kc-line);
  padding: 1.5rem 0 2.5rem;
  color: var(--kc-muted);
  gap: 1rem;
  flex-wrap: wrap;
}
footer span {
  font: 600 1.5rem var(--kc-title);
  gap: 0.55rem;
}
footer code {
  font: 0.8rem var(--kc-mono);
}
@media (max-width: 79rem) {
  .top {
    width: 91%;
    flex-wrap: wrap;
    gap: 0.1rem;
    padding-top: 1rem;
  }
  nav {
    order: 3;
    width: 100%;
    justify-content: center;
    gap: 4vw;
    padding-top: 0.4rem;
  }
}
@media (max-width: 960px) {
  .intro {
    padding: 2.5rem 0 3.5rem 2rem;
  }
  .hero {
    grid-template-columns: 1.1fr 1fr;
  }
  .hero .kc-button {
    padding-inline: 0.8rem;
    font-size: 0.875rem;
  }
  .hero-actions {
    gap: 0.625rem;
  }
  .tiles {
    gap: 0.8rem;
  }
  .tiles button {
    padding-inline: 1rem;
  }
  .sample {
    height: 6.5rem;
  }
}
@media (max-width: 760px) {
  .hero {
    display: flex;
    flex-direction: column;
  }
  .intro {
    text-align: center;
    padding: 2.25rem 1.25rem 0;
  }
  .hero p {
    font-size: 1rem;
    margin: 1rem auto 1.375rem;
  }
  .hero .kc-title {
    font-size: clamp(2.5rem, 15.5vw, 5.5rem);
    justify-content: center;
  }
  .wau {
    width: min(94%, 27rem);
    padding: 0 3% 1.55rem 0;
  }
  .overline,
  .hero-actions {
    justify-content: center;
  }
  .overline {
    font-size: 0.675rem;
    gap: 0.6rem;
  }
  .overline span:first-child {
    display: none;
  }
  .hero .kc-button {
    padding: 0.625rem 0.825rem;
    min-height: 2.625rem;
  }
  .top .brand {
    font-size: 1.875rem;
  }
  .top .brand img {
    width: 2rem;
    height: 2rem;
  }
  .tiles {
    grid-template-columns: 1fr;
  }
  .sample {
    height: 6.75rem;
  }
  .section-head {
    margin-top: 2.1rem;
    margin-bottom: 0.9rem;
    gap: 0.25rem;
  }
  .section-head button {
    font-size: 0.825rem;
    gap: 0.25rem;
  }
  main {
    padding-block: 1rem 3rem;
  }
  nav {
    flex-wrap: wrap;
    gap: 0.1rem 0.75rem;
    justify-content: space-between;
  }
  nav button:not(.kc-button) {
    font-size: 0.82rem;
  }
}
@media (max-width: 46rem) {
  .top {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 0.65rem;
    padding-top: 0.75rem;
  }
  .appearance {
    display: contents;
  }
  .top .mode {
    grid-column: 2;
    grid-row: 1;
    justify-self: end;
    min-height: 2.25rem;
  }
  .picker {
    grid-column: 1 / -1;
    grid-row: 2;
    width: calc(50% - 0.3rem);
  }
  .picker + .picker {
    justify-self: end;
  }
  .picker select {
    width: 100%;
    font-size: 0.875rem;
    padding-inline: 2rem 1.6rem;
  }
  .picker span,
  .picker .collection-icon {
    left: 0.6rem;
  }
  .picker svg {
    right: 0.5rem;
  }
  nav {
    grid-column: 1 / -1;
    padding-top: 0;
  }
}
@media (max-width: 36rem) {
  nav {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0;
  }
  nav button:not(.kc-button) {
    justify-content: center;
    min-height: 2.35rem;
  }
}
@media (max-width: 370px) {
  .picker .collection-icon,
  .picker span {
    display: none;
  }
  .picker select {
    padding-left: 0.65rem;
  }
  .hero .kc-button {
    width: 100%;
  }
}
</style>
