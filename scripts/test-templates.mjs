import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cpSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import AxeBuilder from '@axe-core/playwright'
import { chromium, expect } from '@playwright/test'
import { preview } from 'vite'
import lock from '../package-lock.json' with { type: 'json' }
import { consumerArchive } from './consumer-archive.mjs'

function buildTemplates(cwd) {
  const { archive, packed } = consumerArchive(cwd)
  const vite = lock.packages['node_modules/vite'].version
  const run = (cmd, ...args) => execFileSync(cmd, args, { cwd, stdio: 'inherit' })
  writeFileSync(
    join(cwd, 'package.json'),
    JSON.stringify({ private: true, devDependencies: { vite } }),
  )
  run(
    'npm',
    'install',
    '--include=dev',
    '--ignore-scripts',
    '--prefer-offline',
    '--no-audit',
    '--no-fund',
    archive,
  )
  // Exercise the files a consumer copies from npm, including the shipped Vite configuration.
  cpSync(join(cwd, 'node_modules', packed.name, 'templates'), cwd, { recursive: true })
  run('node_modules/.bin/vite', 'build')
}

async function scan(page, state) {
  await page.evaluate(() => document.fonts.ready)
  assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    state + ' overflows',
  )
  const { violations } = await new AxeBuilder({ page }).analyze()
  assert.deepEqual(
    violations.map(({ id, nodes }) => [
      id,
      nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
    ]),
    [],
    'axe violations in ' + state,
  )
}

