<script setup lang="ts">
import { computed } from 'vue'
import type { Mode, ThemeName } from '../../index'
import CodeBlock from './CodeBlock.vue'
import FormatPicker from './FormatPicker.vue'
import { useExampleFormat } from './exampleFormat'
import { version as vueVersion } from '../../package.json'
import { version as webVersion } from '../../web/package.json'

const props = defineProps<{ theme: ThemeName; mode: Mode }>()
const format = useExampleFormat()
const web = computed(() => format.value === 'web')
const archive = computed(() =>
  web.value ? `kencana-web-${webVersion}.tgz` : `kencana-vue-${vueVersion}.tgz`,
)
const register = `import '@kencana/web/css'
import { defineKencana } from '@kencana/web'

defineKencana()`
const sample = computed(() =>
  web.value
    ? `<kc-theme theme="${props.theme}" mode="${props.mode}">
  <kc-button icon="wau">Launch</kc-button>
</kc-theme>`
    : `<script setup lang="ts">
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
    <FormatPicker v-model="format" />
    <p v-if="web">
      Use <code>@kencana/web</code> in plain HTML or a framework that supports custom elements.
      The components run in the browser without a framework dependency.
    </p>
    <p v-else>Use <code>kencana-vue</code> for native Vue components in a Vue 3.5 or Nuxt app.</p>
    <h2>1. Build the package</h2>
    <p>From the Kencana project folder, run the following commands with Node 24 or newer.</p>
    <CodeBlock :key="format" :code="web ? 'npm ci\nnpm run pack:web' : 'npm ci\nnpm pack'" />
    <h2>2. Install in your app</h2>
    <p>Copy the resulting archive into your app folder and install it there.</p>
    <CodeBlock :key="archive" :code="'npm install ./' + archive" />
    <template v-if="web">
      <h2>3. Register the elements</h2>
      <p>
        Import the stylesheet and call <code>defineKencana()</code> once in your app’s browser
        entry file. If your app renders HTML on the server, the elements become interactive when
        this script runs in the browser.
      </p>
      <CodeBlock :code="register" />
    </template>
    <h2>{{ web ? 4 : 3 }}. Add your first component</h2>
    <p>
      Choose a theme for the whole page or a single section. Try another palette or switch between
      Suria (light) and Purnama (dark) to update this example.
    </p>
    <CodeBlock :key="sample" :code="sample" />
    <p v-if="!web">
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
