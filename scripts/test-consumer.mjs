import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { basename, join } from 'node:path'
import { chromium, expect } from '@playwright/test'
import { preview } from 'vite'
import { consumerArchive } from './consumer-archive.mjs'

const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'))
const temp = mkdtempSync(join(tmpdir(), 'kencana-consumer-'))
const dir = join(temp, 'web')
const adapter = 'integrations/angular/kc-select-value-accessor.ts'
const rumiFont = 'cormorant-upright-latin-600-normal.woff2'
const jawiFont = 'noto-naskh-arabic-arabic-500-normal.woff2'
const write = (name, text) => writeFileSync(join(dir, name), text)
const run = (cwd, command, ...args) => execFileSync(command, args, { cwd, stdio: 'inherit' })

function install(name, archive) {
  const cwd = join(temp, name)
  cpSync(join('scripts/consumers', name), cwd, {
    recursive: true,
    filter: (path) => !['node_modules', 'dist', '.angular'].includes(basename(path)),
  })
  if (name === 'web') {
    const dependencies = {}
    for (const dep of ['vite', 'typescript', 'react', 'react-dom', '@types/react'])
      dependencies[dep] = lock.packages['node_modules/' + dep].version
    write('package.json', JSON.stringify({ private: true, type: 'module', dependencies }))
  }
  // Vite preview sets NODE_ENV=production, but every fixture needs its build tools.
  run(
    cwd,
    'npm',
    'install',
    '--include=dev',
    '--ignore-scripts',
    '--prefer-offline',
    '--no-audit',
    '--no-fund',
    archive,
  )
  assert.equal(existsSync(join(cwd, 'node_modules/vue')), name === 'vue')
  return cwd
}

