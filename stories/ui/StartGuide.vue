<script setup lang="ts">
import { computed } from 'vue'
import type { Mode, ThemeName } from '../../index'
import CodeBlock from './CodeBlock.vue'
import { version } from '../../package.json'
const props = defineProps<{ theme: ThemeName; mode: Mode }>()
const sample = computed(
  () => `<script setup lang="ts">
import { KcButton, KcTheme } from 'kencana-vue'
import 'kencana-vue/css'
<\/script>

<template>
  <KcTheme theme="${props.theme}" mode="${props.mode}">
    <KcButton icon="wau">Launch</KcButton>
  </KcTheme>
</template>`,
)
</script>
<template>
  <section class="start">
    <h1 class="kc-title">Get started</h1>
    <p>Kencana runs on Vue 3.5. Install the local package in a Vue or Nuxt app.</p>
    <h2>1. Build the package</h2>
    <p>From the Kencana project folder, run the following commands with Node 24 or newer.</p>
    <CodeBlock :code="'npm ci\nnpm pack'" />
    <h2>2. Install in your app</h2>
    <p>Copy the resulting archive into your app folder and install it there.</p>
    <CodeBlock :code="'npm install ./kencana-vue-' + version + '.tgz'" />
    <h2>3. Add your first component</h2>
    <p>
      Import the stylesheet once. Choose a theme for the whole page or a single section. Try
      another palette or switch between Suria (light) and Purnama (dark) to update this example.
    </p>
    <CodeBlock :key="sample" :code="sample" />
    <p>
      For Nuxt, add <code>'kencana-vue/css'</code> to your configuration’s <code>css</code> array
      and omit the component’s style import.
    </p>
  </section>
</template>
<style scoped>
.start {
  max-width: 46rem;
  margin-inline: auto;
}
h2 {
  font: 700 clamp(2rem, 5vw, 3rem) / 1.15 var(--kc-display);
  letter-spacing: -0.045em;
  margin: 0;
}
h2 {
  margin-top: 2rem;
  font-size: 1.4rem;
  letter-spacing: -0.03em;
}
p {
  color: var(--kc-muted);
  line-height: 1.65;
}
code {
  font-family: var(--kc-mono);
  font-size: 0.875em;
}
</style>
