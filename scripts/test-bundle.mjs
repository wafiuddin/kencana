import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'
import { chromium, expect } from '@playwright/test'
import { build, preview } from 'vite'
import { consumerArchive } from './consumer-archive.mjs'

const root = mkdtempSync(join(tmpdir(), 'kencana-bundle-'))

// Compare registrations on the same page. Count every emitted JS chunk and report CSS separately.
async function measure(entry, styles = ['css'], plus = []) {
  const registrations = Array.isArray(entry) ? entry : [entry]
  writeFileSync(
    join(root, 'index.html'),
    `<!doctype html>
    <title>One control</title>
    <kc-button icon="wau">Fly</kc-button>
    <script type="module">
      ${styles.map((style) => "import '@kaikid/kencana/" + style + "'").join('\n')}
      ${registrations.length ? `import { ${registrations.join(', ')} } from '@kaikid/kencana'` : ''}
      ${plus.length ? `import { ${plus.join(', ')} } from '@kaikid/kencana/plus'` : ''}
      ${[...plus, ...registrations].map((name) => name + '()').join('\n')}
    </script>`,
  )
  const { output } = await build({ root, configFile: false, logLevel: 'warn' })
  const sizes = { js: 0, jsGzip: 0, cssGzip: 0, fontBytes: 0 }
  for (const file of output) {
    const source =
      file.type === 'chunk'
        ? file.code
        : file.fileName.endsWith('.css')
          ? Buffer.from(file.source).toString()
          : file.fileName
    if (!plus.length)
      assert.doesNotMatch(
        source,
        /kc-chart|kc-line-chart|kc-graph|kc-chat|kc-stat|bunga-raya/,
        'Plus code in core',
      )
    if (plus.length && !plus.includes('defineKencanaPlus')) {
      if (!plus.includes('defineExtraIcons')) assert.doesNotMatch(source, /bunga-raya/)
      if (!plus.includes('defineChat') && !plus.includes('defineChatComposer'))
        assert.doesNotMatch(source, /kc-chat-log/)
      if (!plus.includes('defineLineChart'))
        assert.doesNotMatch(source, /Visible series|kc-chart__legend/)
      if (!plus.includes('defineChat')) assert.doesNotMatch(source, /kc-retry/)
      if (!plus.includes('defineGraph')) {
        assert.doesNotMatch(source, /kc-graph["'`]/)
        if (!plus.includes('defineLineChart')) assert.doesNotMatch(source, /kc-chart__network/)
      }
      if (!plus.includes('defineStat')) assert.doesNotMatch(source, /kc-code__head/)
    }
    if (!styles.includes('css/cursive.css'))
      assert.doesNotMatch(source, /kc-cursive|dancing-script/i, 'Cursive font in base styles')
    if (file.type === 'chunk') {
      sizes.js += Buffer.byteLength(file.code)
      sizes.jsGzip += gzipSync(file.code).length
    } else if (file.fileName.endsWith('.css')) sizes.cssGzip += gzipSync(file.source).length
    else if (file.fileName.endsWith('.woff2')) sizes.fontBytes += file.source.length
  }
  assert.ok(sizes.js && sizes.cssGzip)
  return sizes
}

// All additions share the same installed core, so common chunks count just once.
async function measureAdditions(core) {
  const groups = {
    defineKencanaPlus: ['defineKencanaPlus'],
    defineLineChart: ['defineLineChart'],
    defineGraph: ['defineGraph'],
    defineChat: ['defineChat'],
    defineExtraIcons: ['defineExtraIcons'],
    charts: [
      'defineLineChart',
      'defineAreaChart',
      'defineSparkline',
      'defineDonutChart',
      'definePieChart',
      'defineScatterChart',
      'defineGauge',
      'defineGraph',
    ],
    chat: [
      'defineChat',
      'defineChatMessage',
      'defineChatComposer',
      'definePresence',
      'defineTypingIndicator',
      'defineReactions',
    ],
    tools: ['defineStat', 'defineEmptyState', 'defineCodeBlock', 'defineHighlight'],
  }
  const standalone = {}
  for (const entry of ['defineLineChart', 'defineGraph', 'defineChat', 'defineChatComposer']) {
    standalone[entry] = await measure([], ['css'], [entry])
  }
  console.log('Standalone optional registrations with no core registration')
  console.table(standalone)
  const additions = {}
  for (const [name, plus] of Object.entries(groups)) {
    const result = await measure('defineKencana', ['css'], plus)
    assert.equal(result.cssGzip, core.cssGzip)
    assert.ok(result.jsGzip > core.jsGzip, `Missing ${name} registration`)
    additions[name] = result
  }
  additions.cursive = await measure('defineKencana', ['css', 'css/cursive.css'])
  assert.ok(additions.cursive.fontBytes > core.fontBytes, 'Missing cursive font')
  assert.equal(additions.cursive.jsGzip, core.jsGzip, 'Unexpected script for cursive font')
  console.table({ coreWithPlus: additions.defineKencanaPlus })
  console.log('Additional bytes over defineKencana with the default stylesheet')
  console.table(
    Object.entries(additions).map(([name, size]) => ({
      name,
      jsGzip: size.jsGzip - core.jsGzip,
      cssGzip: size.cssGzip - core.cssGzip,
      fontBytes: size.fontBytes - core.fontBytes,
    })),
  )
}

async function checkButton() {
  const server = await preview({
    root,
    configFile: false,
    preview: { host: '127.0.0.1', port: 0 },
  })
  let browser
  try {
    browser = await chromium.launch()
    const page = await browser.newPage()
    await page.goto(server.resolvedUrls.local[0])
    const button = page.getByRole('button', { name: 'Fly' })
    await expect(button).toHaveCSS('display', 'inline-flex')
    await expect(button.locator('path')).toHaveAttribute('d', /.+/)
    await page.evaluate(() => document.fonts.ready)
    const fonts = await page.evaluate(() =>
      performance
        .getEntriesByType('resource')
        .filter((e) => e.name.endsWith('.woff2'))
        .map((e) => e.name),
    )
    assert.equal(fonts.length, 1)
    assert.match(fonts[0], /dm-sans-latin-wght/)
    await button.click()
    assert.equal(await page.evaluate(() => !!customElements.get('kc-select')), false)
  } finally {
    await Promise.all([browser?.close(), server.close()])
  }
}

try {
  const { archive } = consumerArchive(root)
  writeFileSync(join(root, 'package.json'), '{"private":true,"type":"module"}')
  execFileSync(
    'npm',
    ['install', '--offline', '--ignore-scripts', '--no-audit', '--no-fund', archive],
    { cwd: root, stdio: 'inherit' },
  )
  const all = await measure('defineKencana')
  // Keep a fixed benchmark for applications using the first 36 elements.
  const original = await measure([
    'defineButton',
    'defineIconButton',
    'defineIcon',
    'defineSpinner',
    'defineBadge',
    'defineCard',
    'defineProgress',
    'defineAvatar',
    'defineAlert',
    'defineDialog',
    'defineDivider',
    'defineTheme',
    'defineDateRange',
    'defineCheckbox',
    'defineMultiSelect',
    'defineNumberField',
    'defineRadioGroup',
    'defineSelect',
    'defineSwitch',
    'defineTextarea',
    'defineTextField',
    'defineDatePicker',
    'defineTimePicker',
    'defineFileUpload',
    'defineAutocomplete',
    'defineTabs',
    'defineAccordion',
    'definePagination',
    'defineStepper',
    'defineDataTable',
    'defineBreadcrumb',
    'defineDropdown',
    'defineTooltip',
    'defineSkeleton',
    'defineDrawer',
    'defineToast',
  ])
  const button = await measure('defineButton')
  const system = await measure('defineButton', ['css/core.css'])
  await measureAdditions(all)
  const body = await measure('defineButton', ['css/core.css', 'css/body.css'])
  console.table({ defineKencana: all, original, defineButton: button, system, body })
  assert.ok(
    all.jsGzip <= 35000 && original.jsGzip <= 25000 && button.jsGzip <= 15000,
    'Registration JavaScript budget exceeded',
  )
  assert.ok(
    all.cssGzip <= 240000 && system.cssGzip <= 10000 && body.cssGzip <= 11000,
    'CSS budget exceeded',
  )
  assert.equal(system.fontBytes, 0)
  assert.ok(body.fontBytes > 0 && body.fontBytes <= 75000, 'DM Sans WOFF2 budget exceeded')
  assert.equal(button.cssGzip, all.cssGzip)
  assert.ok(button.jsGzip < all.jsGzip, 'A single control should ship less JavaScript')
  await checkButton()
} finally {
  rmSync(root, { force: true, recursive: true })
}
