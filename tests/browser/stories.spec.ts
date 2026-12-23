import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readFileSync } from 'node:fs'
import { collections, themeNames } from '../../composables/generated/tokens'
import manifest from '../../package.json' with { type: 'json' }

const entries: Record<string, { id: string; type: string; importPath: string }> = JSON.parse(
  readFileSync('storybook-static/index.json', 'utf8'),
).entries
async function checkPageWidth(page: Page) {
  await page.evaluate(() => document.fonts.ready)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    page.viewportSize()!.width,
  )
}

async function visit(page: Page, id: string, mode = 'suria') {
  await page.goto('/iframe.html?id=' + id + '&viewMode=story&globals=mode:' + mode)
  await expect(page.locator('#storybook-root .kc-story').first()).toBeVisible()
  await expect(page.locator('.sb-errordisplay')).not.toBeVisible()
}
for (const entry of Object.values(entries).filter((e) => e.type === 'story')) {
  test('renders at mobile width · ' + entry.id, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.setViewportSize({ width: 390, height: 844 })
    await visit(page, entry.id)
    await checkPageWidth(page)
    expect(errors).toEqual([])
  })
}

const inventory: Record<string, { story: string }> = JSON.parse(
  readFileSync('design-system-coverage.json', 'utf8'),
)
for (const entry of Object.values(entries).filter((e) => e.type === 'docs')) {
  test('copyable custom element · ' + entry.id, async ({ page }) => {
    const name = Object.keys(inventory).find(
      (key) => './' + inventory[key].story === entry.importPath,
    )
    if (!name) throw new Error('Missing inventory entry for ' + entry.importPath)
    const tag = name.replace(/[A-Z]/g, (letter) => '-' + letter.toLowerCase()).slice(1)
    await page.setViewportSize({ width: 320, height: 844 })
    await page.goto('/iframe.html?viewMode=docs&id=' + entry.id)
    const docs = page.locator('#storybook-docs')
    const show = docs.getByText('Show code', { exact: true }).first()
    await expect(show).toBeVisible()
    await checkPageWidth(page)
    await show.click()
    const example = docs
      .locator('pre')
      .filter({ hasText: '<' + tag })
      .first()
    await expect(example).toBeVisible()
    await expect(example).not.toContainText(/<Kc[A-Z]|v-model|v-bind/)
    await checkPageWidth(page)
  })
}

