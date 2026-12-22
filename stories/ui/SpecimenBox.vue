<script setup lang="ts">
import { ref, useId } from 'vue'
import { KcIcon } from '../../index'
import CodeBlock from './CodeBlock.vue'
import { useExampleFormat } from './exampleFormat'

defineProps<{ label: string; code: string; web: string; compact?: boolean }>()
const format = useExampleFormat()
const show = ref(false)
const codeId = useId()
</script>
<template>
  <section>
    <div class="heading">
      <component :is="compact ? 'h3' : 'h2'">{{ label }}</component>
      <button
        type="button"
        :aria-label="(show ? 'Hide' : 'Show') + ' ' + label + ' code'"
        :aria-controls="show ? codeId : undefined"
        :aria-expanded="show"
        @click="show = !show"
      >
        <KcIcon :name="show ? 'chevron-up' : 'code'" :size="16" /> Code
      </button>
    </div>
    <div class="example"><slot /></div>
    <CodeBlock v-if="show" :key="format" :id="codeId" :code="format === 'web' ? web : code" />
  </section>
</template>
<style scoped>
section,
.example {
  display: grid;
  align-content: start;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}
section {
  border-top: 1px solid var(--kc-line);
  padding-block: 1.25rem 2.25rem;
}
.heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}
.heading :is(h2, h3) {
  margin: 0;
  font: 700 1.625rem/1.15 var(--kc-display);
  letter-spacing: -0.015em;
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
  font: 600 0.875rem/1 var(--kc-font);
  color: var(--kc-muted);
}
button:hover,
button[aria-expanded='true'] {
  color: var(--kc-brand);
  text-decoration: underline;
  text-underline-offset: 0.25rem;
}
button:focus-visible {
  outline: 3px solid var(--kc-focus);
  outline-offset: 3px;
}
</style>
