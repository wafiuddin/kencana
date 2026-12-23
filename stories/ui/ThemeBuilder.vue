<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { palettes, type ThemeName, type Mode } from '../../composables/generated/tokens'
import { KcButton, KcIcon } from '../../components'
import { contrast, controlPairs, textPairs } from '../../utils/contrast'
import { themeGuide } from './themeGuide'
import {
  cssRule,
  fields,
  modes,
  parseProject,
  projectFor,
  tokens,
  valid,
  type Draft,
  type Token,
} from './themeProject'
import CodeBlock from './CodeBlock.vue'

const props = defineProps<{ theme: ThemeName; mode: Mode }>()
const drafts = ref<Record<string, Draft>>({})
const editing = ref(props.mode)
const scope = computed(() => props.theme + '-' + editing.value)
const project = computed(() =>
  projectFor(
    props.theme,
    drafts.value[props.theme + '-suria'],
    drafts.value[props.theme + '-purnama'],
  ),
)
const draft = computed(() => project.value[editing.value])
const invalid = computed(() => tokens.filter((key) => !valid(draft.value[key])))
const invalidModes = computed(() =>
  modes.filter((mode) => tokens.some((key) => !valid(project.value[mode][key]))),
)
const colors = computed(() => {
  const overrides: Draft = {}
  for (const key of tokens) {
    const value = draft.value[key]
    if (value && valid(value)) overrides[key] = value.toLowerCase()
  }
  return { ...palettes[props.theme][editing.value], ...overrides }
})
const message = ref('')
// An older read must not overwrite later edits, resets, theme changes or another import.
let revision = 0
function changed() {
  revision++
  message.value = ''
}
watch(
  () => [props.theme, props.mode],
  () => {
    editing.value = props.mode
    changed()
  },
)
function edit(key: Token, event: Event) {
  changed()
  drafts.value[scope.value] = {
    ...drafts.value[scope.value],
    [key]: (event.target as HTMLInputElement).value.trim(),
  }
}
function reset() {
  changed()
  delete drafts.value[scope.value]
}
async function load(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  input.value = ''
  const current = ++revision
  if (file.size > 16384) {
    message.value = 'Choose a project file up to 16 KiB. Your drafts are unchanged.'
    return
  }
  message.value = 'Reading project…'
  try {
    const text = await file.text()
    if (current !== revision) return
    const imported = parseProject(text, props.theme)
    drafts.value = {
      ...drafts.value,
      [props.theme + '-suria']: imported.suria,
      [props.theme + '-purnama']: imported.purnama,
    }
    message.value = 'Imported Suria and Purnama for ' + themeGuide[props.theme].name + '.'
  } catch {
    if (current === revision)
      message.value =
        'Choose a valid ' +
        themeGuide[props.theme].name +
        ' project with both modes. Your drafts are unchanged.'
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
const css = computed(() => cssRule(project.value, editing.value))
const both = computed(() => modes.map((mode) => cssRule(project.value, mode)).join('\n\n'))
const saved = ref(false)
</script>
<template>
  <section class="builder" aria-label="Theme builder">
    <h2>Theme builder</h2>
    <p>
      Adjust {{ themeGuide[theme].name }} in {{ editing === 'suria' ? 'Suria' : 'Purnama' }}. Each
      theme and mode keeps its own draft while this panel is open.
    </p>
    <div class="modes" role="group" aria-label="Edit mode">
      <KcButton
        v-for="name in modes"
        :key="name"
        size="sm"
        :variant="editing === name ? 'primary' : 'secondary'"
        :aria-pressed="editing === name"
        :icon="name === 'suria' ? 'sun' : 'moon'"
        @click="editing = name"
        >{{ name === 'suria' ? 'Suria' : 'Purnama' }}</KcButton
      >
    </div>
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
              :value="draft[key]"
              maxlength="7"
              spellcheck="false"
              :aria-invalid="invalid.includes(key)"
              @input="edit(key, $event)"
            />
          </label>
        </div>
      </div>
      <div class="sample" :data-kc-theme="theme" :data-kc-mode="editing" :style="variables">
        <KcIcon name="anyaman" :size="42" />
        <strong>Weaving with pandan</strong>
        <span>Saturday · 10 am · Kota Bharu</span>
        <KcButton :icon="saved ? 'check' : 'heart'" @click="saved = !saved">{{
          saved ? 'Saved' : 'Save workshop'
        }}</KcButton>
      </div>
    </div>
    <div class="actions">
      <KcButton variant="secondary" size="sm" @click="reset">Reset colors</KcButton>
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
    <div class="project">
      <h3>Both modes</h3>
      <p>
        Save an editable {{ themeGuide[theme].name }} project or download both CSS rules.
        Importing a project replaces both drafts for this theme.
      </p>
      <p v-if="invalidModes.length">
        Correct the hex colors in
        {{
          invalidModes.map((name) => (name === 'suria' ? 'Suria' : 'Purnama')).join(' and ')
        }}
        to download both modes.
      </p>
      <div v-else class="actions">
        <a
          :href="
            'data:application/json;charset=utf-8,' +
            encodeURIComponent(JSON.stringify(project, null, 2))
          "
          :download="'kencana-' + theme + '.json'"
          >Download project JSON</a
        >
        <a
          :href="'data:text/css;charset=utf-8,' + encodeURIComponent(both)"
          :download="'kencana-' + theme + '.css'"
          >Download both modes as CSS</a
        >
      </div>
      <label
        >Import project JSON
        <input type="file" accept=".json,application/json" @change="load" />
      </label>
      <div role="status">{{ message }}</div>
    </div>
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
.modes,
.actions {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  flex-wrap: wrap;
}
.actions,
.modes {
  margin: 1rem 0;
}
.project {
  margin-block-start: 1.5rem;
  border-block-start: 1px solid var(--kc-line);
}
.project h3 {
  font: 700 1.5rem/1.2 var(--kc-display);
  margin: 1rem 0 0;
}
input[type='file'] {
  font: inherit;
  width: min(100%, 22rem);
  margin: 0.375rem 0;
  padding: 0.5rem;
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