for (const mode of ['suria', 'purnama']) {
  test('overview, gallery and controls · ' + mode, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await visit(page, 'overview-welcome--explore', mode)
    const app = page.locator('.showcase')
    await expect(app).toHaveAttribute('data-kc-theme', 'zamrud')
    await expect(app).toHaveAttribute('data-kc-mode', mode)
    await expect(app.getByRole('heading', { name: 'Kencana', exact: true })).toHaveCSS(
      'font-family',
      /Cormorant Upright/,
    )
    const jawi = app.locator('h1 bdi[lang="ms-Arab"]')
    await expect(jawi).toHaveText('کنچان')
    await expect(jawi).toHaveCSS('font-family', /Noto Naskh Arabic/)
    await expect(jawi).toHaveCSS('letter-spacing', 'normal')
    await page.evaluate(() => document.fonts.ready)
    const aligned = await app.locator('h1').evaluate((title) => {
      const [rumi, jawi] = Array.from(title.children, (el) => el.getBoundingClientRect())
      return rumi.right <= jawi.left && rumi.bottom > jawi.top && jawi.bottom > rumi.top
    })
    expect(aligned).toBe(true)
    const logo = app.getByRole('button', { name: 'Kencana', exact: true }).locator('img')
    const readLogo = () =>
      logo.evaluate(async (img: HTMLImageElement) => {
        await img.decode()
        return img.currentSrc
      })
    const initialLogo = await readLogo()
    const footerLogo = app.locator('footer img')
    await expect(footerLogo).toHaveJSProperty('src', initialLogo)
    const wau = app.getByRole('img', { name: /wau bulan/ })
    await expect(wau).toBeVisible()
    await wau.locator('image').evaluate(async (kite: SVGImageElement) => {
      const image = new Image()
      image.src = kite.href.baseVal
      await image.decode()
    })
    expect(
      (await new AxeBuilder({ page }).include('.showcase').analyze()).violations.map((v) => v.id),
    ).toEqual([])
    await page.getByRole('button', { name: 'Rename', exact: true }).click()
    await page.getByRole('textbox', { name: 'Location', exact: true }).fill('Meranti')
    await page.getByRole('button', { name: 'Save name' }).click()
    await expect(page.getByText('Meranti', { exact: true })).toBeVisible()
    await page.getByRole('switch', { name: 'Wind alerts' }).uncheck()
    await page.getByRole('button', { name: 'Icon library' }).click()
    await page.getByLabel('Find an icon').fill('wau')
    await expect(page.getByRole('button', { name: /Copy .* icon markup/ })).toHaveCount(1)
    await page.getByRole('button', { name: /Switch to/ }).click()
    await expect(app).toHaveAttribute('data-kc-mode', mode === 'suria' ? 'purnama' : 'suria')
    const switchedLogo = await readLogo()
    expect(switchedLogo).not.toBe(initialLogo)
    await expect(footerLogo).toHaveJSProperty('src', switchedLogo)
  })
  test('illustrated theme gallery · ' + mode, async ({ page }) => {
    await visit(page, 'design-system-foundations--theme', mode)
    const gallery = page.getByRole('radiogroup', { name: 'Choose a theme' })
    await expect(gallery.getByRole('radio')).toHaveCount(themeNames.length)
    await expect(gallery.getByRole('radio', { name: 'Nila' })).toHaveAccessibleDescription(
      /batik/,
    )
    await expect(gallery.locator('[data-kc-mode="' + mode + '"] .art svg > g')).toHaveCount(
      themeNames.length,
    )
    expect(
      (await new AxeBuilder({ page }).include('.theme-gallery').analyze()).violations.map(
        (v) => v.id,
      ),
    ).toEqual([])
  })
}
test('calendar navigation, clearing and dismissal work at 320px with enlarged text', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 600 })
  await visit(page, 'components-forms-datepicker--kc-date-picker')
  await page.addStyleTag({ content: 'html { font-size: 150% }' })
  const input = page.locator('kc-date-picker input')
  const trigger = page.getByRole('button', { name: 'Choose date for Workshop date' })
  await input.fill('2027-01-31')
  await trigger.click()
  const calendar = page.getByRole('dialog')
  await expect(calendar).toBeInViewport({ ratio: 1 })
  expect(await calendar.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true)
  await expect(calendar.getByRole('button', { name: 'Previous month' })).toBeDisabled()
  await calendar.getByRole('button', { name: /Choose year/ }).click()
  await expect(calendar.getByRole('button', { name: '2037', exact: true })).toBeEnabled()
  expect(await calendar.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true)
  await calendar.getByRole('button', { name: '2027', exact: true }).click()
  await calendar.getByRole('button', { name: 'Next month' }).click()
  await calendar.locator('td [tabindex="0"]').click()
  await expect(input).toHaveValue('2027-02-28')
  await expect(trigger).toBeFocused()
  await trigger.press('Enter')
  await page.mouse.click(2, 2)
  await expect(calendar).toBeHidden()
  await expect(input).toHaveValue('2027-02-28')
  await trigger.click()
  await calendar.getByRole('button', { name: 'Clear' }).click()
  await expect(input).toHaveValue('')
})

test('a time selection fits at 320px and only applies on confirmation', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 600 })
  await visit(page, 'components-forms-timepicker--kc-time-picker')
  await page.addStyleTag({ content: 'html { font-size: 150% }' })
  const input = page.locator('kc-time-picker input')
  const trigger = page.getByRole('button', { name: 'Choose time for Arrival time' })
  await trigger.click()
  const panel = page.getByRole('dialog')
  expect(await panel.evaluate((node) => node.scrollWidth <= node.clientWidth)).toBe(true)
  await panel.getByRole('combobox', { name: 'Hour' }).selectOption('14')
  await panel.getByRole('button', { name: 'Decrease Minute' }).click()
  await expect(input).toHaveValue('10:30')
  await panel.getByRole('button', { name: 'Set time' }).click()
  await expect(input).toHaveValue('14:15')
  await expect(trigger).toBeFocused()
})

test('a skeleton keeps the weave still in forced colors', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'no-preference' })
  await visit(page, 'components-feedback-skeleton--kc-skeleton')
  const line = page.locator('kc-skeleton span').first()
  await expect(line).toHaveCSS('outline-style', 'solid')
  expect(await line.evaluate((el) => getComputedStyle(el, '::after').animationName)).toBe('none')
})

