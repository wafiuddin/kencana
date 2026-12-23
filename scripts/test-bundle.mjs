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
async function measure(entry, styles = ['css']) {
  const registrations = Array.isArray(entry) ? entry : [entry]
  writeFileSync(
    join(root, 'index.html'),
    `<!doctype html>
    <title>One control</title>
    <kc-button icon="wau">Fly</kc-button>
    <script type="module">
      ${styles.map((style) => "import '@kaikid/kencana/" + style + "'").join('\n')}
      import { ${registrations.join(', ')} } from '@kaikid/kencana'
      ${registrations.map((name) => name + '()').join('\n')}
    </script>`,
  )
  const { output } = await build({ root, configFile: false, logLevel: 'warn' })
  const sizes = { js: 0, jsGzip: 0, cssGzip: 0, fontBytes: 0 }
  for (const file of output) {
    if (file.type === 'chunk') {
      sizes.js += Buffer.byteLength(file.code)
      sizes.jsGzip += gzipSync(file.code).length
    } else if (file.fileName.endsWith('.css')) sizes.cssGzip += gzipSync(file.source).length
    else if (file.fileName.endsWith('.woff2')) sizes.fontBytes += file.source.length
  }
  assert.ok(sizes.js && sizes.cssGzip)
  return sizes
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