function checkArchive(packed) {
  assert.equal(packed.version, lock.version)
  const files = packed.files.map(({ path }) => path)
  for (const path of [
    'dist/index.js',
    'dist/web/index.d.ts',
    'dist/web/plus.d.ts',
    'dist/plus.js',
    'dist/plus.cjs',
    'dist/cursive.css',
    'dist/rumi.css',
    'dist/jawi.css',
    'dist/' + rumiFont,
    'dist/cormorant-upright-latin-ext-600-normal.woff2',
    'dist/' + jawiFont,
    'assets/css/kebun.css',
    'design-tokens/kebun.json',
    'integrations/react.d.ts',
    adapter,
    'LICENSE',
    'assets/css/index.css',
    'design-tokens/collections.json',
    'templates/index.html',
    'templates/vite.config.mjs',
    'THIRD-PARTY-NOTICES.md',
  ])
    assert.ok(files.includes(path), 'Missing from archive: ' + path)
  for (const path of files)
    assert.doesNotMatch(
      path,
      /\.vue(\.d\.ts)?$|^(assets\/brand|docs\/images|components|stories|playground|tests|scripts)\/|AI_CONTEXT/,
    )
  const installed = join(dir, 'node_modules', packed.name)
  const notices = readFileSync(join(installed, 'THIRD-PARTY-NOTICES.md'), 'utf8')
  for (const family of ['cormorant-upright', 'noto-naskh-arabic']) {
    const license = readFileSync(join('node_modules', '@fontsource', family, 'LICENSE'), 'utf8')
    assert.ok(notices.includes(license.trim()), 'Missing title font license for ' + family)
  }
  const manifest = JSON.parse(readFileSync(join(installed, 'package.json'), 'utf8'))
  assert.equal(manifest.name, packed.name)
  assert.equal(manifest.version, packed.version)
  assert.equal(manifest.license, 'MIT')
  assert.ok(!Object.keys(manifest.exports).some((key) => key.startsWith('./brand/')))
  for (const file of [
    'LICENSE',
    'THIRD-PARTY-NOTICES.md',
    'docs/agents.md',
    'docs/angular.md',
    'docs/compatibility.md',
    'docs/maintenance.md',
    'docs/migration.md',
    'docs/usage.md',
    'docs/plus.md',
    'docs/accessibility.md',
    'docs/templates.md',
    'docs/releases/v' + manifest.version + '.md',
    adapter,
    'skills/use-kencana/SKILL.md',
  ])
    assert.equal(readFileSync(join(installed, file), 'utf8'), readFileSync(file, 'utf8'))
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
    import { defineKencanaPlus, plusTagNames } from '@kaikid/kencana/plus'
    import { icons } from '@kaikid/kencana/icons'
    import { palettes } from '@kaikid/kencana/tokens'
    const require = createRequire(import.meta.url)
    defineKencanaPlus()
    defineKencana()
    assert.deepEqual(require('@kaikid/kencana/plus').plusTagNames, plusTagNames)
    assert.deepEqual(require('@kaikid/kencana').tagNames, tagNames)
    assert.deepEqual(require('@kaikid/kencana/icons').icons, icons)
    assert.deepEqual(require('@kaikid/kencana/tokens').palettes, palettes)
    assert.match(renderToString(createElement('kc-button', {icon:'wau'}, 'Fly')), /<kc-button icon="wau">Fly<\\/kc-button>/)
  `,
  )
  run(dir, process.execPath, 'server.mjs')
  run(
    dir,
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
    'contracts.tsx',
  )
}

const titleRuns = [
  ['#rumi', /^Cormorant Upright/i, '600'],
  ['#jawi', /^Noto Naskh Arabic/i, '500'],
  ['#letters', /^Noto Naskh Arabic/i, '500'],
]

// A loaded face can still fall back for individual glyphs. Inspect the actual rendered runs.
async function checkFontRuns(page, runs, custom) {
  await page.evaluate(() => document.fonts.ready)
  if (!custom) assert.equal(await page.evaluate(() => document.fonts.size), 0)
  const client = await page.context().newCDPSession(page)
  await client.send('DOM.enable')
  await client.send('CSS.enable')
  const { root } = await client.send('DOM.getDocument')
  for (const [selector, family, weight] of runs) {
    await expect(page.locator(selector)).toHaveCSS('font-weight', weight)
    const { nodeId } = await client.send('DOM.querySelector', { nodeId: root.nodeId, selector })
    const { fonts } = await client.send('CSS.getPlatformFontsForNode', { nodeId })
    assert.ok(
      fonts.some((font) => font.glyphCount > 0),
      'No rendered text in ' + selector,
    )
    for (const font of fonts) {
      assert.equal(font.isCustomFont, custom, selector + ' rendered with ' + font.familyName)
      if (custom)
        assert.match(font.familyName, family, selector + ' rendered with ' + font.familyName)
    }
  }
  await client.detach()
}

async function checkFonts(page, embedded) {
  await expect(page.locator('#rumi')).toBeVisible()
  await expect(page.locator('#jawi')).toHaveText('کنچان')
  await checkFontRuns(
    page,
    [
      ...titleRuns,
      ['#specimen-heading', /^Cormorant Garamond/i, '700'],
      ['#body-copy', /^DM Sans/i, '400'],
      ...(embedded ? [['#signature', /^Dancing Script/i, '600']] : []),
    ],
    embedded,
  )
}

async function checkBookingStyles(page, url) {
  const installed = join(dir, 'node_modules/@kaikid/kencana')
  // Measure both pages cold, even when Vite shares their CSS and font chunks.
  const client = await page.context().newCDPSession(page)
  await client.send('Network.enable')
  await client.send('Network.setCacheDisabled', { cacheDisabled: true })
  for (const mixed of [false, true]) {
    await page.goto(url + (mixed ? 'mixed.html' : 'rumi.html'))
    await expect(page.getByRole('button', { name: 'Book a place' })).toBeVisible()
    await checkFontRuns(page, mixed ? titleRuns : titleRuns.slice(0, 1), true)
    const requests = await page.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .filter((entry) => entry.name.endsWith('.woff2'))
        .map(({ name, encodedBodySize, decodedBodySize, transferSize }) => ({
          name: name.split('/').pop(),
          encodedBodySize,
          decodedBodySize,
          transferSize,
        })),
    )
    const expected = mixed ? [rumiFont, jawiFont] : [rumiFont]
    assert.equal(requests.length, expected.length)
    for (const file of expected) {
      const request = requests.find(({ name }) => name.startsWith(basename(file, '.woff2')))
      assert.ok(request?.transferSize > 0, 'Expected a cold request for ' + file)
      assert.equal(request.decodedBodySize, readFileSync(join(installed, 'dist', file)).length)
    }
    const bytes = requests.reduce((sum, entry) => sum + entry.encodedBodySize, 0)
    console.log(mixed ? 'Rumi and Jawi' : 'Rumi only', bytes, 'WOFF2 payload bytes')
  }
  await client.detach()
  // A local override must stop at each nested palette, including a return to core.
  const brand = (id) =>
    page
      .locator('#' + id + ' button')
      .first()
      .evaluate((node) => getComputedStyle(node).getPropertyValue('--kc-brand').trim())
  const tokens = (name) =>
    JSON.parse(readFileSync(join(installed, 'design-tokens', name + '.json'), 'utf8'))
  const kebun = tokens('kebun')
  const zamrud = tokens('themes')
  for (const [theme, palette] of Object.entries(kebun)) {
    for (const mode of ['suria', 'purnama']) {
      await page
        .locator('#garden')
        .evaluate((node, attrs) => Object.assign(node.dataset, attrs), {
          kcTheme: theme,
          kcMode: mode,
        })
      assert.equal(await brand('garden'), palette[mode].brand)
      assert.equal(await brand('custom'), '#563472')
      assert.equal(await brand('nested'), kebun.melur.suria.brand)
      assert.equal(await brand('core'), zamrud.purnama.brand)
      assert.equal(await brand('existing'), '#824531')
    }
  }
}

function buildApp() {
  write(
    'vite.config.mjs',
    "export default {build:{rolldownOptions:{input:['index.html','partial.html','workshop.html','react.html','rumi.html','mixed.html']}}}",
  )
  const jawi = `<bdi id="jawi" lang="ms-Arab" dir="rtl">کنچان</bdi>
    <bdi id="letters" lang="ms-Arab" dir="rtl">چ ڠ ڤ ڽ ݢ ۏ</bdi>`
  for (const mixed of [false, true]) {
    write(
      mixed ? 'mixed.html' : 'rumi.html',
      `<!doctype html>
      <html lang="ms"><meta charset="utf-8"><title>Workshop booking</title>
      <script type="module">
        import '@kaikid/kencana/css/core.css'
        import '@kaikid/kencana/css/rumi.css'
        ${mixed ? "import '@kaikid/kencana/css/jawi.css'" : ''}
        import '@kaikid/kencana/css/kebun.css'
        import { defineButton, defineTheme } from '@kaikid/kencana'
        defineButton()
        defineTheme()
      </script>
      <style>
        .studio[data-kc-theme="pudina"][data-kc-mode="purnama"]{--kc-brand:#563472;--kc-brand-hover:#43265d;--kc-on-brand:#ffffff}
        .studio[data-kc-theme="nila"][data-kc-mode="suria"]{--kc-brand:#824531}
      </style>
      <main class="kc-theme" id="garden" data-kc-theme="ros">
        <h1 class="kc-title"><span id="rumi">Tempahan Kencana</span> ${mixed ? jawi : ''}</h1>
        <form><kc-button type="submit">Book a place</kc-button></form>
        <aside id="custom" class="studio" data-kc-theme="pudina" data-kc-mode="purnama">
          <kc-button>Preview</kc-button>
          <section id="nested" data-kc-theme="melur">
            <kc-button>Details</kc-button>
            <kc-theme id="core" theme="zamrud" mode="purnama"><kc-button>Help</kc-button></kc-theme>
          </section>
        </aside>
        <kc-theme id="existing" class="studio" theme="nila" mode="suria"><kc-button>Save</kc-button></kc-theme>
      </main></html>`,
    )
  }
  const specimen = `<h1 class="kc-theme kc-title">
    <span id="rumi">Kencana</span>
    ${jawi}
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
      <p id="signature" class="kc-cursive">Terima kasih</p>
      <kc-card><strong slot="header">Workshop</strong>
        <kc-icon name="wau" label="Wau"></kc-icon><kc-avatar name="Aina Ali"></kc-avatar>
        <kc-badge dot>Open</kc-badge><kc-spinner label="Loading"></kc-spinner>
        <kc-progress label="Bookings" value="52"></kc-progress>
        <kc-icon-button icon="heart" label="Save"></kc-icon-button>
      </kc-card>
      <kc-divider motif="anyaman"></kc-divider>
      <kc-breadcrumb></kc-breadcrumb>
      <kc-dropdown label="Export"></kc-dropdown>
      <kc-tooltip label="Explanation">Help</kc-tooltip>
      <kc-skeleton label="Preparing kit"></kc-skeleton>
      <kc-drawer title="Workshop kit" side="start">Materials</kc-drawer>
      <kc-toast dismiss-label="Dismiss notice">Saved</kc-toast>
      <form>
        <kc-text-field label="Name" name="name" required></kc-text-field>
        <kc-textarea label="Message" name="message"></kc-textarea>
        <kc-select label="Craft" name="craft" value="wau"></kc-select>
        <kc-multi-select label="Activities" name="activities"></kc-multi-select>
        <kc-number-field label="Copies" name="copies" value="0" min="0" max="4"></kc-number-field>
        <kc-date-range label="Visit" start-label="Arrival" end-label="Departure"
          start-name="arrival" end-name="departure" start="2027-06-01" end="2027-06-02"></kc-date-range>
        <kc-time-picker label="Start time" name="startTime" value="09:15"
          min="09:00" max="17:00" minute-step="15" required></kc-time-picker>
        <kc-radio-group label="Kit" name="kit" value="wau"></kc-radio-group>
        <kc-checkbox name="paid" label="Paid"></kc-checkbox>
        <kc-switch name="alerts" label="Alerts" checked></kc-switch>
        <kc-button type="submit">Join</kc-button><kc-button type="reset">Reset</kc-button>
      </form>
      <kc-stepper label="Steps"><span slot="finish">Check itinerary</span></kc-stepper>
      <kc-autocomplete label="City"></kc-autocomplete>
      <kc-date-picker label="Date" min="2027-01-01"></kc-date-picker>
      <kc-file-upload label="Notes" multiple></kc-file-upload>
      <kc-dialog title="Details">Registered</kc-dialog>
      <kc-alert dismissible>Ready</kc-alert>
      <kc-tabs label="Menu"><span slot="boat">Boat trip</span></kc-tabs>
      <kc-accordion><span slot="wau">Kite making</span></kc-accordion>
      <kc-pagination pages="3"></kc-pagination>
      <kc-data-table caption="Places"></kc-data-table>
      <kc-app-bar>Studio</kc-app-bar>
      <kc-link href="#gallery">Gallery</kc-link>
      <kc-menubar label="Studio tools"></kc-menubar>
      <kc-container id="gallery"><kc-paper raised>
        <kc-typography variant="title">Textiles</kc-typography>
        <kc-image-list label="Motifs"><kc-icon name="wau"></kc-icon></kc-image-list>
        <kc-masonry><kc-box surface="soft">Cotton</kc-box></kc-masonry>
        <kc-grid>
          <kc-tree-view label="Patterns"></kc-tree-view>
          <kc-list label="Materials"></kc-list>
          <kc-timeline label="Printing"></kc-timeline>
          <kc-bar-chart label="Sales"></kc-bar-chart>
        </kc-grid>
        <kc-stack>
          <kc-avatar-group label="Crew"><kc-avatar name="Maya Noor"></kc-avatar></kc-avatar-group>
          <kc-chip>Print</kc-chip>
          <kc-button-group label="Tools"><kc-toggle-button label="Pin"></kc-toggle-button></kc-button-group>
          <kc-slider label="Brightness" value="70"></kc-slider>
          <kc-rating label="Score" value="4"></kc-rating>
          <kc-transfer-list label="Materials"></kc-transfer-list>
          <kc-fab label="Add a pattern" icon="plus"></kc-fab>
          <kc-speed-dial label="More actions"></kc-speed-dial>
          <kc-popover label="Hours">Monday to Friday</kc-popover>
          <kc-backdrop label="Saving"><kc-circular-progress value="80" label="Drying"></kc-circular-progress></kc-backdrop>
        </kc-stack>
      </kc-paper></kc-container>
      <kc-bottom-navigation label="Studio views"></kc-bottom-navigation>
    </kc-theme></main></html>`,
  )
  write(
    'main.js',
    `
    import '@kaikid/kencana/css'
    import '@kaikid/kencana/css/cursive.css'
    import {defineKencana, icons, tagNames, palettes, themeNames} from '@kaikid/kencana'
    const get = name => document.querySelector('kc-' + name)
    const options = [{value:'wau',label:'Kite'},{value:'boat',label:'Boat'}]
    get('transfer-list').options = options
    get('transfer-list').defaultValue = ['wau']
    get('transfer-list').value = ['boat', 'missing']
    for (const key of ['bottom-navigation','menubar','speed-dial','list','tree-view','timeline']) get(key).items = options
    get('bar-chart').items = [{label:'Kite',value:6}]
    get('autocomplete').options = [{value:'KUL',label:'Kuala Lumpur'}]
    get('stepper').items = [{value:'choose',label:'Choose'},{value:'finish',label:'Finish'}]
    get('select').options = options
    get('multi-select').options = options
    get('multi-select').defaultValue = ['boat']
    get('multi-select').value = ['boat', 'missing']
    defineKencana()
    defineKencana()
    get('radio-group').options = get('tabs').items = get('accordion').items = options
    get('data-table').columns = [{key:'seats', label:'Seats',sortable:true}]
    get('data-table').rows = [{id:1,seats:20},{id:2,seats:8}]
    get('breadcrumb').items = [{label:'Catalogue',href:'/catalogue'},{label:'Kit'}]
    get('dropdown').items = [{label:'Print',value:'print'},{label:'Copy',value:'copy',disabled:true},{label:'Save as PDF',value:'pdf'}]
    window.dividerPath = icons.anyaman
    window.changes = []
    document.addEventListener('kc-change', e => changes.push(e.detail))
    document.addEventListener('kc-dismiss', e => e.target.remove())
    document.addEventListener('kc-close', () => window.closedDialog = true)
    get('text-field').addEventListener('invalid', () => window.invalidField = true)
    document.querySelector('form').onsubmit = e => {
      e.preventDefault()
      const data = new FormData(e.target)
      window.submission = {...Object.fromEntries(data), activities: data.getAll('activities')}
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
  `,
  )
  run(dir, 'node_modules/.bin/vite', 'build')
}

async function checkWorkshop(page, url) {
  const button = (name) => page.getByRole('button', { name, exact: true })
  const field = page.getByRole('combobox', { name: 'Motif' })
  const selection = page.locator('#selection')
  const brand = () =>
    field.evaluate((node) => getComputedStyle(node).getPropertyValue('--kc-brand').trim())
  await page.goto(url)
  const header = page.getByText('Workshop', { exact: true })
  await expect(header).toBeVisible()
  assert.equal(await header.evaluate((node) => node.assignedSlot?.name), 'header')
  await expect(field.locator('option')).toHaveText(['Choose', 'Kite'])
  await expect(selection).toHaveText('suria')
  const day = await brand()
  assert.ok(day, 'Missing Suria theme styles')
  await button('Night').press('Enter')
  await expect(page.locator('kc-theme')).toHaveAttribute('data-kc-mode', 'purnama')
  const night = await brand()
  assert.ok(night && night !== day, 'Missing Purnama theme styles')
  await expect(field.locator('option')).toHaveText(['Choose', 'Kite', 'Boat'])
  await field.focus()
  await field.selectOption('perahu')
  await expect(selection).toHaveText('purnama perahu')
  await button('Join').click()
  await expect(page.locator('#result')).toHaveText('perahu')
  await button('Reset').click()
  await expect(field).toHaveValue('')
  await expect(selection).toHaveText('purnama')
}

async function checkAngularForms(page) {
  const field = page.getByRole('combobox', { name: 'Motif' })
  const touched = page.locator('#touched')
  const toggle = page.getByRole('button', { name: 'Toggle field' })
  await expect(touched).toHaveText('false')
  await page.getByRole('button', { name: 'Choose kite' }).click()
  await expect(field).toHaveValue('wau')
  await expect(touched).toHaveText('false')
  await field.press('Tab')
  await expect(touched).toHaveText('true')
  await toggle.click()
  await expect(field).toBeDisabled()
  assert.equal(
    await page.locator('form').evaluate((form) => new FormData(form).has('motif')),
    false,
  )
  await toggle.click()
  await expect(field).toBeEnabled()
  await expect(field).toHaveValue('wau')

  const sample = page.getByRole('combobox', { name: 'Sample' })
  const pattern = page.getByRole('combobox', { name: 'Pattern' })
  await expect(sample).toHaveValue('wau')
  await expect(pattern).toHaveValue('wau')
  await sample.selectOption('perahu')
  await expect(page.locator('#alternate')).toHaveText('perahu / wau')
  await pattern.selectOption('perahu')
  await expect(page.locator('#alternate')).toHaveText('perahu / perahu')
  await page.getByRole('button', { name: 'Clear sample' }).click()
  await expect(sample).toHaveValue('')
  await expect(pattern).toHaveValue('perahu')

  const guest = page.getByRole('textbox', { name: 'Guest' })
  const activities = page.getByRole('combobox', { name: 'Activities' })
  const guests = page.getByRole('spinbutton', { name: 'Guests' })
  const start = page.getByLabel('Start date', { exact: true })
  const end = page.getByLabel('End date', { exact: true })
  const time = page.locator('kc-time-picker input[type=time]')
  const notes = page.getByRole('textbox', { name: 'Notes' })
  const kite = page.getByRole('radio', { name: 'Kite' })
  const boat = page.getByRole('radio', { name: 'Boat' })
  const member = page.getByRole('checkbox', { name: 'Member' })
  const updates = page.getByRole('switch', { name: 'Updates' })
  const density = page.getByRole('slider', { name: 'Weave density' })
  const rating = page.getByRole('radio', { name: '2 / 5' })
  const patterns = page.locator('kc-transfer-list')
  const patternBoat = patterns.getByRole('checkbox', { name: 'Boat' })
  const bookmark = page.getByRole('button', { name: 'Save workshop' })
  const values = () => page.locator('#fields').evaluate((node) => JSON.parse(node.textContent))
  const data = () =>
    page.locator('form').evaluate((form) => {
      const values = new FormData(form)
      const submitted = Object.fromEntries(values)
      for (const name of ['activities', 'patterns'])
        if (values.has(name)) submitted[name] = values.getAll(name)
      return submitted
    })
  const toggleForm = page.getByRole('button', { name: 'Toggle form' })
  await page.getByRole('button', { name: 'Load guest' }).click()
  await expect(page.locator('kc-multi-select')).toHaveJSProperty('value', ['wau'])
  await expect(guests).toHaveValue('0')
  await expect(start).toHaveValue('2028-02-28')
  await expect(end).toHaveValue('2028-02-29')
  await expect(time).toHaveValue('09:15')
  await expect(page.locator('kc-time-picker')).toHaveJSProperty('minuteStep', 15)
  await expect(guest).toHaveValue('Hana')
  await expect(notes).toHaveValue('Morning')
  await expect(kite).toBeChecked()
  await expect(member).toBeChecked()
  await expect(updates).not.toBeChecked()
  await expect(density).toHaveValue('65')
  await expect(rating).toBeChecked()
  await expect(patterns).toHaveJSProperty('value', ['wau'])
  await expect(bookmark).toHaveAttribute('aria-pressed', 'false')
  assert.equal((await data()).member, 'paid')
  await toggleForm.click()
  for (const input of [
    activities,
    guests,
    start,
    end,
    time,
    guest,
    notes,
    kite,
    boat,
    member,
    updates,
    density,
    rating,
    patternBoat,
    bookmark,
  ])
    await expect(input).toBeDisabled()
  assert.deepEqual(await data(), {})
  await toggleForm.click()
  await activities.fill('Bo')
  await activities.press('ArrowDown')
  await activities.press('Enter')
  await activities.press('Escape')
  await page.getByRole('button', { name: 'Increase Guests' }).click()
  await end.fill('2028-03-01')
  await time.fill('13:45')
  await guest.fill('Aina')
  await notes.fill('Batik')
  await boat.check()
  await member.press('Space')
  await updates.press('Space')
  await density.press('ArrowRight')
  await rating.press('ArrowRight')
  await patternBoat.press('Space')
  await patterns.getByRole('button', { name: 'Add (1)' }).press('Enter')
  await bookmark.press('Space')
  await expect.poll(values).toEqual({
    motif: 'wau',
    visit: { start: '2028-02-28', end: '2028-03-01' },
    startTime: '13:45',
    activities: ['wau', 'perahu'],
    guests: '1',
    guest: 'Aina',
    notes: 'Batik',
    kit: 'perahu',
    member: false,
    updates: true,
    density: '70',
    rating: '3',
    patterns: ['wau', 'perahu'],
    bookmark: true,
  })
  assert.deepEqual(await data(), {
    motif: 'wau',
    start: '2028-02-28',
    end: '2028-03-01',
    startTime: '13:45',
    activities: ['wau', 'perahu'],
    guests: '1',
    guest: 'Aina',
    notes: 'Batik',
    kit: 'perahu',
    updates: 'email',
    density: '70',
    rating: '3',
    patterns: ['wau', 'perahu'],
    bookmark: 'saved',
  })
  await member.press('Space')
  await updates.press('Space')
  await page.getByRole('button', { name: 'Reset', exact: true }).click()
  await expect.poll(values).toEqual({
    motif: '',
    visit: { start: '', end: '' },
    startTime: '',
    activities: [],
    guests: '',
    guest: '',
    notes: '',
    kit: '',
    member: false,
    updates: true,
    density: '50',
    rating: '',
    patterns: [],
    bookmark: false,
  })
  await expect(member).not.toBeChecked()
  await expect(updates).toBeChecked()
  await expect(boat).not.toBeChecked()
  await expect(density).toHaveValue('50')
  await expect(page.locator('kc-rating')).toHaveJSProperty('value', '')
  await expect(patterns).toHaveJSProperty('value', [])
  await expect(bookmark).toHaveAttribute('aria-pressed', 'false')
  await expect(page.locator('kc-multi-select')).toHaveJSProperty('value', [])
  await expect(guests).toHaveValue('')
  await expect(start).toHaveValue('')
  await expect(end).toHaveValue('')
  await expect(time).toHaveValue('')
  await expect(guest).toHaveValue('')
  await expect(notes).toHaveValue('')
  await page.getByRole('checkbox', { name: 'Reminder' }).press('Space')
  await page.getByRole('textbox', { name: 'Nickname' }).fill('Ina')
  await expect(page.locator('#template')).toHaveText('true / Ina')

  const design = page.getByRole('combobox', { name: 'Design' })
  await design.fill('Bo')
  await expect(page.locator('#design')).toHaveText('Bo')
  await design.press('ArrowDown')
  await design.press('Enter')
  await expect(page.locator('#design')).toHaveText('perahu')
  await expect(design).toHaveValue('Boat')

  const arrival = page.locator('kc-date-picker input[type=date]')
  const receipts = page.locator('kc-file-upload input')
  await expect(arrival).toHaveValue('2028-02-29')
  await arrival.fill('2028-03-11')
  await receipts.setInputFiles([
    { name: 'bus.txt', mimeType: 'text/plain', buffer: Buffer.from('Bus') },
    { name: 'rail.txt', mimeType: 'text/plain', buffer: Buffer.from('Train') },
  ])
  await expect(page.locator('#documents')).toHaveText('2028-03-11 / bus.txt, rail.txt')
  await page.getByRole('button', { name: 'Replace receipts' }).click()
  await expect(page.locator('#file-error')).toHaveText('InvalidStateError')
  await expect(page.locator('#documents')).toHaveText('2028-03-11 / bus.txt, rail.txt')
  await page.getByRole('button', { name: 'Clear details' }).click()
  await expect(arrival).toHaveValue('2028-02-29')
  await expect(receipts).toHaveValue('')
  await expect(page.locator('#documents')).toHaveText('2028-02-29 /')
}

async function checkBrowser(root, check) {
  const server = await preview({
    root,
    configFile: false,
    preview: { port: 0, host: '127.0.0.1' },
  })
  let browser
  try {
    browser = await chromium.launch()
    const page = await browser.newPage()
    const errors = []
    page.on('pageerror', (error) => errors.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text())
    })
    page.setDefaultTimeout(10000)
    await check(page, server.resolvedUrls.local[0])
    assert.deepEqual(errors, [])
  } finally {
    await Promise.all([browser?.close(), server.close()])
  }
}

async function checkOverlays(page) {
  await expect(page.getByRole('link', { name: 'Catalogue' })).toHaveAttribute(
    'href',
    '/catalogue',
  )
  await expect(page.locator('kc-breadcrumb [aria-current=page]')).toHaveText('Kit')
  await expect(page.getByRole('status', { name: 'Preparing kit' })).toBeVisible()
  const help = page.getByRole('button', { name: 'Help' })
  await help.focus()
  await expect(help).toHaveAccessibleDescription('Explanation')
  await expect(page.getByRole('tooltip')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('tooltip')).toHaveCount(0)
  const trigger = page.getByRole('button', { name: 'Export' })
  await trigger.press('ArrowDown')
  await expect(page.getByRole('menuitem', { name: 'Print' })).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('menuitem', { name: 'Save as PDF' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(trigger).toBeFocused()
  assert.equal(await page.evaluate(() => window.changes.at(-1)), 'pdf')
  await page.locator('kc-drawer').evaluate((node) => node.showModal())
  await expect(page.getByRole('dialog', { name: 'Workshop kit' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await page.locator('kc-toast').evaluate((node) => (node.open = true))
  await page.getByRole('button', { name: 'Dismiss notice' }).click()
  await expect(page.locator('kc-toast [role=status]')).toBeHidden()
}

async function checkWeb(page, url) {
  const button = (name) => page.getByRole('button', { name, exact: true })
  await checkBookingStyles(page, url)
  await page.goto(url + 'partial.html')
  await checkFonts(page, false)
  await page.goto(url)
  await checkFonts(page, true)
  assert.deepEqual(await page.evaluate(() => window.missing), [])
  assert.deepEqual(await page.evaluate(() => window.mismatches), [])
  await expect(page.getByText('Workshop', { exact: true })).toBeVisible()
  const divider = page.locator('kc-divider').getByRole('separator')
  await expect(divider).toBeVisible()
  await expect(divider.locator('path')).toHaveAttribute(
    'd',
    await page.evaluate(() => window.dividerPath),
  )
  await button('Join').click()
  await page.waitForFunction(() => window.invalidField)
  assert.equal(await page.evaluate(() => window.submission), undefined)
  await page.locator('kc-text-field input').fill('Aina')
  await page.locator('textarea').fill('Hello')
  const craft = page.getByRole('combobox', { name: 'Craft' })
  await craft.selectOption('boat')
  await expect(page.locator('kc-transfer-list')).toHaveJSProperty('value', ['boat'])
  const activities = page.getByRole('combobox', { name: 'Activities' })
  await expect(button('Remove Boat')).toBeVisible()
  await activities.fill('Ki')
  await activities.press('ArrowDown')
  await activities.press('Enter')
  await activities.press('Escape')
  assert.deepEqual(await page.evaluate(() => window.changes.at(-1)), ['boat', 'wau'])
  const copies = page.getByRole('spinbutton', { name: 'Copies' })
  await button('Increase Copies').click()
  await expect(copies).toHaveValue('1')
  const departure = page.locator('kc-date-range').getByLabel('Departure', { exact: true })
  await departure.fill('2027-06-03')
  assert.deepEqual(await page.evaluate(() => window.changes.at(-1)), {
    start: '2027-06-01',
    end: '2027-06-03',
  })
  const time = page.locator('kc-time-picker input[type=time]')
  await expect(time).toHaveAccessibleName('Start time')
  await expect(time).toHaveValue('09:15')
  await time.fill('12:07')
  assert.equal(
    await page.locator('kc-time-picker').evaluate((field) => field.validity.stepMismatch),
    true,
  )
  await time.fill('14:30')
  assert.equal(await page.evaluate(() => window.changes.at(-1)), '14:30')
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
    activities: ['boat', 'wau'],
    copies: '1',
    arrival: '2027-06-01',
    departure: '2027-06-03',
    startTime: '14:30',
    kit: 'boat',
    paid: 'on',
    alerts: 'on',
  })
  await page.keyboard.press('Escape')
  await page.waitForFunction(() => window.closedDialog)
  await expect(button('Join')).toBeFocused()
  await button('Reset').click()
  await expect(craft).toHaveValue('wau')
  await expect(page.locator('kc-multi-select')).toHaveJSProperty('value', ['boat'])
  await expect(copies).toHaveValue('0')
  await expect(departure).toHaveValue('2027-06-02')
  await expect(time).toHaveValue('09:15')
  await button('Dismiss').click()
  await expect(page.locator('kc-alert')).toHaveCount(0)
  await page.getByRole('tab', { name: 'Kite' }).press('ArrowRight')
  await expect(page.getByText('Boat trip')).toBeVisible()
  await page.locator('kc-accordion').getByRole('button', { name: 'Kite', exact: true }).click()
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
  await checkOverlays(page)
  await button('Choose').press('ArrowRight')
  await expect(page.getByText('Check itinerary')).toBeVisible()
  const city = page.getByRole('combobox', { name: 'City' })
  await city.fill('Kua')
  await city.press('ArrowDown')
  await city.press('Enter')
  await expect(page.locator('kc-autocomplete')).toHaveJSProperty('value', 'KUL')
  const date = page.locator('kc-date-picker')
  await date.locator('input[type=date]').fill('2027-06-01')
  await expect(date).toHaveJSProperty('value', '2027-06-01')
  const upload = page.locator('kc-file-upload')
  await upload
    .locator('input')
    .setInputFiles({ name: 'notes.txt', mimeType: 'text/plain', buffer: Buffer.from('notes') })
  assert.equal(await upload.evaluate((e) => e.files[0].text()), 'notes')
  await upload.evaluate((e) => e.clear())
  assert.equal(await upload.evaluate((e) => e.files.length), 0)
  const table = page.locator('kc-data-table')
  await table.evaluate((e) => {
    e.selectable = true
    e.sticky = true
    e.filter = '20'
  })
  await table.getByRole('checkbox', { name: 'Select all visible rows' }).check()
  await table.evaluate((e) => {
    e.filter = ''
  })
  await expect(table.getByRole('checkbox', { name: 'Select row 1' })).toBeChecked()
  await expect(table.getByRole('checkbox', { name: 'Select row 2' })).not.toBeChecked()
  await checkWorkshop(page, url + 'workshop.html')
  await checkWorkshop(page, url + 'react.html')
}

try {
  const { archive, packed } = consumerArchive(temp)
  console.log('Testing HTML and React against', archive)
  install('web', archive)
  checkArchive(packed)
  checkModules()
  buildApp()
  await checkBrowser(dir, checkWeb)
  for (const name of ['angular', 'svelte', 'vue']) {
    console.log('Testing', name, 'against', archive)
    const cwd = install(name, archive)
    if (name === 'angular')
      cpSync(
        join(cwd, 'node_modules', packed.name, adapter),
        join(cwd, 'kc-select-value-accessor.ts'),
      )
    run(cwd, 'npm', 'run', 'build')
    await checkBrowser(cwd, async (page, url) => {
      await checkWorkshop(page, url)
      if (name === 'angular') await checkAngularForms(page)
    })
  }
  console.log(
    'Packed consumers passed. Verified files, modules, strict TSX, HTML, React, Angular forms, Svelte, Vue 3, fonts, themes, slots, forms, dialog and widgets in Chromium.',
  )
} finally {
  rmSync(temp, { recursive: true, force: true })
}
