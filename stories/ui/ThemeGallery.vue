<script setup lang="ts">
import { computed, ref, useId, useTemplateRef, watch } from 'vue'
import {
  KcButton,
  KcIcon,
  KcTabs,
  KcTheme,
  palettes,
  collectionNames,
  collections,
  themeNames,
  type Mode,
  type ThemeName,
} from '../../index'
import CodeBlock from './CodeBlock.vue'
import FormatPicker from './FormatPicker.vue'
import { useExampleFormat } from './exampleFormat'
import ThemeArt from './ThemeArt.vue'
import { collectionGuide, themeGuide } from './themeGuide'
import { resolveCollection, type CollectionFilter } from './collection'

const props = defineProps<{ collection: CollectionFilter; theme: ThemeName; mode: Mode }>()
const emit = defineEmits<{ filter: [collection: CollectionFilter]; select: [name: ThemeName] }>()
const tabs = [
  { value: 'all', label: 'All' },
  ...collectionNames.map((value) => ({ value, label: collectionGuide[value].name })),
]
const query = ref('')
const search = useTemplateRef<HTMLInputElement>('search')
function clearSearch() {
  query.value = ''
  search.value?.focus()
}
watch(
  () => props.collection,
  () => {
    query.value = ''
  },
)
const groups = computed(() => {
  const term = query.value.trim().toLowerCase()
  const keys = props.collection === 'all' ? collectionNames : [props.collection]
  return keys
    .map((key) => {
      const info = collectionGuide[key]
      const themes = collections[key].filter((name) => {
        const theme = themeGuide[name]
        return [
          info.name,
          info.title,
          theme.name,
          theme.inspiration,
          palettes[name][props.mode].brand,
        ].some((text) => text.toLowerCase().includes(term))
      })
      return { key, info, themes }
    })
    .filter((section) => section.themes.length)
})
const count = computed(() =>
  groups.value.reduce((sum, section) => sum + section.themes.length, 0),
)
const group = useId()
const roles = ['brand', 'gold', 'clay', 'tint', 'soft'] as const
const format = useExampleFormat()
const example = computed(() =>
  format.value === 'web'
    ? `<kc-theme theme="${props.theme}" mode="${props.mode}">
  <kc-button>Save</kc-button>
</kc-theme>`
    : `<KcTheme theme="${props.theme}" mode="${props.mode}">
  <KcButton>Save</KcButton>
</KcTheme>`,
)
</script>

<template>
  <section class="theme-gallery">
    <div class="intro">
      <div>
        <h1 class="kc-title">Themes</h1>
        <p>
          Explore {{ themeNames.length }} palettes in {{ collectionNames.length }} collections.
          Choose a collection to preview its colors in
          {{ mode === 'suria' ? 'Suria (light)' : 'Purnama (dark)' }}.
        </p>
        <slot />
      </div>
      <div class="theme-example">
        <FormatPicker v-model="format" />
        <CodeBlock :key="example" :code="example" />
      </div>
    </div>

    <div class="browser">
      <label class="search">
        <KcIcon name="search" :size="18" />
        <input
          ref="search"
          v-model="query"
          type="search"
          aria-label="Find a theme"
          placeholder="Search themes or colors"
        />
      </label>
      <p class="sr-only" role="status">
        {{ count }} {{ count === 1 ? 'theme' : 'themes' }} found
      </p>
      <KcTabs
        label="Theme collections"
        :items="tabs"
        :model-value="collection"
        @update:model-value="emit('filter', resolveCollection($event))"
      >
        <template v-for="tab in tabs" :key="tab.value" #[tab.value]>
          <template v-if="tab.value === collection">
            <div v-if="groups.length" role="radiogroup" aria-label="Choose a theme">
              <section
                v-for="{ key, info, themes } in groups"
                :key="key"
                class="collection"
                :aria-labelledby="group + '-title-' + key"
              >
                <div class="collection-head">
                  <span class="motif"><KcIcon :name="info.icon" :size="29" /></span>
                  <div>
                    <h2 :id="group + '-title-' + key">
                      {{ info.name }} <span>{{ info.title }}</span>
                    </h2>
                    <p>{{ info.introduction }}</p>
                  </div>
                </div>
                <div class="choices" :class="{ odd: themes.length % 2 === 1 }">
                  <KcTheme
                    v-for="name in themes"
                    :key="name"
                    :theme="name"
                    :mode="mode"
                    class="tile"
                  >
                    <label class="preview" :class="{ selected: theme === name }">
                      <span class="art" aria-hidden="true">
                        <ThemeArt :theme="name" />
                      </span>
                      <span class="details">
                        <span class="heading">
                          {{ themeGuide[name].name }}
                          <span class="kc-choice">
                            <input
                              class="kc-choice__input"
                              type="radio"
                              :name="group"
                              :value="name"
                              :checked="theme === name"
                              :aria-label="themeGuide[name].name"
                              :aria-describedby="group + '-' + name"
                              @change="emit('select', name)"
                            />
                            <span class="kc-choice__face">
                              <KcIcon v-if="theme === name" name="check" :size="16" />
                            </span>
                          </span>
                        </span>
                        <span :id="group + '-' + name" class="inspiration">
                          {{ themeGuide[name].inspiration }}
                        </span>
                        <span class="colors">
                          <span class="strip" aria-hidden="true">
                            <span
                              v-for="role in roles"
                              :key="role"
                              :style="{ backgroundColor: palettes[name][mode][role] }"
                            />
                          </span>
                          <code>{{ palettes[name][mode].brand.toUpperCase() }}</code>
                        </span>
                      </span>
                    </label>
                  </KcTheme>
                </div>
              </section>
            </div>
            <div v-else class="empty">
              <p>No themes match “{{ query.trim() }}”. Try a different color or theme name.</p>
              <KcButton variant="secondary" @click="clearSearch">Clear search</KcButton>
            </div>
          </template>
        </template>
      </KcTabs>
    </div>
  </section>
