import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium, expect } from '@playwright/test'
import { preview } from 'vite'

// Test the existing build. All application imports must resolve from the fresh installation.
const root = fileURLToPath(new URL('..', import.meta.url))
const lock = JSON.parse(readFileSync(join(root, 'package-lock.json'), 'utf8'))
const consumer = mkdtempSync(join(tmpdir(), 'kencana-consumer-'))
const write = (name, content) => writeFileSync(join(consumer, name), content)
const run = (command, ...args) => execFileSync(command, args, { cwd: consumer, stdio: 'inherit' })
const selectProps = {
  name: 'site',
  label: 'Launch site',
  modelValue: 'ridge',
  options: [
    { value: 'fern', label: 'Teluk Bahang' },
    { value: 'ridge', label: 'East Ridge' },
  ],
}

function install() {
  const [packed] = JSON.parse(
    execFileSync('npm', ['pack', '--ignore-scripts', '--json', '--pack-destination', consumer], {
      cwd: root,
      encoding: 'utf8',
    }),
  )
  const dependencies = { 'kencana-vue': 'file:' + packed.filename }
  for (const name of ['vue', 'vite', '@vitejs/plugin-vue', 'typescript', 'vue-tsc']) {
    dependencies[name] = lock.packages['node_modules/' + name].version
  }
  write('package.json', JSON.stringify({ private: true, type: 'module', dependencies }))
  run('npm', 'install', '--prefer-offline', '--no-fund', '--no-audit')
}

function checkModules() {
  write(
    'ssr.mjs',
    `
    import assert from 'node:assert/strict'
    import { writeFileSync } from 'node:fs'
    import { createRequire } from 'node:module'
    import { h } from 'vue'
    import { renderToString } from 'vue/server-renderer'
    import * as esm from 'kencana-vue'
    import { collectionNames, collections, themeCollections, palettes, themeNames, themes } from 'kencana-vue/tokens'
    const require = createRequire(import.meta.url)
    const cjs = require('kencana-vue')
    assert.deepEqual(Object.keys(esm).sort(), Object.keys(cjs).sort())
    assert.deepEqual(require('kencana-vue/tokens').themes, themes)
    assert.deepEqual(require('kencana-vue/tokens').palettes, palettes)
    assert.deepEqual(esm.themeNames, themeNames)
    assert.deepEqual(esm.palettes, palettes)
    for (const kit of [esm, cjs, require('kencana-vue/tokens')]) {
      assert.deepEqual(kit.collectionNames, collectionNames)
      assert.deepEqual(kit.collections, collections)
      assert.deepEqual(kit.themeCollections, themeCollections)
    }
    const props = ${JSON.stringify(selectProps)}
    const renderForm = (kit) => renderToString(h('form', [h(kit.KcSelect, props)]))
    const form = await renderForm(esm)
    assert.equal(await renderForm(cjs), form)
    writeFileSync('form.html', form)
    for (const kit of [esm, cjs]) {
      const html = await renderToString(h(kit.KcButton, { icon: 'wau' }, () => 'Fly'))
      assert.match(html, /<button/)
      assert.match(html, /<svg/)
      assert.match(html, /Fly/)
    }
  `,
  )
  run(process.execPath, 'ssr.mjs')
}

