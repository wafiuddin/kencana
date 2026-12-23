<script setup lang="ts">
import { computed, onMounted, ref, useId, watch } from 'vue'
import { KcIcon } from '../../components'
import { defineKencana } from '../../web/index'
import { defineKencanaPlus } from '../../web/plus'
import { catalogue, isNewSample, type KencanaTag } from './catalogue'
import { specimen, registrationName, isOptionalTag } from './collectionExamples'
import CodeBlock from './CodeBlock.vue'

const props = defineProps<{ tag: KencanaTag; detail: boolean; compact?: boolean }>()
defineEmits<{ open: [] }>()
const item = computed(() => catalogue[props.tag])
const titles: Partial<Record<KencanaTag, string>> = {
  'kc-button': 'Buttons',
  'kc-switch': 'Form controls',
  'kc-progress': 'Status & progress',
}
const title = computed(() => (props.compact ? titles[props.tag] : item.value.title))
const alternate = ref(false)
const show = ref(false)
const codeId = useId()
const version = ref(0)
const code = computed(() =>
  isNewSample(props.tag) ? specimen(props.tag, alternate.value).code : item.value.html,
)
const registration = computed(() => registrationName(props.tag) + '()')
const attributes = ref<string[]>([])
const properties = ref<string[]>([])
function loadAttributes() {
  if (!props.detail) return
  defineKencanaPlus()
  defineKencana()
  const component = customElements.get(props.tag) as CustomElementConstructor & {
    observedAttributes?: string[]
    upgradeProperties?: string[]
  }
  attributes.value = component.observedAttributes ?? []
  properties.value = component.upgradeProperties ?? []
}
onMounted(loadAttributes)
watch(() => props.detail, loadAttributes)
</script>
<template>
  <section :class="{ compact, guide: detail }" :data-tag="tag">
    <div v-if="!detail" class="heading">
      <h3 v-if="compact">{{ title }}</h3>
      <h2 v-else>
        <button
          type="button"
          :aria-label="'Open ' + title + ' guide'"
          :data-guide="tag"
          @click="$emit('open')"
        >
          {{ title }}<KcIcon name="arrow-up-right" :size="17" />
        </button>
      </h2>
      <button
        type="button"
        :aria-label="(show ? 'Hide' : 'Show') + ' ' + title + ' code'"
        :aria-controls="show ? codeId : undefined"
        :aria-expanded="show"
        @click="show = !show"
      >
        <KcIcon :name="show ? 'chevron-up' : 'code'" :size="16" /> Code
      </button>
    </div>
    <p v-if="!compact && !detail">{{ item.purpose }}</p>
    <div v-if="detail" class="heading">
      <h2>Try it</h2>
      <button v-if="isNewSample(tag)" type="button" @click="version++">Reset example</button>
    </div>
    <div class="stage">
      <div class="example" :key="version"><slot :alternate="alternate" /></div>
      <div v-if="!compact" class="foot">
        <code>{{ tag }}</code>
        <div v-if="'alternative' in item" role="group" :aria-label="title + ' example'">
          <button type="button" :aria-pressed="!alternate" @click="alternate = false">
            Default
          </button>
          <button type="button" :aria-pressed="alternate" @click="alternate = true">
            {{ item.alternative[0] }}
          </button>
        </div>
      </div>
    </div>
    <template v-if="detail">
      <h2>Usage</h2>
      <p>{{ item.guide }}</p>
      <dl>
        <dt>Registration</dt>
        <dd>
          <code>{{ registration }}</code>
        </dd>
        <template v-if="attributes.length">
          <dt>Attributes</dt>
          <dd>
            <code v-for="attr in attributes" :key="attr">{{ attr }}</code>
          </dd>
        </template>
        <template v-if="properties.length">
          <dt>Properties</dt>
          <dd>
            <code v-for="prop in properties" :key="prop">{{ prop }}</code>
          </dd>
        </template>
      </dl>
      <h2>Example code</h2>
      <p v-if="isOptionalTag(tag)">
        Import <code>@kaikid/kencana/css</code> once in your app. The example registers this
        component from <code>@kaikid/kencana/plus</code>, available in Kencana 1.1.0 and later.
      </p>
      <p v-else>
        Import the styles once and call <code>defineKencana()</code> before using these elements.
        For individual registration, include any children in the example too.
      </p>
    </template>
    <CodeBlock v-if="show || detail" :id="codeId" :key="code" :code="code" />
  </section>
