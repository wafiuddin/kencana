import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { chromium, expect } from '@playwright/test'
import { preview } from 'vite'

const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'))
const dir = mkdtempSync(join(tmpdir(), 'kencana-consumer-'))
const write = (name, text) => writeFileSync(join(dir, name), text)
const run = (command, ...args) => execFileSync(command, args, { cwd: dir, stdio: 'inherit' })

function install() {
  // Inspect an existing release archive without rebuilding it, or pack the working build.
  const archive = process.argv[2] && resolve(process.argv[2])
  if (archive) assert.ok(archive.endsWith('.tgz') && existsSync(archive), 'Expected a .tgz file')
  const source = archive ? [archive, '--dry-run'] : ['--pack-destination', dir]
  const [packed] = JSON.parse(
    execFileSync('npm', ['pack', '--ignore-scripts', '--json', ...source], {
      encoding: 'utf8',
    }),
  )
  assert.equal(packed.name, '@kaikid/kencana')
  assert.equal(packed.version, lock.version)
  const files = packed.files.map(({ path }) => path)
  for (const path of [
    'dist/index.js',
    'dist/web/index.d.ts',
    'integrations/react.d.ts',
    'LICENSE',
    'assets/css/index.css',
    'design-tokens/collections.json',
    'THIRD-PARTY-NOTICES.md',
  ])
    assert.ok(files.includes(path), 'Missing from archive: ' + path)
  for (const path of files)
    assert.doesNotMatch(
      path,
      /\.vue(\.d\.ts)?$|^(assets\/brand|docs\/images|components|stories|playground|tests|scripts)\/|AI_CONTEXT/,
    )
  const dependencies = { [packed.name]: 'file:' + (archive || packed.filename) }
  for (const name of ['vite', 'typescript', 'react', 'react-dom', '@types/react'])
    dependencies[name] = lock.packages['node_modules/' + name].version
  write('package.json', JSON.stringify({ private: true, type: 'module', dependencies }))
  run('npm', 'install', '--ignore-scripts', '--prefer-offline', '--no-audit', '--no-fund')
  const installed = join(dir, 'node_modules', packed.name)
  const manifest = JSON.parse(readFileSync(join(installed, 'package.json'), 'utf8'))
  assert.equal(manifest.name, packed.name)
  assert.equal(manifest.version, packed.version)
  assert.equal(manifest.license, 'MIT')
  assert.ok(!Object.keys(manifest.exports).some((key) => key.startsWith('./brand/')))
  for (const file of [
    'LICENSE',
    'THIRD-PARTY-NOTICES.md',
    'docs/agents.md',
    'skills/use-kencana/SKILL.md',
  ])
    assert.equal(readFileSync(join(installed, file), 'utf8'), readFileSync(file, 'utf8'))
  assert.ok(!existsSync(join(dir, 'node_modules/vue')))
}

function checkModules() {
  write(
    'server.mjs',
    `
    import { createRequire } from 'node:module'
    import assert from 'node:assert/strict'
    import { createElement } from 'react'
    import { renderToString } from 'react-dom/server'
    import { defineKencana, tagNames } from '@kaikid/kencana'
    import { icons } from '@kaikid/kencana/icons'
    import { palettes } from '@kaikid/kencana/tokens'
    const require = createRequire(import.meta.url)
    defineKencana()
    assert.deepEqual(require('@kaikid/kencana').tagNames, tagNames)
    assert.deepEqual(require('@kaikid/kencana/icons').icons, icons)
    assert.deepEqual(require('@kaikid/kencana/tokens').palettes, palettes)
    assert.match(renderToString(createElement('kc-button', {icon:'wau'}, 'Fly')), /<kc-button icon="wau">Fly<\\/kc-button>/)
  `,
  )
  run(process.execPath, 'server.mjs')
  write(
    'app.tsx',
    `
    import { useState } from 'react'
    import { defineKencana, type KencanaElements } from '@kaikid/kencana/react'
    import type { Mode } from '@kaikid/kencana/tokens'
    import type { IconName } from '@kaikid/kencana/icons'
    const field: KencanaElements['kc-select'] = document.createElement('kc-select')
    const icon: IconName = 'wau'
    const options = [{label:'Kite',value:'wau'}, {label:'Boat',value:'perahu'}]
    field.options = options
    defineKencana()
    export function App() {
      const [mode, setMode] = useState<Mode>('suria')
      const [motif, setMotif] = useState('wau')
      return <kc-theme theme="nila" mode={mode}>
        <kc-button icon={icon} onClick={() => setMode('purnama')}>Night</kc-button>
        <kc-select label="Motif" options={options} value={motif}
          onkc-change={event => setMotif(event.detail)} />
        <output>{mode} {motif}</output>
      </kc-theme>
    }
  `,
  )
  run(
    'node_modules/.bin/tsc',
    '--strict',
    '--noEmit',
    '--module',
    'NodeNext',
    '--target',
    'ES2022',
    '--jsx',
    'react-jsx',
    'app.tsx',
  )
}

