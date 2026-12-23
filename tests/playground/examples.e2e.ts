import { expect, test } from './site'

test('examples preserve the page palette and restore shared links at phone width', async ({
  page,
}) => {
  await page.goto('./?theme=nila&mode=purnama#examples/booking')
  const gallery = page.getByRole('navigation', { name: 'Workshop examples' })
  const select = async (name: string) =>
    gallery.getByRole('button', { name, exact: true }).press('Enter')
  const fits = async () => {
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    )
  }
  await page.getByRole('button', { name: 'Bahasa Melayu' }).click()
  await page.getByRole('button', { name: /Jawi/ }).click()
  await expect(page.getByRole('button', { name: 'Halaman seterusnya' }).locator('svg')).toHaveCSS(
    'transform',
    /matrix\(-1,/,
  )
  await fits()
  await select('Booking dashboard')
  await expect(page.getByRole('cell', { name: 'Wau making' })).toBeVisible()
  await fits()
  await select('Live comparison')
  await expect(page.getByRole('group', { name: 'Visible series' })).toBeVisible()
  await fits()
  await select('Chat delivery')
  await expect(page.getByRole('textbox', { name: 'Reply to Ayu' })).toBeVisible()
  await fits()
  await select('Kebun palettes')
  await page.getByRole('button', { name: 'Pudina', exact: true }).click()
  const preview = page.locator('.invitation')
  await expect(preview).toHaveCSS('--kc-brand', '#6be6c7')
  await page.getByRole('button', { name: 'Switch to Suria (light)' }).click()
  await expect(preview).toHaveCSS('--kc-brand', '#056664')
  await expect(page.locator('.showcase')).toHaveAttribute('data-kc-theme', 'nila')
  await page.getByText('View theme imports').click()
  await expect(page.locator('pre')).toContainText("kcTheme = 'pudina'")
  await fits()
  await page.goBack()
  await expect(page).toHaveURL(/#examples\/chat$/)
  await expect(page.getByRole('textbox', { name: 'Reply to Ayu' })).toBeVisible()
  await page.reload()
  await expect(gallery.getByRole('button', { name: 'Chat delivery' })).toHaveAttribute(
    'aria-current',
    'page',
  )
  await page.setViewportSize({ width: 1280, height: 800 })
  await page
    .getByRole('navigation', { name: 'Design system' })
    .getByRole('button', { name: 'Examples' })
    .click()
  await expect(page.getByRole('heading', { name: 'Book a craft workshop' })).toBeVisible()
  await fits()
  await page.setViewportSize({ width: 1153, height: 800 })
  expect(await page.locator('.top').evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
})
