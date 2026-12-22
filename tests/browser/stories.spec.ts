import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFileSync } from 'node:fs'

const entries: Record<string, { id: string; type: string }> = JSON.parse(
  readFileSync('storybook-static/index.json', 'utf8'),
).entries
async function visit(page: Page, id: string, theme = 'siang') {
  await page.goto('/iframe.html?id=' + id + '&viewMode=story&globals=theme:' + theme)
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

for (const theme of ['siang', 'malam']) {
  test('overview, gallery and controls · ' + theme, async ({ page }) => {
    await visit(page, 'overview-welcome--explore', theme)
    const app = page.locator('.showcase')
    await expect(app).toHaveAttribute('data-kc-theme', theme)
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
    await expect(app).toHaveAttribute('data-kc-theme', theme === 'siang' ? 'malam' : 'siang')
  })
}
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
test('branded manager opens a live overview', async ({ page }) => {
  await page.goto('/?path=/story/overview-welcome--explore')
  await expect(page.locator('img[src*="wordmark.svg"]').first()).toBeVisible()
  const preview = page.frameLocator('#storybook-preview-iframe')
  await expect(preview.getByRole('heading', { name: 'Kencana' })).toBeVisible()
})