test('a workshop plan submits multiple IDs and resets all four fields', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 })
  await visit(page, 'components-guides-workshop--plan-a-visit', 'purnama')
  const workshops = page.getByRole('combobox', { name: 'Workshops' })
  const end = page.getByLabel('End date', { exact: true })
  const time = page.locator('kc-time-picker input[type=time]')
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await workshops.click()
  await page.getByRole('option', { name: 'Batik painting' }).click()
  await workshops.press('Escape')
  await end.fill('2027-06-08')
  await expect(time).toHaveValue('10:30')
  await time.fill('14:15')
  await button('Increase Guests').click()
  await button('Review plan').click()
  await expect(page.locator('output')).toHaveText(
    '2 workshops for 3 guests · 2027-06-07 at 14:15 to 2027-06-08',
  )
  await checkPageWidth(page)
  await time.fill('14:30')
  await expect(page.locator('output')).toBeHidden()
  await button('Reset').click()
  await expect(page.locator('kc-multi-select')).toHaveJSProperty('value', ['pandan'])
  await expect(end).toHaveValue('2027-06-09')
  await expect(time).toHaveValue('10:30')
  await expect(page.getByRole('spinbutton', { name: 'Guests' })).toHaveValue('2')
  await expect(page.locator('output')).toBeHidden()
  await button('Remove Pandan weaving').press('Enter')
  await button('Review plan').click()
  await expect(workshops).toBeFocused()
})

test('the weaving kit works without background patterns in forced colors', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await page.setViewportSize({ width: 320, height: 844 })
  await visit(page, 'components-guides-workshop--weaving-kit')
  const progress = page.getByRole('progressbar')
  await expect(progress).toHaveAccessibleName('1 of 3 packed')
  const divider = page.locator('kc-divider .kc-divider')
  for (const side of ['::before', '::after']) {
    expect(
      await divider.evaluate((el, pseudo) => getComputedStyle(el, pseudo).borderTopWidth, side),
    ).toBe('1px')
  }
  await page.getByRole('button', { name: 'Pack all' }).press('Enter')
  await expect(progress).toHaveAttribute('aria-valuenow', '100')
  await expect(page.getByText('Ready to weave')).toBeVisible()
  await page.getByRole('button', { name: 'Start over' }).press('Space')
  await expect(progress).toHaveAttribute('aria-valuenow', '0')
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0)
  await checkPageWidth(page)
})

test('the wau follows the motion preference and can be paused and played', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await visit(page, 'overview-welcome--explore')
  const wau = page.getByRole('img', { name: /wau bulan/ })
  const states = () =>
    wau.evaluate((scene) => [
      ...new Set(scene.getAnimations({ subtree: true }).map((animation) => animation.playState)),
    ])
  await expect.poll(states).toEqual(['paused'])
  await page.getByRole('button', { name: 'Play wau animation' }).click()
  await expect.poll(states).toEqual(['running'])
  await page.getByRole('button', { name: 'Pause wau animation' }).click()
  await expect.poll(states).toEqual(['paused'])
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect.poll(states).toEqual(['running'])
})

test('enlarged text keeps navigation and spacing samples within the page', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 })
  await visit(page, 'overview-welcome--explore', 'purnama')
  await page.addStyleTag({ content: 'html { font-size: 150% }' })
  const menu = page.getByRole('button', { name: 'Navigation menu' })
  await checkPageWidth(page)
  await expect(menu).toBeInViewport({ ratio: 1 })
  await menu.press('Enter')
  await checkPageWidth(page)
  await page.getByRole('navigation').getByRole('button', { name: 'Foundations' }).press('Enter')
  const sample = page.locator('.spacing > div').filter({ hasText: 'space-16' })
  await expect(sample.locator('code').last()).toHaveText('4rem')
  await expect(sample.locator('span')).toHaveCSS('width', '96px')
  await checkPageWidth(page)
  await page.addStyleTag({ content: 'html { font-size: 200% }' })
  const brand = page.getByRole('textbox', { name: 'Brand', exact: true })
  await expect(brand).toHaveValue(/^#[0-9a-f]{6}$/i)
  expect(await brand.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true)
  await checkPageWidth(page)
  await page.setViewportSize({ width: 1280, height: 900 })
  await checkPageWidth(page)
})

