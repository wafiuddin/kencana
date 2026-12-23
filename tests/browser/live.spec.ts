import { expect, test, type Page } from '@playwright/test'

async function visit(page: Page, story: 'comparison' | 'conversation') {
  await page.setViewportSize({ width: 320, height: 810 })
  const mode = story === 'comparison' ? 'suria' : 'purnama'
  await page.goto(
    '/iframe.html?id=components-guides-live--' + story + '&viewMode=story&globals=mode:' + mode,
  )
  await expect(page.locator(story === 'comparison' ? 'kc-line-chart' : 'kc-chat')).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  await page.clock.install({ time: new Date('2026-01-01T12:00:00Z') })
  await page.clock.pauseAt(new Date('2026-01-01T12:01:00Z'))
}

test('keyboard legend and open data stay in sync at narrow widths through live updates', async ({
  page,
  browserName,
}) => {
  await visit(page, 'comparison')
  await page.addStyleTag({ content: 'html { font-size: 150% }' })
  const chart = page.locator('kc-line-chart')
  const legend = chart.getByRole('group', { name: 'Visible series' })
  const batik = legend.getByRole('button', { name: 'Batik' })
  const weaving = legend.getByRole('button', { name: 'Weaving' })
  await batik.press('Space')
  await expect(batik).toBeFocused()
  await expect(batik).toHaveAttribute('aria-pressed', 'false')
  await expect(chart.locator('.kc-chart__line')).toHaveCount(1)
  await page.keyboard.press(
    browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab',
  )
  await expect(weaving).toBeFocused()
  await chart.locator('summary').press('Enter')
  const data = chart.getByRole('table', { name: 'Daily change in bookings' })
  await expect(data.getByRole('row', { name: /Tuesday/ })).toContainText('-3 seats')
  await expect(data.getByRole('row', { name: /Wednesday/ })).toContainText('No sample')
  await page.getByRole('button', { name: 'Add Wednesday count' }).click()
  await expect(data.getByRole('row', { name: /Wednesday/ })).toContainText('-2 seats')
  await page.getByRole('button', { name: 'Start updates' }).click()
  await batik.focus()
  await page.clock.runFor(2500)
  await expect(batik).toBeFocused()
  await expect(batik).toHaveAttribute('aria-pressed', 'false')
  await expect(data.getByRole('row', { name: /Friday/ })).toContainText('6 seats')
  await batik.press('Enter')
  await expect(chart.locator('.kc-chart__line')).toHaveCount(2)
  await page.getByRole('button', { name: 'Pause updates' }).click()
  await page.clock.runFor(3000)
  await expect(data).not.toContainText('Saturday')
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('failed sends keep the draft, retry once and leave edits alone', async ({ page }) => {
  await visit(page, 'conversation')
  const input = page.getByRole('textbox', { name: 'Reply to Ayu' })
  const log = page.getByRole('log', { name: 'Songket workshop' })
  await input.fill('  Rose thread  ')
  await input.press('Enter')
  await input.press('Enter')
  await expect(page.getByRole('button', { name: 'Send message' })).toBeDisabled()
  await expect(log).toContainText('Sending…')
  await page.clock.runFor(1300)
  await expect(input).toHaveValue('  Rose thread  ')
  await expect(log).toContainText('Failed to send')
  await log.getByRole('button', { name: /Retry.*Rose thread/ }).press('Space')
  await expect(input).toBeFocused()
  await input.fill('Thank you')
  await page.clock.runFor(1300)
  await expect(input).toHaveValue('Thank you')
  await expect(log.getByText('Rose thread', { exact: true })).toHaveCount(1)
  await expect(log.getByText('Sent', { exact: true })).toHaveCount(1)
  await expect(log.getByRole('button', { name: /Retry/ })).toHaveCount(0)
  await input.press('Enter')
  await page.clock.runFor(1300)
  await expect(input).toHaveValue('')
  await expect(log.getByText('Thank you', { exact: true })).toHaveCount(1)
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
})

test('a delayed reply leaves the reader at the same earlier message', async ({ page }) => {
  await visit(page, 'conversation')
  const log = page.getByRole('log', { name: 'Songket workshop' })
  await page.getByRole('button', { name: 'Schedule a reply' }).click()
  await expect(page.getByText('Ayu is typing…')).toBeVisible()
  await log.focus()
  const before = await log.evaluate((element) => {
    element.scrollTop = 27
    return element.scrollTop
  })
  expect(before).toBeGreaterThan(0)
  await page.clock.runFor(1800)
  await expect(log).toContainText('gold thread ready')
  await expect(log).toBeFocused()
  expect(await log.evaluate((element) => element.scrollTop)).toBe(before)
})