</template>
<style scoped>
section,
.example,
.stage {
  display: grid;
  align-content: start;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}
section {
  border-top: 1px solid var(--kc-line);
  padding-block: 1.25rem 2.25rem;
  min-width: 0;
  overflow-wrap: anywhere;
}
section:not(.compact, .guide) {
  gap: 0.65rem;
}
.heading,
.foot,
.foot div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  flex-wrap: wrap;
}
h2,
h3 {
  margin: 0;
  font: 700 1.625rem/1.15 var(--kc-display);
  letter-spacing: -0.015em;
}
p {
  font: 400 0.9375rem/1.55 var(--kc-font);
  color: var(--kc-muted);
  margin: 0;
}
button {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  min-height: 2.25rem;
  border: 0;
  padding: 0;
  cursor: pointer;
  background: none;
  font: 600 0.875rem/1.3 var(--kc-font);
  color: var(--kc-muted);
  text-align: start;
}
h2 button {
  font: inherit;
  color: var(--kc-ink);
}
h2 svg {
  color: var(--kc-gold-ink);
}
button:hover,
button[aria-expanded='true'],
button[aria-pressed='true'] {
  color: var(--kc-brand);
  text-decoration: underline;
  text-underline-offset: 0.25rem;
}
button:focus-visible {
  outline: 3px solid var(--kc-focus);
  outline-offset: 3px;
}
section:not(.compact) .stage {
  margin-block-start: 0.35rem;
  gap: 0;
  background: var(--kc-paper);
  border: 1px solid var(--kc-line);
  border-radius: var(--kc-space-6) var(--kc-radius);
}
section:not(.compact) .example {
  padding: clamp(0.75rem, 2.5vw, 1.5rem);
  align-content: center;
  min-height: 6rem;
  justify-items: start;
}
.example :deep(> *) {
  max-inline-size: 100%;
  min-inline-size: 0;
  box-sizing: border-box;
}
section:not(.compact)
  .example
  :deep(
    > :is(
        .kc-field,
        .kc-table-wrapper,
        .kc-progress,
        .kc-card,
        .kc-tabs,
        .kc-accordion,
        .kc-alert,
        .boundary,
        div:not(.row),
        kc-stepper,
        kc-skeleton,
        kc-date-picker,
        kc-time-picker,
        kc-multi-select,
        kc-autocomplete,
        kc-number-field,
        kc-date-range,
        kc-file-upload
      )
  ) {
  width: 100%;
}
.foot {
  padding: 0.4rem 1rem;
  border-top: 1px dashed var(--kc-line);
  min-height: 2.15rem;
}
.foot div {
  gap: 0.8rem;
}
.foot button {
  font-size: 0.8125rem;
}
code {
  font: 500 0.8125rem/1.5 var(--kc-mono);
  color: var(--kc-brand);
}
.foot code {
  color: var(--kc-muted);
}
.guide h2:not(.heading h2) {
  margin-top: 0.75rem;
}
.guide p {
  max-inline-size: 67ch;
  font-size: 1rem;
  color: var(--kc-ink);
}
.guide .example {
  min-height: 9rem;
  justify-items: center;
}
dl {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.85rem 1.5rem;
  margin: 0;
  border-block: 1px solid var(--kc-line);
  padding-block: 1rem;
}
dt {
  font-size: 0.9375rem;
  font-weight: 600;
}
dd {
  display: flex;
  gap: 0.4rem;
  margin: 0;
  flex-wrap: wrap;
  min-width: 0;
}
dd code {
  padding: 0.15rem 0.45rem;
  border-radius: var(--kc-radius-sm);
  background: var(--kc-tint);
}
@media (max-width: 36rem) {
  dl {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