for (const [link, heading, next] of [
  ['Typography', 'Typography', 'Reset samples'],
  ['Color palette', 'Color · Zamrud · Suria', 'Copy --kc-canvas'],
]) {
  test('keyboard shortcut to ' + link + ' continues inside the section', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await visit(page, 'overview-welcome--explore')
    await page.getByRole('button', { name: link, exact: true }).press('Enter')
    const target = page.getByRole('heading', { name: heading, exact: true })
    await expect(target).toBeFocused()
    await expect(target).toBeInViewport({ ratio: 1 })
    await page.keyboard.press('Tab')
    await expect(page.getByRole('button', { name: next, exact: true })).toBeFocused()
  })
}

test('mobile navigation keeps the theme and opens a family of examples', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await visit(page, 'overview-welcome--explore')
  const menu = page.getByRole('button', { name: 'Navigation menu' })
  await page.getByRole('combobox', { name: 'Theme' }).selectOption('tekat')
  await expect(page.getByRole('img', { name: /wau bulan/ })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Next scene' })).toHaveCount(0)
  await menu.click()
  const collection = page.getByRole('combobox', { name: 'Collection' })
  await expect(collection).toBeVisible()
  await collection.press('Escape')
  await expect(menu).toBeFocused()
  await menu.click()
  await page.getByRole('navigation').getByRole('button', { name: 'Components' }).click()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('.showcase')).toHaveAttribute('data-kc-theme', 'tekat')
  const all = page.getByRole('button', { name: 'All', exact: true })
  expect(await all.evaluate((el) => el.clientWidth)).toBeGreaterThanOrEqual(44)
  await page.getByRole('button', { name: 'Forms', exact: true }).click()
  await page.getByRole('button', { name: 'Show Switch code' }).click()
  await expect(page.locator('.showcase pre')).toContainText('<kc-switch')
  await expect(page.locator('.showcase pre')).toContainText("addEventListener('kc-change'")
})

test('setup, themes, icons and components provide Web Component examples', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await visit(page, 'overview-welcome--explore', 'purnama')
  const app = page.locator('.showcase')
  const go = (name: string) =>
    app.getByRole('navigation', { name: 'Design system' }).getByRole('button', { name }).click()
  // Limit these assertions to guide snippets. The code-block demo also contains a pre.
  const code = app.locator('.code > pre')
  await go('Get started')
  await expect(code).toHaveCount(5)
  await expect(code.first()).toHaveText(`npm install ${manifest.name}`)
  await expect(code.nth(1)).toContainText(`import '${manifest.name}/css'`)
  await expect(code.nth(1)).toContainText(`import { defineKencana } from '${manifest.name}'`)
  await expect(code.nth(1)).toContainText('defineKencana()')
  await expect(code.nth(2)).toContainText('<kc-button icon="wau">Launch</kc-button>')
  await expect(code.nth(3)).toHaveText('npx skills add wafiuddin/kencana --skill use-kencana')
  await app.getByRole('combobox', { name: 'Theme' }).selectOption('tekat')
  await expect(code.nth(2)).toContainText('<kc-theme theme="tekat" mode="purnama">')
  await expect(code.last()).toContainText('in tekat with purnama mode')
  await go('Themes')
  await expect(code).toContainText('<kc-theme theme="tekat" mode="purnama">')
  await expect(code).toContainText('<kc-button>Save</kc-button>')
  await go('Icons')
  await app.getByRole('button', { name: 'Copy songket icon markup' }).click()
  await expect(app.locator('input[readonly]')).toHaveValue('<kc-icon name="songket"></kc-icon>')
  await app.getByRole('checkbox', { name: 'Malaysian motifs only' }).check()
  await expect(app.getByRole('button', { name: /Copy .* icon markup/ })).toHaveCount(19)
  await app.getByRole('button', { name: 'Copy bunga-raya icon markup' }).click()
  await expect(app.getByText(/import .*defineExtraIcons/)).toBeVisible()
  await go('Components')
  await app.getByRole('button', { name: 'Show Select code' }).click()
  await expect(code).toContainText('<kc-radio-group')
  await expect(code).toContainText('.options = [')
  await app.getByRole('button', { name: 'Content', exact: true }).click()
  await app.getByRole('button', { name: 'Show Divider code' }).click()
  await expect(code).toContainText('<kc-divider motif="ketupat"></kc-divider>')
  await expect(app.getByRole('separator').locator('svg')).toHaveAttribute('aria-hidden', 'true')
})

