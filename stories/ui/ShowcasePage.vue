<script setup lang="ts">
import {
  computed,
  defineAsyncComponent,
  ref,
  watch,
  onMounted,
  onUnmounted,
  nextTick,
  useTemplateRef,
  useSlots,
} from 'vue'
import { KcButton, KcIcon, KcTheme } from '../../components'
import {
  collectionNames,
  collections,
  palettes,
  type Mode,
  type ThemeName,
} from '../../composables/generated/tokens'
import { useTheme } from '../../composables/useTheme'
import { version } from '../../package.json'
import bungaEmas from '../../assets/brand/mark.svg?raw'
import RiversideVillage from './RiversideVillage.vue'
import ScenePlayer from './ScenePlayer.vue'
import WauFlight from './WauFlight.vue'
import ComponentLab from './ComponentLab.vue'
import { type KencanaTag, tagFromHash } from './catalogue'
import StartGuide from './StartGuide.vue'
import IconGallery from './IconGallery.vue'
import FoundationsPanel from './FoundationsPanel.vue'
import ThemeGallery from './ThemeGallery.vue'
import { collectionGuide, themeGuide } from './themeGuide'
import { resolveCollection, themeInCollection, type CollectionFilter } from './collection'
import { resolveMode } from '../../composables/mode'
import { exampleFromHash, type Example } from './examples'

const ExampleGallery = defineAsyncComponent(() => import('./ExampleGallery.vue'))
const example = ref<Example>('booking')
function openExample(key: Example) {
  example.value = key
  const hash = '#examples/' + key
  if (props.standalone && window.location.hash !== hash) window.history.pushState(null, '', hash)
}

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
  examples: 'Examples',
  icons: 'Icons',
  start: 'Get started',
}
type Page = keyof typeof items
const selected = ref<KencanaTag>()
function openGuide(tag?: KencanaTag) {
  selected.value = tag
  if (props.standalone) {
    const hash = tag ? '#components/' + tag : '#components'
    if (window.location.hash !== hash) window.history.pushState(null, '', hash)
  }
}
const menuOpen = ref(false)
const menu = useTemplateRef<HTMLButtonElement>('menu')
function closeMenu() {
  if (!menuOpen.value) return
  menuOpen.value = false
  menu.value?.focus()
}
const page = ref<Page>('overview')
const { theme, mode, toggle } = useTheme(props.theme ?? 'zamrud', props.mode)
const slots = useSlots()
const scene = computed(() => (slots.scene && theme.value !== 'zamrud' ? theme.value : null))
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
function showSection(section: 'colors' | 'typography') {
  const heading = main.value?.querySelector<HTMLElement>('#' + section)
  heading?.focus({ preventScroll: true })
  heading?.scrollIntoView()
}
function restoreInitialSection() {
  // Give the browser its native fragment focus first. Nuxt may have mounted the
  // heading too late for that lookup, or the visitor may already be elsewhere.
  requestAnimationFrame(() => {
    if (document.activeElement !== document.body) return
    const slug = window.location.hash.slice(1)
    if (slug === 'typography' || slug === 'colors') showSection(slug)
  })
}
function fromLocation() {
  menuOpen.value = false
  const { hash, searchParams } = new URL(window.location.href)
  collection.value = resolveCollection(searchParams.get('collection'))
  theme.value = themeInCollection(collection.value, searchParams.get('theme'))
  mode.value = resolveMode(searchParams.get('mode'))
  selected.value = tagFromHash(hash)
  if (selected.value) {
    page.value = 'components'
    return
  }
  const demo = exampleFromHash(hash)
  if (demo || hash === '#examples') {
    example.value = demo ?? 'booking'
    page.value = 'examples'
    return
  }
  const slug = hash.slice(1)
  if (slug === 'typography' || slug === 'colors') {
    page.value = 'foundations'
    if (document.readyState === 'complete') void nextTick(() => showSection(slug))
    else window.addEventListener('load', restoreInitialSection, { once: true })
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
    window.removeEventListener('load', restoreInitialSection)
    window.removeEventListener('hashchange', fromLocation)
    window.removeEventListener('popstate', fromLocation)
  }
})
async function go(dest: Page, section?: 'colors' | 'typography') {
  menuOpen.value = false
  selected.value = undefined
  if (dest === 'examples') example.value = 'booking'
  page.value = dest
  const hash = '#' + (section ?? dest)
  if (props.standalone && window.location.hash !== hash) window.history.pushState(null, '', hash)
  await nextTick()
  if (section) return showSection(section)
  main.value?.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}
