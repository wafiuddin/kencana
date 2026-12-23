<script setup lang="ts">
import { onMounted, ref, useTemplateRef, watch } from 'vue'
import { defineKencana } from '../../web/index'
import { specimen, type CollectionTag } from './collectionExamples'

const props = defineProps<{ tag: CollectionTag; alternate?: boolean }>()
const host = useTemplateRef<HTMLElement>('host')
const result = ref('')
const removed = ref(false)

function mountSample() {
  if (!host.value) return
  const { html, properties, event } = specimen(props.tag, props.alternate)
  removed.value = false
  result.value = ''
  // Only local, authored markup is mounted here. The copyable script is never evaluated.
  host.value.innerHTML = html
  const control = host.value.querySelector(props.tag)!
  Object.assign(control, properties)
  if (event)
    control.addEventListener(event, (e) => {
      if (event === 'kc-remove') {
        control.remove()
        removed.value = true
      } else {
        result.value =
          event === 'click' ? control.getAttribute('label')! : (e as CustomEvent<string>).detail
      }
    })
}
onMounted(() => {
  defineKencana()
  mountSample()
})
watch([() => props.tag, () => props.alternate], mountSample)
</script>
<template>
  <div class="collection-sample">
    <div ref="host" />
    <output v-if="result">{{ result }}</output>
    <button v-if="removed" type="button" @click="mountSample">Restore chip</button>
  </div>
</template>
<style scoped>
.collection-sample {
  min-width: 0;
  width: 100%;
  max-width: 38rem;
  margin-inline: auto;
  overflow-wrap: anywhere;
}
output,
button {
  display: block;
  font: 550 0.9rem/1.5 var(--kc-font);
  color: var(--kc-brand);
  margin-top: 0.65rem;
}
button {
  cursor: pointer;
  padding: 0.5rem;
  background: none;
  border: 0;
  text-decoration: underline;
  text-underline-offset: 0.2em;
}
</style>
