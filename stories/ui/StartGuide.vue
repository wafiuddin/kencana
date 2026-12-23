<script setup lang="ts">
import { computed } from 'vue'
import type { Mode, ThemeName } from '../../composables/generated/tokens'
import { name as packageName } from '../../package.json'
import CodeBlock from './CodeBlock.vue'

const props = defineProps<{ theme: ThemeName; mode: Mode }>()
const register = `import '${packageName}/css'
import { defineKencana } from '${packageName}'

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
      Use <code>{{ packageName }}</code> in plain HTML or a framework that supports custom
      elements. The components run in the browser without a framework dependency.
    </p>
    <h2>1. Install in your app</h2>
    <CodeBlock :code="'npm install ' + packageName" />
    <h2>2. Register the elements</h2>
    <p>
      In your browser entry file, import the stylesheet and call <code>defineKencana()</code>
      once to register the core elements before mounting your app. If the server sends HTML, the
      elements become interactive when this script runs in the browser.
    </p>
    <CodeBlock :code="register" />
    <h2>3. Add your first component</h2>
    <p>
      Choose a theme for the whole page or a single section. Try another palette or switch between
      Suria (light) and Purnama (dark) to update this example.
    </p>
    <CodeBlock :key="sample" :code="sample" />
    <h2>Optional components and icons</h2>
    <p>
      Kencana 1.1.0 adds charts, graphs, chat and content tools through
      <code>{{ packageName }}/plus</code>. Each component guide shows how to register one element
      at a time.
    </p>
    <p>
      To include all the optional components and icons, import <code>defineKencanaPlus</code> from
      <code>{{ packageName }}/plus</code>. For the extra icons alone, import
      <code>defineExtraIcons</code> from the same module. Call the function you choose before
      <code>defineKencana()</code>.
    </p>
    <a href="https://github.com/wafiuddin/kencana/blob/main/docs/plus.md">
      See optional imports and examples
    </a>
    <h2>Start from a complete page</h2>
    <p>
      Explore the Rumah Seni dashboard, sample sign-in, settings and onboarding. Copy the HTML,
      JavaScript and CSS from the installed package to adapt them.
    </p>
    <a href="https://wafiuddin.github.io/kencana/templates/">Open the studio demo</a>
    <br />
    <a href="https://github.com/wafiuddin/kencana/blob/main/docs/templates.md"
      >Copy the starter templates</a
    >
    <h2>Working with an AI coding agent?</h2>
    <p>
      Install the optional <code>use-kencana</code> skill for Claude Code, Cursor, GitHub Copilot,
      Codex or another agent. Run this command in your app folder and choose your tools.
    </p>
    <CodeBlock code="npx skills add wafiuddin/kencana --skill use-kencana" />
    <p>Try this prompt with the current palette.</p>
    <CodeBlock
      :code="`Use the Kencana skill to build a workshop form in ${props.theme} with ${props.mode} mode. Test submission and keyboard navigation.`"
    />
    <a href="https://github.com/wafiuddin/kencana/blob/main/docs/agents.md">
      Agent setup and manual installation
    </a>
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
a {
  display: inline-block;
  margin-top: 1rem;
  color: var(--kc-brand);
}
</style>