</script>
<template>
  <KcTheme :theme="theme" :mode="mode" class="showcase">
    <header>
      <div class="container top" :class="{ expanded: menuOpen }" @keydown.esc="closeMenu">
        <button class="brand" @click="go('overview')">
          <img :src="mark" width="38" height="38" alt="" />Kencana
        </button>
        <button
          ref="menu"
          class="menu"
          aria-label="Navigation menu"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
        >
          <KcIcon :name="menuOpen ? 'close' : 'menu'" :size="23" />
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
          <label class="picker collection-picker">
            <KcIcon
              class="collection-icon"
              :name="collection === 'all' ? 'layers' : collectionGuide[collection].icon"
              :size="18"
            />
            <span aria-hidden="true">{{
              collection === 'all' ? 'All collections' : collectionGuide[collection].name
            }}</span>
            <select v-model="selectedCollection" aria-label="Collection">
              <option value="all">All collections</option>
              <option v-for="key in collectionNames" :key="key" :value="key">
                {{ collectionGuide[key].name }}
              </option>
            </select>
            <KcIcon name="chevron-down" :size="16" />
          </label>
          <label class="picker">
            <span class="swatch" aria-hidden="true" /><span
              class="theme-name"
              aria-hidden="true"
              >{{ themeGuide[theme].name }}</span
            >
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
            <KcIcon :name="mode === 'suria' ? 'sun' : 'moon'" :size="21" /><span>{{
              mode === 'suria' ? 'Suria' : 'Purnama'
            }}</span>
          </button>
        </div>
      </div>
    </header>
    <main ref="main" :class="{ container: page !== 'overview' }" tabindex="-1">
      <template v-if="page === 'overview'">
        <section class="cover" :class="{ panorama: scene }">
          <RiversideVillage v-if="!scene" />
          <div class="container spread">
            <div class="intro">
              <div class="eyebrow"><i aria-hidden="true" />Design system</div>
              <h1 class="kc-title">
                <span>Kencana</span>
                <bdi lang="ms-Arab" dir="rtl" aria-hidden="true">کنچان</bdi>
              </h1>
              <p>
                Components, colors and icons inspired by Malaysian craft, from the weave of
                songket to the curve of a wau bulan.
              </p>
              <div class="actions">
                <KcButton trailing-icon="arrow-right" @click="go('start')">Get started</KcButton>
                <button class="jump" @click="go('components')">
                  Explore components <KcIcon name="arrow-up-right" :size="18" />
                </button>
              </div>
            </div>
            <ScenePlayer :subject="scene ? themeGuide[scene].name : 'wau'">
              <slot v-if="scene" name="scene" :theme="scene" :mode="mode" />
              <WauFlight v-else :night="mode === 'purnama'" />
            </ScenePlayer>
          </div>
        </section>
        <slot name="sceneGuide" :theme="theme" :collection="collection" :select="selectTheme" />
        <div class="container">
          <div class="section-head">
            <h2>Foundations</h2>
            <button class="jump" @click="go('foundations')">
              All foundations <KcIcon name="arrow-right" :size="17" />
            </button>
          </div>
          <div class="specimens">
            <button @click="go('foundations', 'colors')">
              <span class="sample colors" aria-hidden="true">
                <span
                  v-for="(role, i) in ['brand', 'tint', 'gold', 'clay', 'ink']"
                  :key="role"
                  :style="{ background: 'var(--kc-' + role + ')', '--tilt': i - 2 }"
                />
              </span>
              <span class="caption"
                >Color palette <KcIcon name="arrow-up-right" :size="18"
              /></span>
            </button>
            <button @click="go('foundations', 'typography')">
              <span class="sample type" aria-hidden="true">
                <span>Aa</span><bdi lang="ms-Arab" dir="rtl">چ</bdi>
              </span>
              <span class="caption">Typography <KcIcon name="arrow-up-right" :size="18" /></span>
            </button>
            <button @click="go('icons')">
              <span class="sample motifs" aria-hidden="true">
                <KcIcon
                  v-for="icon in ['wau', 'bunga', 'ketupat', 'perahu', 'pelita'] as const"
                  :key="icon"
                  :name="icon"
                  :size="36"
                />
              </span>
              <span class="caption"
                >Icon library <KcIcon name="arrow-up-right" :size="18"
              /></span>
            </button>
          </div>
          <div class="section-head">
            <h2>Components</h2>
            <button class="jump" @click="go('components')">
              All components <KcIcon name="arrow-right" :size="17" />
            </button>
          </div>
          <ComponentLab compact />
        </div>
      </template>
      <ThemeGallery
        v-else-if="page === 'themes'"
        :collection="collection"
        @filter="selectCollection"
        :theme="theme"
        :mode="mode"
        @select="selectTheme"
      >
        <button v-if="slots.scene" class="jump" @click="go('overview')">
          View {{ themeGuide[theme].name }} scene <KcIcon name="arrow-up-right" :size="17" />
        </button>
      </ThemeGallery>
      <FoundationsPanel v-else-if="page === 'foundations'" :theme="theme" :mode="mode" />
      <ExampleGallery
        v-else-if="page === 'examples'"
        :example="example"
        :mode="mode"
        @select="openExample"
      />
      <IconGallery v-else-if="page === 'icons'" />
      <StartGuide v-else-if="page === 'start'" :theme="theme" :mode="mode" />
      <ComponentLab v-else :selected="selected" @open="openGuide" />
    </main>
    <footer class="container">
      <span><img :src="mark" alt="" height="23" width="23" /> Kencana</span
      ><code>v{{ version }}</code>
    </footer>
  </KcTheme>
