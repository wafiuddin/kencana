import { expect, test } from './site'
import { collections } from '../../composables/generated/tokens'

for (const moved of [false, true]) {
  test(
    'a late fragment ' + (moved ? 'respects existing focus' : 'receives focus'),
    async ({ page }) => {
      // Hold load open while Nuxt mounts the section after the browser's fragment lookup.
      await page.addInitScript(() => {
        const image = new Image()
        image.src = '/kencana/slow-image.png'
      })
      const heading = page.getByRole('heading', { name: 'Typography', exact: true })
      await page.route('**/slow-image.png', async (route) => {
        await heading.waitFor()
        if (moved) await page.getByRole('button', { name: 'Reset samples' }).focus()
        await route.fulfill({ status: 204 })
      })
      await page.goto('./?theme=ketupat', { waitUntil: 'domcontentloaded' })
      await expect(page.locator('.showcase')).toHaveAttribute('data-kc-theme', 'ketupat')
      expect(await page.evaluate(() => document.readyState)).toBe('interactive')
      await page.evaluate(() => {
        location.hash = 'typography'
      })
      await page.waitForLoadState('load')
      // Allow the load handler's scheduled frame to run before checking focus.
      await page.evaluate(
        () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve())),
      )
      if (moved) await expect(page.getByRole('button', { name: 'Reset samples' })).toBeFocused()
      else {
        await expect(heading).toBeFocused()
        await expect(heading).toBeInViewport({ ratio: 1 })
      }
    },
  )
}

test('standalone links restore the section, theme and mode across history', async ({
  page,
  browserName,
}) => {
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
})
