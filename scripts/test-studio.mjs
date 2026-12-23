import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { copyFileSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import AxeBuilder from '@axe-core/playwright'
import { chromium, expect, firefox, webkit } from '@playwright/test'
import { preview } from 'vite'
import { consumerArchive } from './consumer-archive.mjs'

function buildStudio(cwd) {
  const { archive, packed } = consumerArchive(cwd)
  const source = 'examples/print-studio'
  for (const file of readdirSync(source)) {
    if (/\.(tsx?|html|css)$/.test(file) || ['package.json', 'tsconfig.json'].includes(file))
      copyFileSync(join(source, file), join(cwd, file))
  }
  copyFileSync(archive, join(cwd, 'kencana.tgz'))
  const run = (...args) => execFileSync('npm', args, { cwd, stdio: 'inherit' })
  run(
    'install',
    '--no-package-lock',
    '--include=dev',
    '--ignore-scripts',
    '--prefer-offline',
    '--no-audit',
    '--no-fund',
  )
  const installed = JSON.parse(
    readFileSync(join(cwd, 'node_modules', packed.name, 'package.json'), 'utf8'),
  )
  assert.equal(installed.version, packed.version)
  assert.ok(!existsSync(join(cwd, 'node_modules', 'vue')))
  run('run', 'build')
}

async function scan(page, state) {
  await page.evaluate(() => document.fonts.ready)
  assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    state + ' page overflow',
  )
  const { violations } = await new AxeBuilder({ page }).analyze()
  assert.deepEqual(
    violations.map(({ id, nodes }) => [
      id,
      nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
    ]),
    [],
    state,
  )
}