function buildApp() {
  write(
    'tsconfig.json',
    JSON.stringify({
      compilerOptions: {
        target: 'ES2022',
        module: 'ESNext',
        moduleResolution: 'Bundler',
        strict: true,
        skipLibCheck: false,
        types: ['vite/client'],
      },
      vueCompilerOptions: { strictTemplates: true },
    }),
  )
  write(
    'vite.config.mjs',
    `import vue from '@vitejs/plugin-vue'
    export default {
      plugins: [vue()],
      build: { rolldownOptions: { input: ['index.html', 'partial.html'] } },
    }`,
  )
  const form = readFileSync(join(consumer, 'form.html'), 'utf8')
  for (const [file, css] of [
    ['index.html', 'kencana-vue/css'],
    ['partial.html', 'kencana-vue/css/index.css'],
  ]) {
    write(
      file,
      `<div id="app"></div><div id="booking">${form}</div>
      <script type="module">import '${css}'; import './main.ts'</script>`,
    )
  }
  write(
    'main.ts',
    `
    import { createApp, createSSRApp, h } from 'vue'
    import { KcSelect } from 'kencana-vue'
    import App from './App.vue'
    const booking = document.querySelector<HTMLElement>('#booking')!
    const props = {
      ...${JSON.stringify(selectProps)},
      'onUpdate:modelValue': (value: string) => { booking.dataset.site = value },
    }
    createSSRApp({ render: () => h('form', [h(KcSelect, props)]) }).mount(booking)
    createApp(App).mount('#app')
  `,
  )
  write(
    'App.vue',
    `
    <script setup lang="ts">
    import { ref } from 'vue'
    import { KcButton, KcDialog, KcTheme, useTheme, type IconName } from 'kencana-vue'
    import { themes, collections, collectionNames, themeCollections, type CollectionName, type Theme, type Mode, type ThemeName } from 'kencana-vue/tokens'
    const legacy: Theme = 'malam'
    const group: CollectionName = 'pesisir'
    const start: ThemeName = collections[group][0]
    const initialMode: Mode = 'suria'
    const { theme, mode, tokens, toggle } = useTheme(start, initialMode)
    const icon: IconName = 'wau'
    const open = ref(false)
    </script>
    <template>
      <KcTheme :theme="legacy"><output>{{ themes[legacy].brand }}</output>
        <KcButton :icon="icon" @click="open = true">View route</KcButton>
        <KcDialog v-model="open" title="Route">Teluk Bahang</KcDialog>
        <KcTheme :theme="theme" :mode="mode">
          <h1 class="kc-title">
            <span id="rumi">Kencana</span>
            <bdi id="jawi" lang="ms-Arab" dir="rtl">کنچان</bdi>
            <bdi id="letters" lang="ms-Arab" dir="rtl">چ ڠ ڤ ڽ ݢ ۏ</bdi>
          </h1>
          <h2 id="heading" style="font-family: var(--kc-display)">Workshop</h2>
          <p id="body-copy">Choose a theme</p>
          <select v-model="theme" aria-label="Theme" :title="themeCollections[theme]">
            <optgroup v-for="key in collectionNames" :key="key" :label="key">
              <option v-for="name in collections[key]" :key="name">{{ name }}</option>
            </optgroup>
          </select>
          <KcButton @click="toggle">Toggle mode</KcButton>
          <output>{{ tokens.brand }}</output>
        </KcTheme>
      </KcTheme>
    </template>
  `,
  )
  run('npm', 'exec', '--offline', '--', 'vue-tsc', '--noEmit')
  run('npm', 'exec', '--offline', '--', 'vite', 'build')
}

// A loaded face can still fall back for individual glyphs. Inspect the actual rendered runs.
async function checkFonts(page, embedded) {
  await expect(page.locator('#rumi')).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  if (!embedded) assert.equal(await page.evaluate(() => document.fonts.size), 0)
  const client = await page.context().newCDPSession(page)
  await client.send('DOM.enable')
  await client.send('CSS.enable')
  const { root } = await client.send('DOM.getDocument')
  for (const [selector, family, weight] of [
    ['#rumi', /^Cormorant Upright/i, '600'],
    ['#jawi', /^Noto Naskh Arabic/i, '500'],
    ['#letters', /^Noto Naskh Arabic/i, '500'],
    ['#heading', /^Cormorant Garamond/i, '700'],
    ['#body-copy', /^DM Sans/i, '400'],
  ]) {
    await expect(page.locator(selector)).toHaveCSS('font-weight', weight)
    const { nodeId } = await client.send('DOM.querySelector', { nodeId: root.nodeId, selector })
    const { fonts } = await client.send('CSS.getPlatformFontsForNode', { nodeId })
    assert.ok(
      fonts.some((font) => font.glyphCount > 0),
      'No rendered text in ' + selector,
    )
    for (const font of fonts) {
      assert.equal(font.isCustomFont, embedded, selector + ' rendered with ' + font.familyName)
      if (embedded)
        assert.match(font.familyName, family, selector + ' rendered with ' + font.familyName)
    }
  }
  await client.detach()
}

