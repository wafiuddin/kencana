import assert from 'node:assert/strict'
import { execFileSync, spawn } from 'node:child_process'
import { once } from 'node:events'
import { cpSync, mkdtempSync, rmSync } from 'node:fs'
import { createServer } from 'node:net'
import { tmpdir } from 'node:os'
import { basename, join } from 'node:path'
import { chromium, expect } from '@playwright/test'
import { consumerArchive } from './consumer-archive.mjs'

const host = '127.0.0.1'
const apps = {
  next: ['node_modules/next/dist/bin/next', 'start', '--hostname', host],
  nuxt: ['.output/server/index.mjs'],
  sveltekit: ['build/index.js'],
}

async function freePort() {
  const socket = createServer().listen(0, host)
  await once(socket, 'listening')
  const { port } = socket.address()
  socket.close()
  await once(socket, 'close')
  return port
}

async function checkHydration(page, url, probe) {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error' || /hydrat|mismatch/i.test(message.text()))
      errors.push(message.text())
  })
  // Delay client bundles so we can examine server HTML and keep references across hydration.
  const gate = Promise.withResolvers()
  await page.route('**/*', async (route) => {
    if (route.request().resourceType() === 'script') await gate.promise
    await route.continue()
  })
  const choice = page.locator('#choice')
  const form = page.locator('form')
  const data = () => form.evaluate((node) => Object.fromEntries(new FormData(node)))
  const guide = page.locator('#probe')
  const field = page.locator('kc-text-field')
  const select = page.locator('kc-select')
  let original
  try {
    const response = await page.goto(url + '?craft=batik', { waitUntil: 'commit' })
    assert.equal(response.status(), 200)
    await expect(page.getByRole('heading', { name: 'Workshop' })).toBeVisible()
    await expect(choice).toHaveText('batik')
    await expect(select).toHaveAttribute('value', 'batik')
    original = await select.elementHandle()
    assert.equal(
      await original.evaluate((node) => !node.shadowRoot && !node.matches(':defined')),
      true,
    )
    assert.deepEqual(await data(), {})
    if (probe) {
      await expect(guide.getByText('Loading')).toBeVisible()
      await expect(guide.getByText('Booking guide')).toBeVisible()
    }
    // Model an application assigning a property while registration is still pending.
    await field.evaluate((node) => {
      node.value = 'Aina'
    })
  } finally {
    gate.resolve()
  }
  await page.waitForLoadState()
  const control = page.getByRole('combobox', { name: 'Craft' })
  await expect(control).toHaveValue('batik')
  assert.equal(await select.evaluate((node, before) => node === before, original), true)
  await expect(page.getByRole('textbox', { name: 'Name' })).toHaveValue('Aina')
  assert.deepEqual(await data(), { name: 'Aina', craft: 'batik' })
  if (probe) {
    await expect(guide.getByText('Loading')).toHaveCount(0)
    await expect(guide.getByText('Booking guide')).toBeVisible()
  }
  await control.selectOption('wau')
  await expect(choice).toHaveText('wau')
  assert.deepEqual(await data(), { name: 'Aina', craft: 'wau' })
  await page.getByRole('button', { name: 'Reset' }).click()
  await expect(control).toHaveValue('batik')
  await expect(choice).toHaveText('batik')
  assert.deepEqual(await data(), { name: '', craft: 'batik' })
  assert.deepEqual(errors, [])
}

async function testApp(name, args, archive, cwd) {
  console.log('Testing server rendering in', name)
  cpSync(join('scripts/ssr', name), cwd, {
    recursive: true,
    filter: (file) => !/^(\.|node_modules$|build$)/.test(basename(file)),
  })
  const env = { ...process.env, NEXT_TELEMETRY_DISABLED: '1', NUXT_TELEMETRY_DISABLED: '1' }
  const run = (...args) => execFileSync('npm', args, { cwd, env, stdio: 'inherit' })
  run(
    'install',
    '--include=dev',
    '--ignore-scripts',
    '--prefer-offline',
    '--no-audit',
    '--no-fund',
    archive,
  )
  run('run', 'build')

  const port = await freePort()
  const url = 'http://' + host + ':' + port + '/'
  const server = spawn(process.execPath, args, {
    cwd,
    env: { ...env, NODE_ENV: 'production', HOST: host, PORT: String(port) },
    stdio: 'inherit',
  })
  const closed = once(server, 'close')
  let browser
  try {
    browser = await chromium.launch()
    await expect
      .poll(
        async () => {
          if (server.exitCode !== null) throw new Error(name + ' server exited early')
          return fetch(url, { method: 'HEAD' }).then(
            (response) => response.status,
            () => 0,
          )
        },
        { timeout: 30000 },
      )
      .toBe(200)
    const page = await browser.newPage()
    await checkHydration(page, url, name === 'sveltekit')
    console.log(name, 'passed initial HTML, element upgrade, hydration, edits and reset')
  } finally {
    server.kill()
    await browser?.close()
    await closed
  }
}

const dir = mkdtempSync(join(tmpdir(), 'kencana-ssr-'))
try {
  const { archive } = consumerArchive(dir)
  for (const [name, args] of Object.entries(apps))
    await testApp(name, args, archive, join(dir, name))
} finally {
  rmSync(dir, { recursive: true, force: true })
}
