import { test, expect, type Page } from '@playwright/test'
import { readdirSync, writeFileSync } from 'node:fs'
import AxeBuilder from '@axe-core/playwright'

const message =
  'Enter a valid email address with a domain so that we can send your workshop confirmation'

const cases: { story: string; args?: string; prepare: (page: Page) => Promise<void> }[] = [
  {
    story: 'components-forms-rating--kc-rating',
    async prepare(page) {
      const score = page.getByRole('radio', { name: '4 / 5' })
      await score.press('ArrowLeft')
      await expect(page.getByRole('radio', { name: '3 / 5' })).toBeChecked()
    },
  },
  {
    story: 'components-forms-transfer-list--kc-transfer-list',
    async prepare(page) {
      await page.getByRole('checkbox', { name: 'Brush' }).press('Space')
      await expect(page.getByRole('button', { name: 'Add (1)' })).toBeEnabled()
    },
  },
  {
    story: 'components-actions-speed-dial--kc-speed-dial',
    async prepare(page) {
      await page.getByRole('button', { name: 'Sketch actions' }).press('ArrowUp')
      await expect(page.getByRole('menuitem', { name: 'Share' })).toBeFocused()
    },
  },
  {
    story: 'widgets-bar-chart--variant',
    async prepare(page) {
      await expect(page.locator('kc-bar-chart')).toContainText('-2')
    },
  },
  {
    story: 'components-layout-image-list--kc-image-list',
    async prepare(page) {
      await expect(page.getByRole('group', { name: 'Motif studies' })).toBeVisible()
      // The SVGs are light-DOM children of the host, slotted into the shadow group.
      const gallery = page.locator('kc-image-list')
      for (const name of ['wau', 'songket', 'perahu']) {
        await expect(gallery.getByRole('img', { name })).toBeVisible()
      }
    },
  },
  {
    story: 'components-forms-date-range--kc-date-range',
    async prepare(page) {
      await page.clock.setFixedTime(new Date('2029-06-08T12:00:00Z'))
      await page.getByRole('button', { name: 'Choose date for End date' }).press('Enter')
      await page.getByRole('button', { name: /Choose year/ }).press('Enter')
      await page.keyboard.press('ArrowRight')
      const grid = page.getByRole('grid')
      await expect(grid.locator('[aria-selected="true"]')).toHaveText('2027')
      await expect(grid.locator('[tabindex="0"]')).toHaveText('2028')
      await expect(grid.locator('[tabindex="0"]')).toBeFocused()
    },
  },
  {
    story: 'components-forms-timepicker--kc-time-picker',
    async prepare(page) {
      await page.getByRole('button', { name: 'Choose time for Arrival time' }).press('Enter')
      await expect(page.getByRole('combobox', { name: 'Hour' })).toBeFocused()
      await expect(page.getByRole('combobox', { name: 'Minute' })).toHaveValue('30')
    },
  },
  {
    story: 'components-forms-datepicker--kc-date-picker',
    async prepare(page) {
      await page.clock.setFixedTime(new Date('2027-06-08T12:00:00Z'))
      await page.locator('kc-date-picker input').fill('2027-06-17')
      await page.getByRole('button', { name: 'Choose date for Workshop date' }).press('Enter')
      await page.keyboard.press('ArrowRight')
      const grid = page.getByRole('grid')
      await expect(grid.locator('[aria-selected="true"]')).toHaveText('17')
      await expect(grid.locator('[aria-current="date"]')).toHaveText('8')
      await expect(grid.locator('[tabindex="0"]')).toBeFocused()
    },
  },
  {
    story: 'components-guides-workshop--plan-a-visit',
    async prepare(page) {
      const search = page.getByRole('combobox', { name: 'Workshops' })
      await search.fill('batik')
      await search.press('ArrowDown')
      await search.press('Enter')
      await search.press('Escape')
      await expect(page.getByRole('button', { name: 'Remove Batik painting' })).toBeVisible()
      await page.getByRole('button', { name: 'Increase Guests' }).press('Space')
      await expect(page.getByRole('spinbutton', { name: 'Guests' })).toHaveValue('3')
      await expect(page.getByLabel('End date', { exact: true })).toHaveValue('2027-06-09')
      await expect(page.locator('kc-time-picker input')).toHaveValue('10:30')
    },
  },
  {
    story: 'components-guides-workshop--weaving-kit',
    async prepare(page) {
      const item = page.getByRole('checkbox', { name: 'Bamboo ruler' })
      await item.press('Space')
      await expect(item).toBeChecked()
      await expect(page.getByRole('progressbar', { name: '2 of 3 packed' })).toBeVisible()
    },
  },
  {
    story: 'components-actions-button--variant-matrix',
    async prepare(page) {
      await expect(page.getByRole('button')).toHaveCount(20)
      await expect(page.getByRole('button', { name: 'Loading' })).toHaveCount(4)
    },
  },
  {
    story: 'components-forms-text-field--invalid-email',
    args: 'error:' + message,
    async prepare(page) {
      await page.addStyleTag({ content: 'html { font-size: 150% }' })
      await expect(page.getByRole('alert')).toHaveText(message)
      await expect(page.getByRole('textbox', { name: 'Contact email' })).toHaveAttribute(
        'aria-invalid',
        'true',
      )
    },
  },
  {
    story: 'components-feedback-dialog--playground',
    async prepare(page) {
      await page.getByRole('button', { name: 'View meeting point' }).press('Enter')
      await expect(page.getByRole('dialog', { name: 'Meeting point' })).toBeVisible()
      await expect(page.getByRole('button', { name: 'Close dialog' })).toBeFocused()
    },
  },
  {
    story: 'widgets-data-table--sorted',
    async prepare(page) {
      await expect(page.locator('th[aria-sort="ascending"]')).toContainText('Wind')
      await expect(
        page.getByRole('table', { name: 'Launch sites' }).locator('tbody tr').first(),
      ).toContainText('North Pier')
      // Reveal the sorted column in the table's own scroller on narrow screens.
      const speed = page.getByRole('cell', { name: '8', exact: true })
      await speed.scrollIntoViewIfNeeded()
      await expect(speed).toBeInViewport({ ratio: 1 })
      // Return to the start so the screenshot shows the caption and the first column.
      await page
        .getByRole('region', { name: 'Launch sites' })
        .evaluate((el) => (el.scrollLeft = 0))
    },
  },
  {
    story: 'components-charts-line-chart--kc-line-chart',
    async prepare(page) {
      const chart = page.locator('kc-line-chart')
      await chart.locator('summary').press('Enter')
      await expect(chart.locator('details')).toContainText('24 visitors')
    },
  },
  {
    story: 'components-charts-graph--kc-graph',
    async prepare(page) {
      const market = page.getByRole('button', { name: 'Market' })
      await market.press('Space')
      await expect(market).toHaveAttribute('aria-pressed', 'true')
    },
  },
  {
    story: 'components-chat-chat--kc-chat',
    async prepare(page) {
      const reply = page.getByRole('textbox', { name: 'Reply to Ayu' })
      await reply.fill('I’ll bring two metres of cotton.')
      await reply.press('Enter')
      await expect(page.getByRole('log')).toContainText('two metres of cotton')
    },
  },
  {
    story: 'design-system-icons--gallery',
    async prepare(page) {
      await page.getByRole('searchbox', { name: 'Find an icon' }).fill('wau')
      await expect(page.getByRole('textbox', { name: 'HTML markup' })).toHaveValue(
        '<kc-icon name="wau"></kc-icon>',
      )
      await expect(page.getByRole('button', { name: /Copy .* icon markup/ })).toHaveCount(1)
      await expect(
        page.getByRole('button', { name: 'Copy wau icon markup' }).locator('svg'),
      ).toBeVisible()
    },
  },
  {
    story: 'components-actions-dropdown--kc-dropdown',
    async prepare(page) {
      await page.getByRole('button', { name: 'Export' }).press('ArrowUp')
      await expect(page.getByRole('menuitem', { name: 'Save PDF' })).toBeFocused()
    },
  },
]