async function workflow(page, url, width) {
  page.setDefaultTimeout(8000)
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('request', (request) => {
    if (request.method() !== 'GET' || !request.url().startsWith(url)) errors.push(request.url())
  })
  const button = (name) => page.getByRole('button', { name, exact: true })
  const jobs = page.locator('.job')
  const dialog = page.getByRole('dialog')
  // The app supplies the form in a light DOM slot.
  const editor = page.locator('kc-drawer')
  const field = (name) => editor.getByRole('textbox', { name, exact: true })
  const pieces = editor.getByRole('spinbutton', { name: 'Pieces' })
  const status = editor.getByRole('combobox', { name: 'Status' })
  const search = page.getByRole('searchbox', { name: 'Search orders' })
  const product = page.getByRole('combobox', { name: 'Product', exact: true })
  const order = 'Moon garden'
  const newOrder = button('New order')
  await page.goto(url)
  await expect(jobs).toHaveCount(7)
  if (width === 320) await button('Use dark mode').click()
  await expect(page.locator('kc-theme')).toHaveAttribute(
    'data-kc-mode',
    width === 320 ? 'purnama' : 'suria',
  )
  await scan(page, 'board')
  await product.selectOption('Posters')
  await expect(jobs).toHaveCount(2)
  await search.fill('pulau')
  await expect(page.getByText('No matching orders')).toBeVisible()
  await button('Clear filters').click()
  await expect(jobs).toHaveCount(7)
  await newOrder.press('Enter')
  await expect(dialog).toBeVisible()
  await button('Save order').press('Enter')
  await expect(field('Order name')).toBeFocused()
  await expect(field('Order name')).toHaveAccessibleErrorMessage('Enter an order name.')
  const nameError = editor.getByText('Enter an order name.')
  await expect(nameError).toBeVisible()
  await expect(nameError).toHaveAttribute('aria-live', 'polite')
  await expect(nameError).not.toHaveAttribute('role')
  await scan(page, 'invalid editor')
  await field('Order name').fill(order)
  await field('Customer').fill('Studio Dahlia')
  await editor.getByRole('combobox', { name: 'Product' }).selectOption('Tote bags')
  await expect(pieces).toHaveValue('1')
  await pieces.fill('')
  await pieces.press('Enter')
  await expect(pieces).toHaveAccessibleErrorMessage('Enter the number of pieces.')
  const quantityError = editor.getByText('Enter a whole number from 1 to 9999.')
  for (const invalid of ['0', '10000', '1.5']) {
    await pieces.fill(invalid)
    await pieces.press('Enter')
    await expect(pieces).toBeFocused()
    await expect(pieces).toHaveValue(invalid)
    await expect(quantityError).toBeVisible()
  }
  await expect(quantityError).toHaveAttribute('aria-live', 'polite')
  await pieces.fill('9999')
  await expect(quantityError).toHaveCount(0)
  await pieces.press('ArrowUp')
  await expect(pieces).toHaveValue('9999')
  await pieces.fill('28')
  await button('Decrease Pieces').press('Enter')
  await expect(pieces).toHaveValue('27')
  await button('Increase Pieces').click()
  await expect(pieces).toHaveValue('28')
  const due = editor.locator('input[type=date]')
  const calendar = button('Choose date for Due date')
  const submittedDate = () =>
    editor.locator('form').evaluate((form) => new FormData(form).get('due'))
  await due.fill('2030-08-01')
  await calendar.click()
  await button('Clear').click()
  assert.equal(await submittedDate(), '')
  await due.fill('2030-08-30')
  await calendar.press('Enter')
  await expect(page.getByRole('grid')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(calendar).toBeFocused()
  await expect(due).toHaveValue('2030-08-30')
  await calendar.click()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Enter')
  await expect(due).toHaveValue('2030-08-31')
  assert.equal(await submittedDate(), '2030-08-31')
  await status.selectOption('Printing')
  await field('Customer').press('Enter')
  await expect(dialog).toHaveCount(0)
  await expect(page.getByText('8 active orders · 305 pieces')).toBeVisible()
  const item = page.getByRole('button', { name: /Moon garden/ })
  await expect(item).toContainText('28 × Tote bags')
  await expect(page.locator('kc-toast')).toContainText(order + ' saved')
  await button('Dismiss').click()
  await item.press('Enter')
  await expect(pieces).toHaveValue('28')
  await expect(editor.locator('input[type=date]')).toHaveValue('2030-08-31')
  await field('Customer').fill('Discard me')
  await page.keyboard.press('Escape')
  await expect(item).toBeFocused()
  await expect(item).toContainText('Studio Dahlia')
  await item.press('Enter')
  await expect(field('Customer')).toHaveValue('Studio Dahlia')
  await status.selectOption('Collected')
  await button('Save order').click()
  await expect(page.getByRole('table')).toBeVisible()
  await button('Dismiss').click()
  await button('Pieces').click()
  await expect(page.getByRole('columnheader', { name: /Pieces/ })).toHaveAttribute(
    'aria-sort',
    'ascending',
  )
  await scan(page, 'sorted orders')
  await page.reload()
  await expect(jobs).toHaveCount(7)
  await button('All orders').click()
  await search.fill('Dahlia')
  await expect(page.getByRole('row')).toHaveCount(2)
  await expect(page.getByRole('row').last()).toContainText('Collected')
  await button(order).click()
  await expect(status).toHaveValue('Collected')
  await status.selectOption('Ready')
  await button('Save order').click()
  await button('Board').click()
  await expect(
    page.getByRole('region', { name: 'Ready' }).getByRole('button', { name: /Moon garden/ }),
  ).toBeVisible()

  // Simulate an origin where the browser disallows storage.
  await page.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Blocked', 'SecurityError')
      },
    }),
  )
  await page.reload()
  await expect(page.getByText('Storage unavailable')).toBeVisible()
  await jobs.first().click()
  await field('Customer').fill('Temporary client')
  await button('Save order').click()
  await expect(jobs.first()).toContainText('Temporary client')
  assert.deepEqual(errors, [])
}

const dir = mkdtempSync(join(tmpdir(), 'kencana-studio-'))
let server
try {
  buildStudio(dir)
  server = await preview({
    root: dir,
    configFile: false,
    preview: { host: '127.0.0.1', port: 0 },
  })
  for (const engine of [chromium, firefox, webkit]) {
    const browser = await engine.launch()
    try {
      for (const width of [1280, 320]) {
        const context = await browser.newContext({ viewport: { width, height: 800 } })
        const page = await context.newPage()
        await workflow(page, server.resolvedUrls.local[0], width)
        await context.close()
        console.log('Print studio passed in ' + engine.name() + ' at ' + width + 'px')
      }
    } finally {
      await browser.close()
    }
  }
} finally {
  await server?.close()
  rmSync(dir, { recursive: true, force: true })
}