async function check(page, url) {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('request', (request) => {
    if (request.method() !== 'GET' || !request.url().startsWith(url)) errors.push(request.url())
  })
  const role = (type, name) => page.getByRole(type, { name, exact: true })
  const button = (name) => role('button', name)
  const visit = (name) => role('link', name).click()
  await page.goto(url)
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Workshop bookings')
  await scan(page, 'dashboard')
  await role('combobox', 'Studio').selectOption('Kuching')
  await expect(page.getByRole('row')).toHaveCount(3)
  await expect(page.locator('#booked')).toHaveText('20')
  await button('Booked').press('Enter')
  await button('Booked').press('Enter')
  await expect(page.getByRole('cell').first()).toHaveAccessibleName('Beadwork')

  await visit('Sign in')
  await expect(button('Fill sample')).toBeVisible()
  await scan(page, 'sign-in')
  const email = role('textbox', 'Demo email')
  const code = role('textbox', 'Demo code')
  await button('Sign in').press('Enter')
  await expect(email).toBeFocused()
  await expect(email).toHaveAttribute('aria-invalid', 'true')
  await expect(email).toHaveAccessibleErrorMessage('Use the sample email shown above.')
  await expect(page.getByText('Use the sample email shown above.')).toHaveAttribute(
    'aria-live',
    'polite',
  )
  await email.fill('guest@example.test')
  await email.press('Enter')
  await expect(code).toBeFocused()
  await expect(code).toHaveAccessibleErrorMessage('Check the four sample digits.')
  await scan(page, 'invalid code')
  await button('Fill sample').press('Enter')
  await page.keyboard.press('Enter')
  await expect(role('heading', 'Welcome, guest')).toBeFocused()
  await button('Start over').click()
  await expect(email).toHaveValue('')
  await expect(code).toHaveValue('')
  assert.equal(await page.evaluate(() => localStorage.length), 0)

  await visit('Settings')
  const palette = role('combobox', 'Colour palette')
  const mode = page.getByRole('switch', { name: /Purnama/ })
  const totals = role('switch', 'Show booking totals')
  await palette.selectOption('nila')
  await mode.press('Space')
  await expect(page.locator('html')).toHaveAttribute('data-kc-mode', 'purnama')
  await scan(page, 'settings in Purnama')
  await button('Discard changes').click()
  await expect(palette).toHaveValue('zamrud')
  await expect(mode).not.toBeChecked()
  await palette.selectOption('nila')
  await totals.press('Space')
  await button('Save settings').click()
  await expect(page.getByRole('status')).toHaveText('Settings saved in this browser.')
  await visit('Dashboard')
  await expect(page.locator('html')).toHaveAttribute('data-kc-theme', 'nila')
  await expect(page.locator('.metrics')).toBeHidden()

  await visit('Onboarding')
  const visitor = role('textbox', 'Display name')
  const workshops = role('combobox', 'Workshops')
  const selected = () =>
    page.locator('form').evaluate((form) => new FormData(form).getAll('workshop'))
  await button('Continue').press('Enter')
  await expect(visitor).toBeFocused()
  await expect(visitor).toHaveAccessibleErrorMessage('Enter a display name.')
  await visitor.fill(' ')
  await visitor.press('Enter')
  await expect(page.getByText('Enter a display name.')).toHaveAttribute('aria-live', 'polite')
  await scan(page, 'onboarding validation')
  await visitor.fill('Aina')
  await role('combobox', 'Studio').selectOption('Kuching')
  await visitor.press('Enter')
  await expect(role('heading', 'Choose your workshops')).toBeFocused()
  await button('Continue').click()
  await expect(workshops).toBeFocused()
  await expect(workshops).toHaveAccessibleDescription(/Choose at least one workshop/)
  for (const query of ['bead', 'pandan']) {
    await workshops.fill(query)
    await workshops.press('ArrowDown')
    await workshops.press('Enter')
  }
  await workshops.press('Escape')
  assert.deepEqual(await selected(), ['5', '2'])
  await scan(page, 'two workshops')
  await role('checkbox', 'Include a starter kit').press('Space')
  await button('Continue').click()
  await expect(page.locator('#workshop')).toHaveText('Beadwork, Pandan weaving')
  await expect(page.locator('#kit')).toHaveText('Included')
  await button('Back').click()
  await button('Remove Pandan weaving').press('Enter')
  assert.deepEqual(await selected(), ['5'])
  await button('Back').click()
  await expect(visitor).toHaveValue('Aina')
  await role('combobox', 'Studio').selectOption('Kota Bharu')
  await button('Continue').click()
  assert.deepEqual(await selected(), [])
  await workshops.press('ArrowDown')
  await expect(role('option', 'Wau making (full)')).toBeDisabled()
  await workshops.press('Enter')
  await workshops.press('Escape')
  assert.deepEqual(await selected(), ['6'])
  await button('Back').click()
  await role('combobox', 'Studio').selectOption('George Town')
  await button('Continue').click()
  await workshops.click()
  await role('option', 'Batik painting').click()
  await workshops.press('Escape')
  await button('Continue').click()
  await scan(page, 'review')
  await button('Finish').press('Enter')
  await expect(role('heading', 'Your plan is ready')).toBeFocused()
  await expect(page.getByText('Aina · Batik painting in George Town')).toBeVisible()
  await button('Plan another visit').click()
  await expect(visitor).toHaveValue('')
  assert.deepEqual(await selected(), [])
  await expect(page.locator('kc-multi-select')).toHaveJSProperty('value', [])
  assert.deepEqual(errors, [])
}

const dir = mkdtempSync(join(tmpdir(), 'kencana-templates-'))
let browser
let server
try {
  buildTemplates(dir)
  server = await preview({
    root: dir,
    configFile: false,
    preview: { host: '127.0.0.1', port: 0 },
  })
  browser = await chromium.launch()
  for (const width of [1280, 320]) {
    const context = await browser.newContext({ viewport: { width, height: 900 } })
    const page = await context.newPage()
    await check(page, server.resolvedUrls.local[0])
    console.log(
      'Four packed templates passed keyboard, interaction, layout and axe checks at ' +
        width +
        'px',
    )
    await context.close()
  }
} finally {
  await Promise.all([browser?.close(), server?.close()])
  rmSync(dir, { recursive: true, force: true })
}