const filenames = new Set<string>()
for (const { story, args, prepare } of cases) {
  for (const width of [390, 1280]) {
    for (const mode of ['suria', 'purnama']) {
      const name = [story, width, mode].join('-')
      filenames.add(name + '.png')
      test(name, async ({ page }, info) => {
        const errors: string[] = []
        page.on('pageerror', (error) => errors.push(error.message))
        page.on('console', (message) => {
          if (message.type() === 'error') errors.push(message.text())
        })
        await page.setViewportSize({ width, height: 600 })
        const query = new URLSearchParams({
          id: story,
          viewMode: 'story',
          globals: 'theme:zamrud;mode:' + mode,
        })
        if (args) query.set('args', args)
        await page.goto('/iframe.html?' + query)
        const preview = page.locator('#storybook-root .kc-story').first()
        await expect(preview).toHaveAttribute('data-kc-mode', mode)
        await expect(preview).toHaveAttribute('data-kc-theme', 'zamrud')
        await prepare(page)
        await page.evaluate(async () => {
          await document.fonts.ready
          await Promise.all(Array.from(document.images, (image) => image.decode()))
        })
        const { violations } = await new AxeBuilder({ page }).include('#storybook-root').analyze()
        writeFileSync(
          info.outputPath('checks.json'),
          JSON.stringify({ story, width, mode, violations, errors }, null, 2),
        )
        expect(errors).toEqual([])
        expect(violations.map((v) => v.id)).toEqual([])
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
        ).toBeLessThanOrEqual(width)
        await expect(page).toHaveScreenshot(name + '.png', { fullPage: true })
      })
    }
  }
}

for (const file of readdirSync('tests/visual/baselines')) {
  if (file.endsWith('.png') && !filenames.has(file))
    throw new Error('Review obsolete visual baseline: ' + file)
}
