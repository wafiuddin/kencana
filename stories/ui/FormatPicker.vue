<script setup lang="ts">
import type { ExampleFormat } from './exampleFormat'

const format = defineModel<ExampleFormat>({ required: true })
const options = { web: 'Web Components', vue: 'Vue' }
</script>

<template>
  <div class="formats" role="group" aria-label="Example format">
    <button
      v-for="(name, key) in options"
      :key="key"
      type="button"
      :aria-pressed="format === key"
      @click="format = key"
    >
      {{ name }}
    </button>
  </div>
</template>

<style scoped>
.formats {
  display: flex;
  width: fit-content;
  max-width: 100%;
  box-sizing: border-box;
  padding: 0.2rem;
  border: 1px solid var(--kc-line);
  border-radius: var(--kc-radius);
  background: var(--kc-soft);
}
button {
  min-height: 2.5rem;
  padding: 0.5rem 1rem;
  background: none;
  border: 1px solid transparent;
  border-radius: calc(var(--kc-radius) - 0.2rem);
  font: 600 0.875rem/1.25 var(--kc-font);
  cursor: pointer;
  color: var(--kc-muted);
}
button:hover {
  color: var(--kc-brand);
}
button[aria-pressed='true'] {
  background: var(--kc-paper);
  border-color: var(--kc-line);
  color: var(--kc-brand);
}
button:focus-visible {
  outline: 3px solid var(--kc-focus);
  outline-offset: 1px;
}
</style>
