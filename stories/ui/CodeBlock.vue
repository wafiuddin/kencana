<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { KcIconButton } from '../../components'
const props = defineProps<{ code: string }>()
const feedback = ref('')
const codeBox = useTemplateRef<HTMLElement>('codeBox')
async function copy() {
  try {
    await navigator.clipboard.writeText(props.code)
    feedback.value = 'Copied'
  } catch {
    if (!codeBox.value) return
    const selection = window.getSelection()
    selection?.selectAllChildren(codeBox.value)
    feedback.value = 'Text selected. Use your copy shortcut.'
  }
}
</script>
<template>
  <div class="code">
    <pre><code ref="codeBox">{{code}}</code></pre>
    <KcIconButton
      label="Copy code"
      :icon="feedback === 'Copied' ? 'check' : 'copy'"
      size="sm"
      @click="copy"
    />
    <span role="status">{{ feedback }}</span>
  </div>
</template>
<style scoped>
.code {
  position: relative;
  min-width: 0;
  max-width: 100%;
  border-radius: var(--kc-radius);
  border: 1px solid var(--kc-line);
  background: var(--kc-soft);
  color: var(--kc-ink);
  padding: 1rem 3.5rem 1rem 1rem;
}
pre,
code {
  margin: 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  font: 0.8125rem/1.65 var(--kc-mono);
}
button {
  position: absolute;
  top: 0.6rem;
  right: 0.6rem;
}
span {
  font-size: 0.8rem;
  color: var(--kc-muted);
}
</style>