async function checkBrowser() {
  const server = await preview({
    root: consumer,
    configFile: false,
    preview: { host: '127.0.0.1', port: 0 },
  })
  let browser
  try {
    browser = await chromium.launch()
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (/hydration/i.test(message.text())) errors.push(message.text())
    })
    page.on('response', (response) => {
      if (response.status() >= 400) errors.push(response.url())
    })
    const select = page.getByRole('combobox', { name: 'Launch site' })
    const submittedSite = () => select.evaluate((el) => new FormData(el.form).get('site'))
    await page.setContent(readFileSync(join(consumer, 'form.html'), 'utf8'))
    assert.equal(await submittedSite(), 'ridge')
    await page.goto(server.resolvedUrls.local[0] + 'partial.html')
    await checkFonts(page, false)
    await page.goto(server.resolvedUrls.local[0])
    await checkFonts(page, true)
    await expect(select).toHaveValue('ridge')
    assert.equal(await submittedSite(), 'ridge')
    await select.selectOption('fern')
    await expect(page.locator('#booking')).toHaveAttribute('data-site', 'fern')
    assert.equal(await submittedSite(), 'fern')
    const trigger = page.getByRole('button', { name: 'View route' })
    await expect(trigger).toHaveCSS('display', 'inline-flex')
    const brand = await page.locator('[data-kc-theme="malam"] > output').textContent()
    const token = await trigger.evaluate((el) =>
      getComputedStyle(el).getPropertyValue('--kc-brand').trim(),
    )
    assert.equal(token, brand)
    await trigger.click()
    const dialog = page.getByRole('dialog', { name: 'Route' })
    await expect(dialog).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(dialog).toBeHidden()
    await expect(trigger).toBeFocused()
    const picker = page.getByRole('combobox', { name: 'Theme' })
    const toggle = page.getByRole('button', { name: 'Toggle mode' })
    await expect(picker.locator('optgroup')).toHaveCount(6)
    const names = await picker.locator('option').allTextContents()
    assert.equal(names.length, 26)
    for (const name of names) {
      await picker.selectOption(name)
      const group = await picker.evaluate((el) => el.selectedOptions[0].parentElement.label)
      await expect(picker).toHaveAttribute('title', group)
      for (const mode of ['suria', 'purnama']) {
        const scope = page.locator('[data-kc-theme="' + name + '"][data-kc-mode="' + mode + '"]')
        await expect(scope).toHaveCSS('color-scheme', mode === 'suria' ? 'light' : 'dark')
        const brand = await scope.locator('output').textContent()
        const cssBrand = await toggle.evaluate((el) =>
          getComputedStyle(el).getPropertyValue('--kc-brand').trim(),
        )
        assert.equal(cssBrand, brand, name + ' in ' + mode)
        // A fading background can leave the new text color on the previous mode's surface.
        const firstFrame = await toggle.evaluate(async (el) => {
          el.click()
          await new Promise(requestAnimationFrame)
          const style = getComputedStyle(el)
          const expected = style.getPropertyValue('--kc-brand').trim()
          const channels = expected
            .slice(1)
            .match(/../g)
            .map((hex) => parseInt(hex, 16))
          return { actual: style.backgroundColor, expected: 'rgb(' + channels.join(', ') + ')' }
        })
        assert.equal(firstFrame.actual, firstFrame.expected, name + ' switching from ' + mode)
      }
    }
    assert.deepEqual(errors, [])
  } finally {
    await Promise.all([browser?.close(), server.close()])
  }
}

try {
  install()
  checkModules()
  buildApp()
  await checkBrowser()
  console.log(
    'Packed consumer passed ESM, CommonJS, SSR, strict Vue types, Vite and Chromium checks in every theme and mode.',
  )
} finally {
  rmSync(consumer, { recursive: true, force: true })
}
