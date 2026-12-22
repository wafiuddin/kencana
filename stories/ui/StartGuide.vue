<script setup lang="ts">
import CodeBlock from './CodeBlock.vue'
import { version } from '../../package.json'
const sample = `<script setup lang="ts">
import { KcButton, KcTheme } from 'kencana-vue'
import 'kencana-vue/css'
<\/script>

<template>
  <KcTheme theme="siang">
    <KcButton icon="wau">Launch</KcButton>
  </KcTheme>
</template>`
</script>
<template>
  <section class="start">
    <h1>Get started</h1>
    <p>Kencana runs on Vue 3.5. Install the local package in a Vue or Nuxt app.</p>
    <h2>1. Build the package</h2>
    <p>From the Kencana project folder, run the following commands with Node 24 or newer.</p>
    <CodeBlock :code="'npm ci\nnpm pack'" />
    <h2>2. Install in your app</h2>
    <p>Copy the resulting archive into your app folder and install it there.</p>
    <CodeBlock :code="'npm install ./kencana-vue-' + version + '.tgz'" />
    <h2>3. Add your first component</h2>
    <p>
      Import the stylesheet once. Choose siang or malam for the whole page or for a single
      section.
    </p>
    <CodeBlock :code="sample" />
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
h1,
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
