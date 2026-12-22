<script setup lang="ts">
import { computed, nextTick, ref, useTemplateRef, watch } from 'vue'
import KcIcon from '../../components/KcIcon.vue'
import KcTextField from '../../components/KcTextField.vue'
import { icons, type IconName } from '../../utils/icons'
import FormatPicker from './FormatPicker.vue'
import { useExampleFormat } from './exampleFormat'

const motifs: IconName[] = [
  'wau',
  'bunga',
  'songket',
  'ketupat',
  'gasing',
  'perahu',
  'padi',
  'pelita',
]
const others = (Object.keys(icons) as IconName[]).filter((name) => !motifs.includes(name)).sort()
const names = [...motifs, ...others]
const query = ref('')
const matches = computed(() => {
  const search = query.value.trim().toLowerCase().replace(/\s+/g, '-')
  return names.filter((name) => name.includes(search))
})
const selected = ref<IconName>('wau')
const format = useExampleFormat()
const snippet = computed(() =>
  format.value === 'web'
    ? `<kc-icon name="${selected.value}"></kc-icon>`
    : `<KcIcon name="${selected.value}" />`,
)
const codeInput = useTemplateRef<HTMLInputElement>('codeInput')
const copied = ref(false)
const manual = ref(false)
watch(format, () => {
  copied.value = false
  manual.value = false
})

async function copyIcon(name: IconName) {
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
      Explore eight Malaysian motifs and the everyday icons below. Choose an icon to copy its
      markup.
    </p>
    <FormatPicker v-model="format" />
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
          <template v-else>{{ format === 'web' ? 'HTML' : 'Vue' }} markup</template>
        </span>
        <input ref="codeInput" readonly :value="snippet" @focus="codeInput?.select()" />
      </label>
    </div>
    <p class="kc-gallery__count" role="status">
      {{ matches.length }} of {{ names.length }} icons
    </p>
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
.kc-gallery__count {
  margin: 1.5rem 0 0.75rem;
  font: 0.8125rem var(--kc-mono);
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
