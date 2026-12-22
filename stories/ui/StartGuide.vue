<script setup lang="ts">
import { computed } from 'vue'
import type { Mode, ThemeName } from '../../composables/generated/tokens'
import { version } from '../../package.json'
import CodeBlock from './CodeBlock.vue'

const props = defineProps<{ theme: ThemeName; mode: Mode }>()
const archive = `kencana-web-${version}.tgz`
const register = `import '@kencana/web/css'
import { defineKencana } from '@kencana/web'

defineKencana()`
const sample = computed(
  () => `<kc-theme theme="${props.theme}" mode="${props.mode}">
  <kc-button icon="wau">Launch</kc-button>
</kc-theme>`,
)
</script>
<template>
  <section class="start">
    <h1 class="kc-title">Get started</h1>
    <p>
      Use <code>@kencana/web</code> in plain HTML or a framework that supports custom elements.
      The components run in the browser without a framework dependency.
    </p>
    <h2>1. Build the package</h2>
    <p>Run these commands in the Kencana project folder using Node 24.</p>
    <CodeBlock :code="'npm ci\nnpm pack'" />
    <h2>2. Install in your app</h2>
    <p>
      Copy <code>{{ archive }}</code> into your app folder and install it there.
    </p>
    <CodeBlock :code="'npm install ./' + archive" />
    <h2>3. Register the elements</h2>
    <p>
      Import the stylesheet and call <code>defineKencana()</code> once in your browser entry file
      before mounting your app. If the server sends HTML, the elements become interactive when
      this script runs in the browser.
    </p>
    <CodeBlock :code="register" />
    <h2>4. Add your first component</h2>
    <p>
      Choose a theme for the whole page or a single section. Try another palette or switch between
      Suria (light) and Purnama (dark) to update this example.
    </p>
    <CodeBlock :key="sample" :code="sample" />
  </section>
</template>
<style scoped>
.start {
  max-width: 46rem;
  margin-inline: auto;
}
h1 {
  margin-bottom: 1rem;
}
h2 {
  margin: 2rem 0 0;
  font: 700 1.625rem/1.2 var(--kc-display);
  letter-spacing: -0.015em;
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