// A loaded face can still fall back for individual glyphs. Inspect the actual rendered runs.
async function checkFonts(page, embedded) {
  await expect(page.locator('#rumi')).toBeVisible()
  await expect(page.locator('#jawi')).toHaveText('کنچان')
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
    ['#specimen-heading', /^Cormorant Garamond/i, '700'],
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

function buildApp() {
  write(
    'vite.config.mjs',
    "export default {build:{rolldownOptions:{input:['index.html','partial.html']}}}",
  )
  const specimen = `<h1 class="kc-title">
    <span id="rumi">Kencana</span>
    <bdi id="jawi" lang="ms-Arab" dir="rtl">کنچان</bdi>
    <bdi id="letters" lang="ms-Arab" dir="rtl">چ ڠ ڤ ڽ ݢ ۏ</bdi>
  </h1>
  <h2 id="specimen-heading" style="font-family:var(--kc-display)">Flight plan</h2>
  <p id="body-copy" style="font-family:var(--kc-font)">Choose a theme</p>`
  write(
    'partial.html',
    `<!doctype html><html lang="en"><meta charset="utf-8"><title>System fonts</title>
    <script type="module">import '@kaikid/kencana/css/index.css'</script>
    <main>${specimen}</main></html>`,
  )
  write(
    'index.html',
    `<!doctype html><html lang="en"><meta charset="utf-8"><title>Kencana</title>
    <script type="module" src="/main.js"></script>
    <main><kc-theme theme="selat">
      ${specimen}
      <kc-card><strong slot="header">Workshop</strong>
        <kc-icon name="wau" label="Wau"></kc-icon><kc-avatar name="Aina Ali"></kc-avatar>
        <kc-badge dot>Open</kc-badge><kc-spinner label="Loading"></kc-spinner>
        <kc-progress label="Bookings" value="52"></kc-progress>
        <kc-icon-button icon="heart" label="Save"></kc-icon-button>
      </kc-card>
      <kc-divider motif="anyaman"></kc-divider>
      <form>
        <kc-text-field label="Name" name="name" required></kc-text-field>
        <kc-textarea label="Message" name="message"></kc-textarea>
        <kc-select label="Craft" name="craft" value="wau"></kc-select>
        <kc-radio-group label="Kit" name="kit" value="wau"></kc-radio-group>
        <kc-checkbox name="paid" label="Paid"></kc-checkbox>
        <kc-switch name="alerts" label="Alerts" checked></kc-switch>
        <kc-button type="submit">Join</kc-button><kc-button type="reset">Reset</kc-button>
      </form>
      <kc-dialog title="Details">Registered</kc-dialog>
      <kc-alert dismissible>Ready</kc-alert>
      <kc-tabs label="Menu"><span slot="boat">Boat trip</span></kc-tabs>
      <kc-accordion><span slot="wau">Kite making</span></kc-accordion>
      <kc-pagination pages="3"></kc-pagination>
      <kc-data-table caption="Places"></kc-data-table>
    </kc-theme></main></html>`,
  )
  write(
    'main.js',
    `
    import '@kaikid/kencana/css'
    import {defineKencana, tagNames, palettes, themeNames} from '@kaikid/kencana'
    const get = name => document.querySelector('kc-' + name)
    const options = [{value:'wau',label:'Kite'},{value:'boat',label:'Boat'}]
    get('select').options = options
    defineKencana()
    defineKencana()
    if(location.search === '?react'){
      document.querySelector('main').replaceChildren()
      const {createRoot} = await import('react-dom/client')
      const {createElement} = await import('react')
      const {App} = await import('./app.tsx')
      createRoot(document.querySelector('main')).render(createElement(App))
    }else{
      get('radio-group').options = get('tabs').items = get('accordion').items = options
      get('data-table').columns = [{key:'seats', label:'Seats',sortable:true}]
      get('data-table').rows = [{id:1,seats:20},{id:2,seats:8}]
      window.changes = []
      document.addEventListener('kc-change', e => changes.push(e.detail))
      document.addEventListener('kc-dismiss', e => e.target.remove())
      document.addEventListener('kc-close', () => window.closedDialog = true)
      get('text-field').addEventListener('invalid', () => window.invalidField = true)
      document.querySelector('form').onsubmit = e => {
        e.preventDefault()
        window.submission = Object.fromEntries(new FormData(e.target))
        get('dialog').showModal()
      }
      window.missing = tagNames.filter(tag => !document.querySelector(tag)?.shadowRoot?.childElementCount)
      window.mismatches = []
      const theme = get('theme')
      const button = get('button').shadowRoot.querySelector('button')
      for (const name of themeNames) for (const mode of ['suria','purnama']){
        theme.theme = name
        theme.mode = mode
        const style = getComputedStyle(button)
        if (style.getPropertyValue('--kc-brand').trim() !== palettes[name][mode].brand ||
          style.display !== 'inline-flex') mismatches.push([name,mode])
      }
    }
  `,
  )
  run('node_modules/.bin/vite', 'build')
}

async function checkBrowser() {
  const server = await preview({
    root: dir,
    configFile: false,
    preview: { port: 0, host: '127.0.0.1' },
  })
  let browser
  try {
    browser = await chromium.launch()
    const page = await browser.newPage()
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    const url = server.resolvedUrls.local[0]
    const button = (name) => page.getByRole('button', { name, exact: true })
    await page.goto(url + 'partial.html')
    await checkFonts(page, false)
    await page.goto(url)
    await checkFonts(page, true)
    assert.deepEqual(errors, [])
    assert.deepEqual(await page.evaluate(() => window.missing), [])
    assert.deepEqual(await page.evaluate(() => window.mismatches), [])
    await expect(page.getByText('Workshop')).toBeVisible()
    await button('Join').click()
    await page.waitForFunction(() => window.invalidField)
    assert.equal(await page.evaluate(() => window.submission), undefined)
    await page.locator('kc-text-field input').fill('Aina')
    await page.locator('textarea').fill('Hello')
    await page.locator('select').selectOption('boat')
    await page.getByRole('radio', { name: 'Boat' }).check()
    await page.getByText('Paid').click()
    // The click travels from a native shadow button through the host to the app.
    await page.locator('form').evaluate((form) => {
      form.addEventListener('click', (event) => event.preventDefault(), { once: true })
    })
    await button('Join').click()
    await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 0)))
    assert.equal(await page.evaluate(() => window.submission), undefined)
    await button('Join').click()
    await expect(page.getByRole('dialog', { name: 'Details' })).toBeVisible()
    assert.deepEqual(await page.evaluate(() => window.submission), {
      name: 'Aina',
      message: 'Hello',
      craft: 'boat',
      kit: 'boat',
      paid: 'on',
      alerts: 'on',
    })
    await page.keyboard.press('Escape')
    await page.waitForFunction(() => window.closedDialog)
    await expect(button('Join')).toBeFocused()
    await button('Reset').click()
    await expect(page.locator('select')).toHaveValue('wau')
    await button('Dismiss').click()
    await expect(page.locator('kc-alert')).toHaveCount(0)
    await page.getByRole('tab', { name: 'Kite' }).press('ArrowRight')
    await expect(page.getByText('Boat trip')).toBeVisible()
    await button('Kite').click()
    await expect(page.getByText('Kite making')).toBeVisible()
    await button('Next page').click()
    await button('Seats').click()
    await expect(page.getByRole('cell').first()).toHaveAccessibleName('8')
    assert.deepEqual(await page.evaluate(() => window.changes.slice(-4)), [
      'boat',
      'wau',
      2,
      { key: 'seats', direction: 'asc' },
    ])
    await page.goto(url + '?react')
    await button('Night').click()
    await page.getByRole('combobox', { name: 'Motif' }).selectOption('perahu')
    await expect(page.locator('output')).toHaveText('purnama perahu')
    await expect(page.locator('kc-theme')).toHaveAttribute('data-kc-mode', 'purnama')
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
    'Packed web consumer passed without Vue. Verified files, modules, strict TSX, HTML, React, fonts, themes, forms, dialog and widgets in Chromium.',
  )
} finally {
  rmSync(dir, { recursive: true, force: true })
}
