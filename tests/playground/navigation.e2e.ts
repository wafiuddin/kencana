import { expect, test } from '@playwright/test'
import { collections } from '../../composables/generated/tokens'

test('standalone links restore the section, theme and mode across history', async ({
  page,
  browserName,
}) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  const app = page.locator('.showcase')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  const typography = page.getByRole('heading', { name: 'Typography', exact: true })
  const [first, next] = collections.pusaka
  await page.goto(`./?collection=pusaka&theme=${first}&mode=purnama#typography`)
  await expect(typography).toBeFocused()
  await expect(typography).toBeInViewport({ ratio: 1 })
  await page.keyboard.press(
    browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab',
  )
  await expect(button('Reset samples')).toBeFocused()

  await page.addStyleTag({ content: 'html { font-size: 150% }' })
  await button('Kencana').press('Enter')
  await expect(page).toHaveURL(/#overview$/)
  await expect(button('Navigation menu')).toBeInViewport({ ratio: 1 })
  await button('Next scene').press('Enter')
  await expect(app).toHaveAttribute('data-kc-theme', next)
  await expect(app).toHaveAttribute('data-kc-mode', 'purnama')
  await page.evaluate(() => document.fonts.ready)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  const scene = new URL(page.url())
  expect(scene.searchParams.get('theme')).toBe(next)
  expect(scene.searchParams.get('collection')).toBe('pusaka')
  expect(scene.searchParams.get('mode')).toBe('purnama')

  await page.goBack()
  await expect(typography).toBeFocused()
  await expect(app).toHaveAttribute('data-kc-theme', first)
  await page.goForward()
  await expect(page).toHaveURL(scene.href)
  await expect(app).toHaveAttribute('data-kc-theme', next)
  await expect(button('Next scene')).toBeVisible()
  expect(errors).toEqual([])
})
