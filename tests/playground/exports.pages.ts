import { expect, test } from './site'

test('the Icons docs example fits at 320px', async ({ page }) => {
  await page.goto('./storybook/iframe.html?viewMode=docs&id=design-system-icons--docs')
  const docs = page.locator('#storybook-docs')
  await docs.getByText('Show code', { exact: true }).first().click()
  await expect(docs.locator('pre').filter({ hasText: '<kc-icon' }).first()).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})

test('the exported dashboard filters workshops by studio', async ({ page }) => {
  await page.goto('./templates/')
  await expect(page.locator('#count')).toHaveText('6')
  await page.getByRole('combobox', { name: 'Studio' }).selectOption('Kuching')
  await expect(page.locator('#summary')).toHaveText('2 classes · 77% booked')
  await expect(page.getByRole('cell', { name: 'Kuching' })).toHaveCount(2)
})
