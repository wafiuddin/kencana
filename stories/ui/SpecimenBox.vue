<script setup lang="ts">
import { ref } from 'vue'
import { KcIconButton } from '../../index'
import CodeBlock from './CodeBlock.vue'
defineProps<{ label: string; code: string }>()
const show = ref(false)
</script>
<template>
  <section>
    <div class="heading">
      <h3>{{ label }}</h3>
      <KcIconButton
        :label="(show ? 'Hide' : 'Show') + ' ' + label + ' code'"
        :aria-expanded="show"
        icon="code"
        size="sm"
        variant="ghost"
        @click="show = !show"
      />
    </div>
    <div class="example"><slot /></div>
    <CodeBlock v-if="show" :code="code" />
  </section>
</template>
<style scoped>
section {
  background: var(--kc-paper);
  border: 1px solid var(--kc-line);
  padding: 1.3rem;
  display: grid;
  align-content: start;
  gap: 1.25rem;
  min-width: 0;
  grid-template-columns: minmax(0, 1fr);
  border-radius: var(--kc-radius-lg);
}
.heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}
h3 {
  margin: 0;
  font: 650 1.2rem/1.15 var(--kc-display);
  letter-spacing: -0.035em;
}
button {
  color: var(--kc-muted);
}
.example {
  display: grid;
  gap: 1rem;
  align-content: start;
  grid-template-columns: minmax(0, 1fr);
}
</style>
