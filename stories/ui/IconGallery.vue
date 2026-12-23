<script setup lang="ts">
import { computed, nextTick, ref, useId, useTemplateRef } from 'vue'
import KcCheckbox from '../../components/KcCheckbox.vue'
import KcIcon, { galleryIcons, type GalleryIconName } from '../../components/KcIcon.vue'
import KcTextField from '../../components/KcTextField.vue'
import { extraIcons, extraMotifs } from '../../utils/extra-icons'

const motifs: GalleryIconName[] = [
  'wau',
  'bunga',
  'songket',
  'ketupat',
  'gasing',
  'perahu',
  'padi',
  'pelita',
  'anyaman',
  ...extraMotifs,
]
const others = (Object.keys(galleryIcons) as GalleryIconName[])
  .filter((name) => !motifs.includes(name))
  .sort()
const names = [...motifs, ...others]
const query = ref('')
const motifsOnly = ref(false)
const matches = computed(() => {
  const search = query.value.trim().toLowerCase().replace(/\s+/g, '-')
  return (motifsOnly.value ? motifs : names).filter((name) => name.includes(search))
})
const selected = ref<GalleryIconName>('wau')
const isExtra = computed(() => Object.hasOwn(extraIcons, selected.value))
const setupId = useId()
const snippet = computed(() => `<kc-icon name="${selected.value}"></kc-icon>`)
const codeInput = useTemplateRef<HTMLInputElement>('codeInput')
const copied = ref(false)
const manual = ref(false)

async function copyIcon(name: GalleryIconName) {
  selected.value = name
  copied.value = false
  manual.value = false
  const markup = snippet.value
  try {
    await navigator.clipboard.writeText(markup)
    if (snippet.value === markup) copied.value = true
  } catch {
    if (snippet.value !== markup) return
    manual.value = true
    await nextTick()
    codeInput.value?.focus()
    codeInput.value?.select()
  }
}
</script>

<template>
  <section class="kc-gallery">
    <h1 class="kc-title">Icons</h1>
    <p>
      Explore {{ motifs.length }} Malaysian motifs and {{ others.length }} everyday icons. Choose
      an icon to copy its HTML.
    </p>
    <div class="kc-gallery__tools">
      <KcTextField
        v-model="query"
        icon="search"
        label="Find an icon"
        placeholder="Try songket or arrow"
        type="search"
      />
      <label class="kc-gallery__snippet">
        <span role="status">
          <template v-if="manual">Select and copy the code below</template>
          <template v-else-if="copied">Copied {{ selected }}</template>
          <template v-else>HTML markup</template>
        </span>
        <input
          ref="codeInput"
          aria-label="HTML markup"
          :aria-describedby="setupId"
          readonly
          :value="snippet"
          @focus="codeInput?.select()"
        />
      </label>
    </div>
    <div class="kc-gallery__filter">
      <KcCheckbox v-model="motifsOnly" label="Malaysian motifs only" />
      <span class="kc-gallery__count" role="status">
        {{ matches.length }} of {{ names.length }} icons
      </span>
    </div>
    <div :id="setupId" class="kc-gallery__setup">
      <strong>{{ selected }} · {{ isExtra ? 'Extra icons' : 'Core icons' }}</strong>
      <template v-if="isExtra">
        <code>import { defineExtraIcons } from '@kaikid/kencana/plus'</code>
        <span>Call <code>defineExtraIcons()</code> before <code>defineKencana()</code>.</span>
      </template>
      <template v-else>
        <code>import { defineKencana } from '@kaikid/kencana'</code>
        <span>Call <code>defineKencana()</code> once in your app.</span>
      </template>
    </div>
    <div v-if="matches.length" class="kc-gallery__grid">
      <button
        v-for="name in matches"
        :key="name"
        type="button"
        :class="{ 'kc-gallery__selected': name === selected }"
        :aria-label="`Copy ${name} icon markup`"
        @click="copyIcon(name)"
      >
        <KcIcon :name="name" :size="28" />
        <span>{{ name }}</span>
        <KcIcon
          v-if="name === selected && copied"
          class="kc-gallery__tick"
          name="check"
          :size="16"
        />
      </button>
    </div>
    <p v-else-if="motifsOnly">
      No motifs match your search. Clear the filter to search all icons.
    </p>
    <p v-else>No icons match your search. Try a shorter name.</p>
  </section>
</template>

<style scoped>
.kc-gallery {
  max-width: 68rem;
  margin: 0 auto;
  color: var(--kc-ink);
  font-family: var(--kc-font);
}
p {
  margin: 0.5rem 0 1.5rem;
  line-height: 1.55;
  color: var(--kc-muted);
}
.kc-gallery__tools {
  margin-top: 1rem;
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(19rem, 100%), 1fr));
  align-items: end;
}
.kc-gallery__snippet {
  display: grid;
  gap: var(--kc-space-2);
  line-height: 1.5;
  font-size: 0.9375rem;
  font-weight: 600;
}
.kc-gallery__snippet input {
  box-sizing: border-box;
  min-width: 0;
  width: 100%;
  padding: 0 0.75rem;
  height: 2.75rem;
  border: 1px solid var(--kc-line);
  border-radius: var(--kc-radius);
  background: var(--kc-soft);
  color: var(--kc-ink);
  font: 0.8125rem var(--kc-mono);
}
.kc-gallery__filter,
.kc-gallery__setup {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1rem;
  margin: 1rem 0;
}
.kc-gallery__count {
  font: 0.8125rem var(--kc-mono);
  color: var(--kc-muted);
}
.kc-gallery__setup {
  padding: 0.875rem 1rem;
  background: var(--kc-soft);
  border-radius: var(--kc-radius);
  font-size: 0.875rem;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
.kc-gallery__setup strong {
  color: var(--kc-brand);
}
.kc-gallery__setup code {
  font: 0.8125rem var(--kc-mono);
}
@media (min-height: 36rem) {
  .kc-gallery__setup {
    position: sticky;
    top: 0.5rem;
    z-index: 1;
    box-shadow: var(--kc-shadow);
  }
  .kc-gallery__grid button {
    scroll-margin-top: 9rem;
  }
}
.kc-gallery__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(7.5rem, 100%), 1fr));
  gap: 0.625rem;
}
button {
  position: relative;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 1rem;
  min-height: 7rem;
  padding: 0.5rem;
  border: 1px solid var(--kc-line);
  border-radius: var(--kc-radius);
  background: var(--kc-paper);
  color: var(--kc-ink);
  cursor: pointer;
  font: 0.75rem var(--kc-mono);
  overflow-wrap: anywhere;
}
button:hover,
.kc-gallery__selected {
  background: var(--kc-tint);
  color: var(--kc-brand);
  border-color: currentColor;
}
.kc-gallery__tick {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
}
:is(button, input):focus-visible {
  outline: 3px solid var(--kc-focus);
  outline-offset: 2px;
}
</style>
