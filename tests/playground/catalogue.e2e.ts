import { test, expect } from './site'
import inventory from '../../design-system-coverage.json' with { type: 'json' }
const tagNames = Object.keys(inventory).map((name) =>
  name.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase()).slice(1),
)

test('find, adjust and share a component guide, then restore the result list', async ({
  page,
}) => {
  await page.goto('./?theme=nila&mode=purnama#components')
  const search = page.getByRole('searchbox', { name: 'Find a component' })
  const cards = page.locator('.samples [data-tag]')
  await expect(cards).toHaveCount(tagNames.length)
  expect(
    (
      await cards.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-tag')))
    ).sort(),
  ).toEqual([...tagNames].sort())
  await page.addStyleTag({ content: 'html{font-size:150%}' })
  await page.evaluate(() => document.fonts.ready)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await page.getByRole('button', { name: 'Forms', exact: true }).click()
  await search.fill('kc-slider')
  await expect(cards).toHaveCount(1)
  const opener = page.getByRole('button', { name: 'Open Slider guide' })
  await opener.press('Enter')
  await expect(page).toHaveURL(/#components\/kc-slider$/)
  await expect(page.getByRole('heading', { name: 'Slider', exact: true })).toBeFocused()
  const slider = page.getByRole('slider', { name: 'Weave density' })
  await slider.press('ArrowRight')
  await expect(slider).toHaveValue('70')
  await page.getByRole('button', { name: 'Reset example' }).press('Enter')
  await expect(slider).toHaveValue('65')
  await page.getByRole('button', { name: 'Fine steps' }).click()
  await expect(page.getByRole('slider', { name: 'Nib width' })).toHaveValue('1.5')
  await expect(page.locator('pre')).toContainText('step="0.5"')
  await expect(page.locator('dd')).toContainText(['defineSlider()', 'unit'])
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  await page.goBack()
  await expect(search).toHaveValue('kc-slider')
  await expect(opener).toBeFocused()
  await search.fill('not-a-component')
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(search).toBeFocused()
  await expect(cards).toHaveCount(tagNames.length)
})

test('an individual guide link preserves the palette and works on reload', async ({ page }) => {
  await page.goto('./?theme=nila&mode=purnama#components/kc-tree-view')
  await expect(page.getByRole('treeitem', { name: 'Batik' })).toBeVisible()
  await page.getByRole('button', { name: 'Collapsed', exact: true }).click()
  await expect(page.getByRole('treeitem', { name: 'Batik' })).toBeHidden()
  await page.getByRole('button', { name: 'Bar chart', exact: true }).click()
  await expect(page).toHaveURL(/theme=nila&mode=purnama#components\/kc-bar-chart$/)
  await page.reload()
  await expect(page.locator('.showcase')).toHaveAttribute('data-kc-mode', 'purnama')
  await expect(page.getByText('Seats booked', { exact: true })).toBeVisible()
  await expect(page.locator('pre')).toContainText('control.items')
  await page.getByRole('button', { name: 'Change', exact: true }).click()
  await expect(page.locator('kc-bar-chart')).toContainText('-2')
})
