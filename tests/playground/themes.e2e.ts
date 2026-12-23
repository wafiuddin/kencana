import { expect, test } from './site'
import { palettes, themeNames } from '../../composables/generated/tokens'

test('find an illustrated theme and keep the scene still when switching palettes', async ({
  page,
}) => {
  await page.goto('./?mode=suria#themes')
  await page.getByRole('searchbox', { name: 'Find a theme' }).fill('butterfly pea')
  await page.getByRole('radio', { name: 'Telang' }).check()
  await page.getByRole('button', { name: 'View Telang scene' }).click()
  const picker = page.getByRole('combobox', { name: 'Theme', exact: true })
  await expect(picker).toHaveValue('telang')
  await page.getByRole('button', { name: 'Switch to Purnama (dark)' }).click()

  for (const name of themeNames) {
    if (name === 'zamrud') continue // The original wau uses the shared Storybook player.
    await picker.selectOption(name)
    const scene = page.locator(`[data-scene="${name}"]`)
    await expect(scene).toBeVisible()
    await expect(page.locator('.showcase')).toHaveCSS('--kc-brand', palettes[name].purnama.brand)
    await expect(page.getByRole('button', { name: /Play .* animation/ })).toBeVisible()
    // Check the loaded scene, not the static gallery drawing shown while it downloads.
    await expect
      .poll(() =>
        scene.evaluate((svg) => {
          const animations = svg.getAnimations({ subtree: true })
          return animations.length > 0 && animations.every((a) => a.playState === 'paused')
        }),
      )
      .toBe(true)
    const link = new URL(page.url())
    expect(link.searchParams.get('theme')).toBe(name)
    expect(link.searchParams.get('mode')).toBe('purnama')
    expect(link.hash).toBe('#overview')
  }
})