</template>
<style scoped>
.showcase {
  container: showcase / inline-size;
  min-height: 100vh;
  overflow-wrap: anywhere;
}
.container {
  width: min(89%, 75rem);
  margin-inline: auto;
}
header {
  background: var(--kc-paper);
  border-bottom: 1px solid var(--kc-line);
}
.top,
.brand,
nav,
.appearance,
.picker,
button,
.section-head,
.eyebrow,
.actions,
.caption,
.sample,
footer,
footer span {
  display: flex;
  align-items: center;
}
.top,
.section-head,
footer {
  justify-content: space-between;
}
.top {
  width: min(94%, 75rem);
  min-height: 5rem;
  gap: 1rem;
  white-space: nowrap;
}
button:not(.kc-button) {
  border: none;
  padding: 0;
  background: none;
  color: inherit;
  cursor: pointer;
  font: inherit;
}
button:not(.kc-button):focus-visible {
  outline: 3px solid var(--kc-focus);
  outline-offset: 3px;
}
.top .brand {
  font: 600 2.25rem/1 var(--kc-title);
  letter-spacing: -0.02em;
  gap: 0.575rem;
  color: var(--kc-brand);
}
.top .menu {
  display: none;
}
nav {
  gap: clamp(1rem, 1.35vw, 1.35rem);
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
  inset: auto 0 0;
  background: var(--kc-gold);
  height: 2px;
}
.appearance {
  gap: 1.25rem;
}
.picker {
  position: relative;
  gap: 0.5rem;
  min-height: 2.75rem;
  font-size: 0.875rem;
  font-weight: 600;
}
.picker svg,
.mode svg {
  color: var(--kc-brand);
}
.picker .swatch {
  width: 1.125rem;
  height: 1.125rem;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--kc-brand) 55%, var(--kc-gold) 55%);
}
.picker select {
  position: absolute;
  width: 100%;
  height: 2.75rem;
  opacity: 0;
  inset-inline: 0;
  cursor: pointer;
}
.picker:has(select:focus-visible) {
  outline: 3px solid var(--kc-focus);
  outline-offset: 3px;
}
.picker:hover,
.top .mode:hover {
  color: var(--kc-brand);
}
.top .mode {
  gap: 0.5rem;
  min-height: 2.75rem;
  font-size: 0.875rem;
  font-weight: 600;
}
.mode::before {
  content: '';
  height: 1.5rem;
  margin-right: 0.5rem;
  width: 1px;
  background: var(--kc-line);
}
.mode svg {
  color: var(--kc-gold-ink);
}
main {
  padding-bottom: 4rem;
  outline: none;
}
main.container {
  padding-top: 2.5rem;
}
.cover {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  --paper-wash: linear-gradient(
    174deg,
    var(--kc-paper) 6%,
    var(--kc-canvas) 55%,
    color-mix(in srgb, var(--kc-gold) 18%, var(--kc-canvas))
  );
  background: var(--paper-wash);
}
.cover::after {
  content: '';
  display: block;
  height: 16px;
  position: relative;
  background:
    url('../../assets/brand/songket.svg') repeat-x center / 36px 16px,
    var(--kc-ink);
}
.showcase[data-kc-mode='purnama'] .cover {
  --near-bank: color-mix(in srgb, var(--kc-canvas), black 28%);
  --roof-trim: var(--kc-brand);
  --windows: #ffcf79;
}
.showcase[data-kc-mode='purnama'] .cover::after {
  background-color: var(--kc-paper);
}
.spread {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  align-items: center;
}
/* A curved paper edge keeps the lettering clear of the full-width scene. */
.panorama .intro::before {
  content: '';
  pointer-events: none;
  position: absolute;
  z-index: -1;
  inset: -20% -13% 12% -100vw;
  background: var(--paper-wash);
  border-bottom-right-radius: min(30vw, 29rem) 84%;
  box-shadow:
    0 0 0 2px var(--kc-gold),
    0 0 0 6px var(--kc-paper),
    0 0 0 7px var(--kc-gold);
}
.intro {
  position: relative;
  z-index: 1;
  padding-block: 3.5rem 7.5rem;
}
.eyebrow {
  font: 650 0.75rem/1.3 var(--kc-font);
  letter-spacing: 0.19em;
  text-transform: uppercase;
  color: var(--kc-gold-ink);
  gap: 0.95rem;
}
.eyebrow i {
  display: block;
  background: var(--kc-gold);
  mask: url('../../assets/brand/songket.svg') center / 3.25rem 1.45rem;
  width: 3.25rem;
  height: 0.9rem;
}
.cover h1 {
  display: flex;
  align-items: baseline;
  gap: 0.21em;
  font-size: clamp(3rem, 8.9vw, 7.5rem);
  color: var(--kc-brand);
  margin: 0.5rem 0 0.95rem -0.03em;
  line-height: 1.1;
  letter-spacing: -0.035em;
}
.cover bdi {
  font-size: 0.48em;
  color: var(--kc-gold-ink);
}
.intro p,
.hint {
  font-size: clamp(1rem, 1.38vw, 1.2rem);
  line-height: 1.6;
  letter-spacing: -0.01em;
  max-width: 26em;
  text-wrap: balance;
  margin: 0;
}
.intro p {
  max-width: 24em;
}
.actions {
  flex-wrap: wrap;
  gap: 0.5rem 1.65rem;
  margin-top: 1.85rem;
}
.actions .kc-button {
  gap: 1.125rem;
  padding-inline: 1.375rem;
  min-height: 3rem;
}
.showcase .jump {
  gap: 0.5rem;
  color: var(--kc-brand);
  font-size: 0.9375rem;
  font-weight: 650;
  min-height: 2.5rem;
}
.jump:hover {
  text-decoration: underline;
  text-underline-offset: 0.3em;
}
h2 {
  margin: 0;
  font: 700 clamp(2rem, 3.2vw, 2.75rem) / 1.1 var(--kc-display);
  letter-spacing: -0.025em;
}
.section-head {
  gap: 0.75rem;
  margin: 2.75rem 0 1.5rem;
  flex-wrap: wrap;
}
.specimens {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-block: 1px solid var(--kc-line);
  padding-block: 1.5rem;
}
.specimens button {
  flex-direction: column;
  gap: 1.125rem;
}
.specimens button + button {
  border-inline-start: 1px solid var(--kc-line);
}
.specimens button:hover {
  color: var(--kc-brand);
}
.caption {
  font: 700 1.5rem/1.2 var(--kc-display);
  letter-spacing: -0.015em;
  gap: 0.875rem;
}
.caption svg {
  color: var(--kc-gold-ink);
  transition: transform var(--kc-duration);
}
.specimens button:hover .caption svg {
  transform: translate(2px, -2px);
}
.sample {
  height: 6.25rem;
  width: 85%;
  justify-content: center;
  color: var(--kc-brand);
}
.colors span {
  width: 19%;
  max-width: 3.4rem;
  height: 76%;
  border-radius: 0.18rem;
  transform: rotate(calc(var(--tilt) * 9deg));
  transform-origin: center 135%;
  box-shadow: 0 0 0 2px var(--kc-canvas);
  margin-inline: -0.6rem;
  transition: transform var(--kc-duration);
}
.colors span::after {
  content: '';
  display: block;
  width: 0.375rem;
  height: 0.375rem;
  border-radius: 100%;
  background: var(--kc-canvas);
  margin: 0.6rem auto;
}
.specimens button:hover .colors span {
  transform: rotate(calc(var(--tilt) * 13deg));
}
.type {
  font: 600 clamp(3.25rem, 5.25vw, 4.5rem) / 1 var(--kc-title);
  gap: 0.42em;
}
.type span {
  letter-spacing: -0.04em;
}
.type bdi {
  color: var(--kc-clay);
  font: 500 0.9em/1.5 var(--kc-jawi);
}
.motifs {
  gap: 7%;
}
.motifs svg {
  width: 13%;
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
@container showcase (max-width: 78rem) {
  .mode span {
    display: none;
  }
  .appearance {
    gap: 0.9rem;
  }
  nav {
    gap: 1.1rem;
  }
}
@container showcase (max-width: 76rem) {
  .top {
    width: 89%;
    flex-wrap: wrap;
    gap: 0;
    padding-top: 0.75rem;
  }
  nav {
    order: 3;
    width: 100%;
    gap: 2.5vw;
    margin-top: 0.35rem;
  }
  .mode span {
    display: block;
  }
  .intro {
    padding-block: 2.75rem 6rem;
  }
  .panorama .intro::before {
    right: -16%;
    border-bottom-right-radius: 19vw 42%;
  }
  .actions {
    gap: 0.5rem 1rem;
  }
  .actions .kc-button {
    padding-inline: 0.95rem;
    gap: 0.5rem;
  }
  .intro p {
    max-width: 92%;
  }
  .showcase .jump {
    font-size: 0.875rem;
  }
}
@container showcase (max-width: 48rem) {
  .top {
    display: grid;
    grid-template-columns: 1fr auto auto auto;
    gap: 0 0.4rem;
    padding-block: 0.5rem;
    min-height: 3rem;
  }
  .top .brand {
    font-size: 1.85rem;
    gap: 0.375rem;
  }
  .top .brand img {
    width: 1.9rem;
    height: 1.9rem;
  }
  .appearance {
    display: contents;
  }
  .top .menu {
    display: flex;
    order: 3;
    width: 2.5rem;
    height: 2.75rem;
    justify-content: center;
  }
  .top .mode {
    width: 2.5rem;
    justify-content: center;
    order: 2;
  }
  .mode span,
  .mode::before {
    display: none;
  }
  nav,
  .collection-picker {
    display: none;
  }
  .expanded nav {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0;
    grid-column: 1 / -1;
    order: 4;
    padding-block: 0.25rem 0.625rem;
    border-block: 1px solid var(--kc-line);
  }
  nav button:not(.kc-button) {
    justify-content: center;
    font-size: 0.875rem;
  }
  .expanded .collection-picker {
    display: flex;
    justify-content: center;
    grid-column: 1 / -1;
    order: 5;
  }
  .spread {
    display: flex;
    flex-direction: column;
    text-align: center;
  }
  .intro {
    padding-block: 2.75rem 0;
  }
  .panorama .intro::before {
    inset: 0 auto -1.05rem 50%;
    width: 160vw;
    transform: translateX(-50%);
    border-radius: 0 0 50% 50% / 0 0 2.7rem 2.7rem;
  }
  .intro p {
    max-width: 26em;
    margin: 0 auto;
    font-size: 1rem;
  }
  .cover h1 {
    justify-content: center;
    font-size: clamp(3rem, 16vw, 6rem);
    margin: 0.6rem 0;
  }
  .eyebrow,
  .actions {
    justify-content: center;
  }
  .eyebrow {
    font-size: 0.68rem;
    gap: 0.6rem;
  }
  .eyebrow::after {
    content: '';
    width: 3.25rem;
    height: 0.9rem;
    background: var(--kc-gold);
    mask: url('../../assets/brand/songket.svg') center / 3.25rem 1.45rem;
  }
  .actions {
    margin-top: 1.25rem;
    gap: 0.5rem 1rem;
  }
  .spread .flight {
    width: min(100%, 29rem);
    margin: 0.75rem auto 0;
  }
  .panorama .spread .flight {
    /* Keep the scene controls in place when switching to and from Zamrud. */
    margin-block: 1.5rem -0.75rem;
  }
  .section-head {
    margin: 2rem 0 1rem;
    gap: 0.5rem;
  }
  .specimens {
    grid-template-columns: 1fr;
    padding: 0;
  }
  .specimens button {
    flex-direction: row;
    padding-block: 0.75rem;
    gap: 4%;
    justify-content: space-between;
  }
  .specimens button + button {
    border-inline-start: 0;
    border-top: 1px solid var(--kc-line);
  }
  .sample {
    width: 44%;
    height: 4.75rem;
  }
  .motifs svg {
    width: 16%;
  }
  .motifs {
    gap: 4%;
  }
  .colors span {
    margin-inline: -0.3rem;
    height: 58%;
    max-width: 2.2rem;
  }
  .colors span::after {
    width: 0.25rem;
    height: 0.25rem;
    margin-top: 0.3rem;
  }
  .type {
    font-size: 2.8rem;
  }
  .caption {
    width: 50%;
    justify-content: space-between;
    font-size: 1.25rem;
    gap: 0.25rem;
  }
  main {
    padding-bottom: 2rem;
  }
  main.container {
    padding-top: 1.5rem;
  }
}
@container showcase (max-width: 26rem) {
  .theme-name {
    display: none;
  }
  .picker {
    min-width: 2.75rem;
    justify-content: center;
    gap: 0.375rem;
  }
}
@container showcase (max-width: 25rem) {
  .actions .kc-button {
    padding-inline: 0.78rem;
    min-height: 2.75rem;
    font-size: 0.875rem;
  }
  .actions {
    gap: 0.25rem 0.875rem;
  }
  .showcase .jump {
    font-size: 0.8125rem;
    gap: 0.2rem;
  }
  .eyebrow {
    letter-spacing: 0.14em;
  }
  .cover h1 {
    font-size: 17vw;
  }
  nav button:not(.kc-button) {
    font-size: 0.8rem;
  }
}
@container showcase (width < 20rem) {
  .top {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    justify-items: center;
    row-gap: 0.375rem;
  }
  .top .brand {
    grid-column: 1 / -1;
  }
  .expanded nav {
    justify-self: stretch;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 5.75rem), 1fr));
  }
  .specimens button {
    flex-direction: column;
  }
  .sample,
  .caption {
    width: 100%;
    justify-content: center;
  }
}
</style>
