import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFileSync } from 'node:fs'

const entries: Record<string, { id: string; type: string }> = JSON.parse(
  readFileSync('storybook-static/index.json', 'utf8'),
).entries
async function visit(page: Page, id: string, mode = 'suria') {
  await page.goto('/iframe.html?id=' + id + '&viewMode=story&globals=theme:' + mode)
  await expect(page.locator('#storybook-root .kc-story').first()).toBeVisible()
  await expect(page.locator('.sb-errordisplay')).not.toBeVisible()
}
for (const entry of Object.values(entries).filter((e) => e.type === 'story')) {
  test('renders at mobile width · ' + entry.id, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.setViewportSize({ width: 390, height: 844 })
    await visit(page, entry.id)
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      390,
    )
    expect(errors).toEqual([])
  })
}

for (const mode of ['suria', 'purnama']) {
  test('overview, gallery and controls · ' + mode, async ({ page }) => {
    await visit(page, 'overview-welcome--explore', mode)
    const app = page.locator('.showcase')
    await expect(app).toHaveAttribute('data-kc-theme', 'zamrud')
    await expect(app).toHaveAttribute('data-kc-mode', mode)
    await expect(app.getByRole('heading', { name: 'Kencana', exact: true })).toHaveCSS(
      'font-family',
      /Marhey/,
    )
    await expect(app.locator('h1 bdi[lang="ms-Arab"]')).toHaveText('کنچان')
    await expect(page.locator('.wau')).toHaveJSProperty('complete', true)
    expect(
      (await new AxeBuilder({ page }).include('.showcase').analyze()).violations.map((v) => v.id),
    ).toEqual([])
    await page.getByRole('button', { name: 'Rename', exact: true }).click()
    await page.getByRole('textbox', { name: 'Location', exact: true }).fill('Melaka')
    await page.getByRole('button', { name: 'Save name' }).click()
    await expect(page.getByText('Melaka', { exact: true })).toBeVisible()
    await page.getByRole('switch', { name: 'Wind alerts' }).uncheck()
    await page.getByRole('button', { name: 'Icon library' }).click()
    await page.getByLabel('Find an icon').fill('wau')
    await expect(page.getByRole('button', { name: /Copy .* icon markup/ })).toHaveCount(1)
    await page.getByRole('button', { name: /Switch to/ }).click()
    await expect(app).toHaveAttribute('data-kc-mode', mode === 'suria' ? 'purnama' : 'suria')
  })
  test('illustrated theme gallery · ' + mode, async ({ page }) => {
    await visit(page, 'design-system-foundations--theme', mode)
    const gallery = page.getByRole('radiogroup', { name: 'Choose a theme' })
    await expect(gallery.getByRole('radio')).toHaveCount(16)
    await expect(gallery.getByRole('radio', { name: 'Nila' })).toHaveAccessibleDescription(
      /batik/,
    )
    await expect(gallery.locator('[data-kc-mode="' + mode + '"] .art svg')).toHaveCount(16)
    expect(
      (await new AxeBuilder({ page }).include('.theme-gallery').analyze()).violations.map(
        (v) => v.id,
      ),
    ).toEqual([])
  })
}
test('existing Malam links open in Purnama', async ({ page }) => {
  await page.goto('/?path=/story/overview-welcome--explore&globals=theme:malam')
  const preview = page.frameLocator('#storybook-preview-iframe')
  await expect(preview.locator('.showcase')).toHaveAttribute('data-kc-mode', 'purnama')
  await expect(preview.getByRole('button', { name: 'Switch to Suria (light)' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Mode Purnama' })).toBeVisible()
})

test('keyboard navigation and native dialog', async ({ page }) => {
  await visit(page, 'components-navigation-tabs--playground')
  await page.getByRole('tab', { name: 'Route' }).press('ArrowRight')
  await expect(page.getByRole('tab', { name: 'Weather' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await visit(page, 'components-feedback-dialog--playground')
  const launch = page.getByRole('button', { name: 'View meeting point' })
  await launch.click()
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toBeHidden()
  await expect(launch).toBeFocused()
})
test('table sorts numeric values and labels the order', async ({ page }) => {
  await visit(page, 'widgets-data-table--playground')
  await page.getByRole('button', { name: /Wind/ }).click()
  await expect(page.locator('th[aria-sort=ascending]')).toContainText('Wind')
  await expect(
    page.getByRole('table', { name: 'Launch sites' }).locator('tbody tr').first(),
  ).toContainText('North Pier')
})
test('manager and playground share independent theme and mode controls', async ({ page }) => {
  await page.goto('/?path=/story/overview-welcome--explore')
  await expect(page.locator('img[src*="wordmark.svg"]').first()).toBeVisible()
  const preview = page.frameLocator('#storybook-preview-iframe')
  await expect(preview.getByRole('heading', { name: 'Kencana' })).toBeVisible()
  await page.getByRole('button', { name: 'Theme Zamrud' }).click()
  await page.getByText('Nila', { exact: true }).click()
  await page.getByRole('button', { name: 'Mode Suria' }).click()
  await page.getByText('Purnama', { exact: true }).click()
  const picker = preview.getByRole('combobox', { name: 'Theme' })
  await expect(picker).toHaveValue('nila')
  await expect(preview.locator('.showcase')).toHaveAttribute('data-kc-mode', 'purnama')
  await picker.selectOption('samudera')
  await expect(page.getByRole('button', { name: 'Theme Samudera' })).toBeVisible()
  await preview.getByRole('button', { name: 'Themes', exact: true }).click()
  await expect(preview.getByRole('radio', { name: 'Samudera' })).toBeChecked()
  await preview.getByRole('radio', { name: 'Padi' }).check()
  await expect(preview.locator('.theme-gallery pre')).toContainText('theme="padi" mode="purnama"')
  await preview.getByRole('button', { name: 'Switch to Suria' }).click()
  await expect(page.getByRole('button', { name: 'Mode Suria' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Theme Padi' })).toBeVisible()
  await expect(preview.locator('body')).toHaveAttribute('data-kc-theme', 'padi')
  await expect(preview.locator('.theme-gallery pre')).toContainText('theme="padi" mode="suria"')
})