test('Rumi and Jawi type samples can be tried and reset independently of the active palette', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await visit(page, 'design-system-foundations--tokens', 'purnama')
  const signature = page.getByRole('textbox', { name: /Signature/ })
  await expect(signature).toHaveCSS('font-family', /Dancing Script/)
  await signature.fill('Salam')
  const rumi = page.getByRole('textbox', { name: /Rumi/ })
  const jawi = page.getByRole('textbox', { name: /Jawi/ })
  await expect(rumi).toHaveCSS('font-family', /Cormorant Upright/)
  await expect(jawi).toHaveCSS('font-family', /Noto Naskh Arabic/)
  await expect(jawi).toHaveCSS('direction', 'rtl')
  await rumi.fill('Bunga Kenanga')
  await expect(jawi).toHaveValue('کنچان')
  await jawi.fill('چ ڠ ڤ ڽ ݢ ۏ')
  await expect(rumi).toHaveValue('Bunga Kenanga')
  await page.getByRole('button', { name: 'Reset samples' }).click()
  await expect(signature).toHaveValue('Terima kasih')
  await expect(rumi).toHaveValue('Kencana')
  await expect(jawi).toHaveValue('کنچان')
  await expect(page.locator('.kc-story').first()).toHaveAttribute('data-kc-mode', 'purnama')
  expect(
    (await new AxeBuilder({ page }).include('.specimen').analyze()).violations.map((v) => v.id),
  ).toEqual([])
})
test('shared links set the collection, theme and mode in the manager and preview', async ({
  page,
}) => {
  await page.goto(
    '/?path=/story/overview-welcome--explore&globals=collection:nusantara;theme:cengkih;mode:purnama',
  )
  const preview = page.frameLocator('#storybook-preview-iframe')
  await expect(preview.getByRole('combobox', { name: 'Collection' })).toHaveValue('nusantara')
  await expect(preview.locator('.showcase')).toHaveAttribute('data-kc-theme', 'cengkih')
  await expect(preview.locator('.showcase')).toHaveAttribute('data-kc-mode', 'purnama')
  await expect(preview.getByRole('button', { name: 'Switch to Suria (light)' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Collection Nusantara' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Theme Cengkih' })).toBeVisible()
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
  const wordmark = page.locator('img[src*="wordmark.svg"]').first()
  await expect(wordmark).toBeVisible()
  await wordmark.evaluate((img: HTMLImageElement) => img.decode())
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

test('collection choices, mode and HTML example stay in sync across the toolbar and gallery', async ({
  page,
}) => {
  await page.goto('/?path=/story/overview-welcome--explore&globals=mode:purnama')
  const preview = page.frameLocator('#storybook-preview-iframe')
  const collection = preview.getByRole('combobox', { name: 'Collection' })
  const theme = preview.getByRole('combobox', { name: 'Theme', exact: true })
  await preview.getByRole('button', { name: 'Themes', exact: true }).click()
  await collection.selectOption('warisan')
  await expect(theme.locator('option')).toHaveText([
    'Zamrud',
    'Tekat',
    'Pua',
    'Nila',
    'Sutera',
    'Kelarai',
    'Kebaya',
    'Tanjak',
  ])
  await expect(page.getByRole('button', { name: 'Theme Zamrud' })).toBeVisible()
  await expect(preview.getByRole('tab', { name: 'Warisan' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await preview.getByRole('radio', { name: 'Pua' }).check()
  await expect(preview.locator('.theme-gallery pre')).toContainText('theme="pua" mode="purnama"')
  await preview.getByRole('tab', { name: 'All', exact: true }).click()
  await expect(theme).toHaveValue('pua')
  await expect(theme.locator('option')).toHaveCount(themeNames.length)
  const all = preview.getByRole('tab', { name: 'All', exact: true })
  await expect(all).toHaveAttribute('aria-selected', 'true')
  await all.press('End')
  await expect(collection).toHaveValue('pusaka')
  await expect(theme).toHaveValue('serambi')
  await expect(preview.getByRole('radio')).toHaveCount(collections.pusaka.length)
  await theme.selectOption('mutiara')
  await expect(preview.getByRole('radio', { name: 'Mutiara' })).toBeChecked()
  await expect(preview.locator('.theme-gallery pre')).toContainText(
    'theme="mutiara" mode="purnama"',
  )
  await page.getByRole('button', { name: 'Collection Pusaka' }).click()
  await page.getByText('Pesisir', { exact: true }).click()
  await expect(theme).toHaveValue('samudera')
  await page.getByRole('button', { name: 'Theme Samudera' }).click()
  await page.getByText('Orkid', { exact: true }).click()
  await expect(collection).toHaveValue('alam')
  await expect(preview.getByRole('radio', { name: 'Orkid' })).toBeChecked()
  await expect(preview.locator('.theme-gallery pre')).toContainText(
    'theme="orkid" mode="purnama"',
  )
})

test('search narrows collections without replacing the active theme', async ({ page }) => {
  await visit(page, 'design-system-foundations--theme')
  const search = page.getByRole('searchbox', { name: 'Find a theme' })
  await search.fill('   RiMbA  ')
  await expect(page.getByRole('radio')).toHaveCount(collections.rimba.length)
  await expect(page.getByRole('radio', { name: 'Bakau' })).toBeVisible()
  await expect(page.getByRole('radio', { name: 'Gunung' })).toBeVisible()
  await search.fill('coconut leaf')
  await expect(page.getByRole('radio', { name: 'Ketupat' })).toHaveAccessibleDescription(/rice/)
  await search.fill('straw gold')
  await expect(page.getByRole('radio', { name: 'Bendang' })).toBeVisible()
  await search.fill('velvet')
  await expect(page.getByRole('radio')).toHaveCount(1)
  await expect(page.getByRole('radio', { name: 'Tekat' })).toBeVisible()
  await search.fill('#075449')
  await expect(page.getByRole('radio', { name: 'Zamrud' })).toBeChecked()
  await search.fill('nowhere')
  await expect(page.getByText(/No themes match/)).toBeVisible()
  await page.getByRole('button', { name: 'Clear search' }).click()
  await expect(search).toBeFocused()
  await expect(page.getByRole('radio')).toHaveCount(themeNames.length)
  await expect(page.getByRole('radio', { name: 'Zamrud' })).toBeChecked()
})

test('the playground uses the public overlay events and can reopen a dismissed panel', async ({
  page,
}) => {
  await visit(page, 'overview-welcome--explore')
  await page
    .getByRole('navigation', { name: 'Design system' })
    .getByRole('button', { name: 'Components' })
    .click()
  await page.getByRole('button', { name: 'Export', exact: true }).click()
  await page.getByRole('menuitem', { name: 'Save PDF' }).click()
  await expect(page.getByText('Selected pdf')).toBeVisible()
  for (let i = 0; i < 2; i++) {
    await page.getByRole('button', { name: 'Review kit' }).click()
    await expect(page.getByRole('dialog', { name: 'Workshop kit' })).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.getByRole('dialog')).toHaveCount(0)
  }
})

test('selecting visible records keeps earlier selections when filtering', async ({ page }) => {
  await visit(page, 'widgets-data-table--selection')
  await page.getByRole('checkbox', { name: 'Select row wau' }).check()
  const filter = page.getByRole('textbox', { name: 'Filter workshops' })
  await filter.fill('Batik')
  await expect(page.getByRole('row')).toHaveCount(2)
  await page.getByRole('checkbox', { name: 'Select all visible rows' }).check()
  await expect(page.getByText('2 selected')).toBeVisible()
  await filter.clear()
  await expect(page.getByRole('checkbox', { name: 'Select row wau' })).toBeChecked()
  await expect(page.getByRole('checkbox', { name: 'Select row batik' })).toBeChecked()
})

for (const mode of ['suria', 'purnama']) {
  test('theme builder previews and exports scoped colors in ' + mode, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 })
    await visit(page, 'design-system-foundations--builder', mode)
    const builder = page.getByRole('region', { name: 'Theme builder' })
    await expect(builder.getByText('All 37 contrast pairs pass the color checks.')).toBeVisible()
    const input = builder.getByRole('textbox', { name: 'Brand', exact: true })
    await input.fill('#12')
    await expect(builder.getByRole('link', { name: 'Download CSS' })).toHaveCount(0)
    await input.fill('#123456')
    await expect(builder.getByRole('button', { name: 'Save workshop' })).toHaveCSS(
      'background-color',
      'rgb(18, 52, 86)',
    )
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      builder.getByRole('link', { name: 'Download CSS' }).click(),
    ])
    const css = readFileSync(await download.path(), 'utf8')
    expect(css).toContain('[data-kc-mode="' + mode + '"]')
    expect(css).toContain('--kc-brand: #123456;')
    await builder.getByRole('button', { name: 'Reset colors' }).click()
    await expect(builder.locator('pre')).not.toContainText('--kc-brand: #123456;')
    expect((await new AxeBuilder({ page }).include('.builder').analyze()).violations).toEqual([])
  })
}