</template>

<style scoped>
.theme-gallery {
  max-width: 68rem;
  margin-inline: auto;
  color: var(--kc-ink);
  font: 400 1rem/1.55 var(--kc-font);
  overflow-wrap: anywhere;
}
.browser {
  position: relative;
  container-type: inline-size;
}
.search {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border: 1px solid var(--kc-edge);
  background: var(--kc-paper);
  color: var(--kc-muted);
  border-radius: var(--kc-radius);
  padding-inline: 0.875rem;
  box-sizing: border-box;
  min-height: 2.875rem;
  margin-bottom: 0.75rem;
}
.search input {
  appearance: none;
  width: 100%;
  min-width: 0;
  padding: 0;
  font: inherit;
  color: var(--kc-ink);
  background: none;
  border: 0;
  outline: 0;
}
.search input::placeholder {
  color: var(--kc-muted);
}
.search:focus-within,
.browser :deep(.kc-tabs__panel:focus-visible) {
  outline: 3px solid var(--kc-focus);
  outline-offset: 3px;
}
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.browser :deep(.kc-tabs__list) {
  flex-wrap: wrap;
}
.browser :deep(.kc-tabs__tab) {
  padding-inline: 0.8rem;
  /* Foregrounds and surfaces must switch modes on the same frame. */
  transition: none;
}
@container (min-width: 61rem) {
  .search {
    position: absolute;
    right: 0;
    top: 0;
    width: 17rem;
    margin: 0;
    font-size: 0.9375rem;
  }
  .browser :deep(.kc-tabs__list) {
    margin-right: 18rem;
  }
}
.collection + .collection {
  border-top: 1px solid var(--kc-line);
  margin-top: 2.5rem;
  padding-top: 0.75rem;
}
.collection-head {
  display: flex;
  gap: 1rem;
  align-items: center;
  margin: 1.875rem 0 1.25rem;
}
.motif {
  display: grid;
  place-items: center;
  flex: none;
  width: 3.5rem;
  aspect-ratio: 1;
  background: var(--kc-tint);
  border-radius: 50%;
  color: var(--kc-brand);
}
.collection h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.25rem 0.875rem;
  margin: 0;
  font: 700 2.125rem/1.15 var(--kc-display);
  letter-spacing: -0.015em;
}
.collection h2 span {
  font: 600 0.875rem/1.35 var(--kc-font);
  letter-spacing: normal;
  color: var(--kc-gold-ink);
}
.collection-head p {
  margin: 0.375rem 0 0;
  max-width: none;
  font-size: 0.9375rem;
}
.empty {
  text-align: center;
  padding: 2.5rem 0;
}
.empty p {
  margin: 0 auto 1rem;
}
.intro,
.choices {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 26rem), 1fr));
  gap: 1.25rem;
}
.intro {
  align-items: center;
  margin-bottom: 2rem;
}
.theme-example {
  min-width: 0;
  display: grid;
  gap: 0.75rem;
}
p {
  margin: 0.625rem 0 0;
  max-width: 44ch;
  color: var(--kc-muted);
}
.tile {
  display: grid;
  border-radius: var(--kc-radius-lg);
  container-type: inline-size;
  min-width: 0;
}
.preview {
  display: grid;
  cursor: pointer;
  grid-template-columns: min(30%, 10rem) minmax(0, 1fr);
  border-radius: var(--kc-radius-lg);
  border: 1px solid var(--kc-line);
  overflow: hidden;
  background: var(--kc-paper);
  transition:
    border-color var(--kc-duration),
    box-shadow var(--kc-duration);
}
.art {
  --thread: color-mix(in srgb, var(--kc-gold), var(--kc-on-brand) 22%);
  display: grid;
  place-items: center;
  position: relative;
  padding-block: 1.625rem;
  background: var(--kc-brand);
  color: var(--kc-on-brand);
}
[data-kc-mode='purnama'].tile .art {
  --thread: color-mix(in srgb, var(--kc-gold), var(--kc-on-brand) 60%);
}
.art::before,
.art::after {
  content: '';
  position: absolute;
  inset-inline: 0;
  height: 1.125rem;
  background: var(--thread);
  mask: url('../../assets/brand/songket.svg') center / auto 100% repeat-x;
  opacity: 0.65;
}
.art::before {
  top: 0.25rem;
}
.art::after {
  bottom: 0.25rem;
}
.art svg {
  display: block;
  width: min(94%, 8.5rem);
  stroke: currentColor;
  fill: none;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.details {
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.5rem;
  padding: clamp(1rem, 4cqi, 1.5rem);
}
.heading,
.colors {
  display: flex;
  align-items: center;
}
.heading {
  justify-content: space-between;
  gap: 0.5rem;
  font: 700 1.875rem/1.15 var(--kc-display);
  color: var(--kc-brand);
  letter-spacing: -0.015em;
}
.kc-choice__face {
  border-radius: 50%;
}
.inspiration {
  font-size: 0.9375rem;
  color: var(--kc-muted);
}
.colors {
  margin-top: auto;
  padding-top: 0.625rem;
  gap: 0.75rem;
  flex-wrap: wrap;
}
.strip {
  display: flex;
  width: min(100%, 8rem);
  height: 1.125rem;
  border-radius: var(--kc-radius-sm);
  overflow: hidden;
}
.strip span {
  flex: 1;
}
code {
  font: 0.8125rem var(--kc-mono);
  color: var(--kc-muted);
}
.preview:hover {
  border-color: var(--kc-brand);
  box-shadow: var(--kc-shadow);
}
.preview.selected {
  border-color: var(--kc-brand);
  box-shadow: inset 0 0 0 2px var(--kc-brand);
}
.preview:has(input:focus-visible) {
  outline: 3px solid var(--kc-focus);
  outline-offset: 3px;
}
@container (min-width: 55rem) {
  .odd {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
  .odd .tile {
    grid-column: span 3;
  }
  .odd .tile:nth-last-child(-n + 3) {
    grid-column: span 2;
  }
  .odd .tile:only-child {
    grid-column: 1 / -1;
  }
}
@container (max-width: 34rem) {
  .collection-head {
    align-items: flex-start;
    gap: 0.75rem;
  }
  .motif {
    width: 2.625rem;
  }
  .collection h2 {
    font-size: 1.75rem;
  }
  .browser :deep(.kc-tabs__tab) {
    flex: 1 0 20%;
    min-width: max-content;
    font-size: 0.875rem;
    padding-inline: 0.25rem;
  }
}
@container (max-width: 23rem) {
  .heading {
    font-size: 1.5rem;
  }
  .strip {
    width: min(100%, 6rem);
  }
}
@container (max-width: 23rem) {
  .trio .preview {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto 1fr;
  }
  .trio .art {
    padding: 1rem 0;
  }
  .trio .art svg {
    width: 6.75rem;
  }
}
@container (max-width: 19rem) {
  .preview {
    grid-template-columns: minmax(0, 1fr);
  }
  .art {
    padding: 0;
  }
  .art svg {
    width: 6.5rem;
  }
  .art::before,
  .art::after {
    display: none;
  }
}
@media (forced-colors: active) {
  .preview.selected {
    outline: 2px solid Highlight;
  }
}
</style>
