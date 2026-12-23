<script setup lang="ts">
import { computed, ref } from 'vue'
import { palettes, type ThemeName, type Mode } from '../../composables/generated/tokens'
import { KcButton, KcIcon } from '../../components'
import { contrast, controlPairs, textPairs } from '../../utils/contrast'
import { themeGuide } from './themeGuide'
import CodeBlock from './CodeBlock.vue'

const props = defineProps<{ theme: ThemeName; mode: Mode }>()
const fields = {
  brand: 'Brand',
  'on-brand': 'Button text',
  'brand-hover': 'Button hover',
  ink: 'Body text',
  paper: 'Paper',
  focus: 'Focus ring',
} as const
type Token = keyof typeof fields
type Draft = Partial<Record<Token, string>>
const drafts = ref<Record<string, Draft>>({})
const scope = computed(() => props.theme + '-' + props.mode)
const draft = computed(() => drafts.value[scope.value] ?? {})
const original = computed(() => palettes[props.theme][props.mode])
const valid = (color: string) => /^#[a-f0-9]{6}$/i.test(color)
const tokens = Object.keys(fields) as Token[]
const invalid = computed(() =>
  tokens.filter((key) => !valid(draft.value[key] ?? original.value[key])),
)
const colors = computed(() => {
  const overrides: Draft = {}
  for (const key of tokens) {
    const value = draft.value[key]
    if (value && valid(value)) overrides[key] = value.toLowerCase()
  }
  return { ...original.value, ...overrides }
})
function edit(key: Token, event: Event) {
  drafts.value[scope.value] = {
    ...draft.value,
    [key]: (event.target as HTMLInputElement).value.trim(),
  }
}
const checks = computed(() =>
  [
    ...textPairs.map(([fg, bg]) => ({ fg, bg, minimum: 4.5 })),
    ...controlPairs.map(([fg, bg]) => ({ fg, bg, minimum: 3 })),
  ].map((pair) => ({ ...pair, ratio: contrast(colors.value[pair.fg], colors.value[pair.bg]) })),
)
const failures = computed(() => checks.value.filter((pair) => pair.ratio < pair.minimum))
const variables = computed(() =>
  Object.fromEntries(tokens.map((key) => ['--kc-' + key, colors.value[key]])),
)
const css = computed(() =>
  [
    '.studio[data-kc-theme="' + props.theme + '"][data-kc-mode="' + props.mode + '"] {',
    ...Object.entries(variables.value).map(([key, color]) => '  ' + key + ': ' + color + ';'),
    '}',
  ].join('\n'),
)
const saved = ref(false)
</script>
<template>
  <section class="builder" aria-label="Theme builder">
    <h2>Theme builder</h2>
    <p>
      Adjust {{ themeGuide[theme].name }} in {{ mode === 'suria' ? 'Suria' : 'Purnama' }}. Each
      theme and mode keeps its own draft while this panel is open.
    </p>
    <div class="workbench">
      <div class="fields">
        <div v-for="(label, key) in fields" :key="key" class="field">
          <input
            type="color"
            :aria-label="'Choose ' + label"
            :value="colors[key]"
            @input="edit(key, $event)"
          />
          <label
            >{{ label }}
            <input
              type="text"
              :value="draft[key] ?? colors[key]"
              maxlength="7"
              spellcheck="false"
              :aria-invalid="invalid.includes(key)"
              @input="edit(key, $event)"
            />
          </label>
        </div>
      </div>
      <div class="sample" :style="variables">
        <KcIcon name="anyaman" :size="42" />
        <strong>Weaving with pandan</strong>
        <span>Saturday · 10 am · Kota Bharu</span>
        <KcButton :icon="saved ? 'check' : 'heart'" @click="saved = !saved">{{
          saved ? 'Saved' : 'Save workshop'
        }}</KcButton>
      </div>
    </div>
    <div class="actions">
      <KcButton variant="secondary" size="sm" @click="delete drafts[scope]"
        >Reset colors</KcButton
      >
      <a
        v-if="!invalid.length"
        :href="'data:text/css;charset=utf-8,' + encodeURIComponent(css)"
        :download="'kencana-' + scope + '.css'"
        >Download CSS</a
      >
    </div>
    <div role="status">
      <p v-if="invalid.length">
        Use a six-digit hex color such as #075449 for
        {{ invalid.map((key) => fields[key]).join(', ') }}.
      </p>
      <p v-else-if="!failures.length">
        All {{ checks.length }} contrast pairs pass the color checks.
      </p>
      <template v-else>
        <p>
          Review {{ failures.length }} contrast
          {{ failures.length === 1 ? 'pair' : 'pairs' }} before using this palette.
        </p>
        <ul>
          <li v-for="pair in failures" :key="pair.fg + pair.bg">
            {{ pair.fg }} on {{ pair.bg }} · {{ pair.ratio.toFixed(2) }} to 1 (minimum
            {{ pair.minimum }} to 1)
          </li>
        </ul>
      </template>
    </div>
    <template v-if="!invalid.length">
      <p>
        Load this CSS after Kencana. Add <code>class="studio"</code> to the
        <code>kc-theme</code> element using this palette and mode.
      </p>
      <CodeBlock :key="css" :code="css" />
    </template>
  </section>
</template>
<style scoped>
.builder {
  min-width: 0;
  max-width: 62rem;
  margin: 2rem auto;
  padding: clamp(0.875rem, 3vw, 2rem);
  color: var(--kc-ink);
  background: var(--kc-soft);
  border: 1px solid var(--kc-line);
  border-radius: var(--kc-radius-lg);
  overflow-wrap: anywhere;
}
.builder h2,
.sample strong {
  font: 700 2rem/1.12 var(--kc-display);
  margin: 0;
}
.builder p {
  margin: 0.625rem 0 1.125rem;
}
.workbench,
.fields {
  display: grid;
  gap: 0.875rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
}
.fields {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
}
.field,
.actions {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  flex-wrap: wrap;
}
.actions {
  margin: 1rem 0;
}
a {
  color: var(--kc-brand);
  font-weight: 650;
}
label {
  /* Keep room for a complete hex value beside the color picker or on its own line. */
  flex: 1 1 5.5rem;
  font-size: 0.875rem;
  font-weight: 600;
  min-width: 0;
}
input {
  display: block;
  box-sizing: border-box;
  color: var(--kc-ink);
  background: var(--kc-paper);
  border: 1px solid var(--kc-edge);
  border-radius: var(--kc-radius-sm);
}
input:focus-visible,
a:focus-visible {
  outline: 2px solid var(--kc-focus);
  outline-offset: 2px;
}
input[type='color'] {
  width: 2.75rem;
  height: 2.75rem;
  padding: 0.125rem;
  flex: none;
  cursor: pointer;
}
input[type='text'] {
  width: 100%;
  font: 1rem/1.4 var(--kc-mono);
  padding: 0.45rem;
  margin-top: 0.25rem;
}
[aria-invalid='true'] {
  border-color: var(--kc-danger);
}
.sample {
  display: grid;
  justify-items: start;
  align-content: center;
  gap: 0.875rem;
  min-width: 0;
  background: var(--kc-paper);
  color: var(--kc-ink);
  padding: clamp(1rem, 3vw, 2rem);
  border-radius: var(--kc-radius);
}
.sample > :first-child {
  color: var(--kc-brand);
}
</style>
