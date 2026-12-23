import { test, expect, type Page } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

async function open(page: Page, mode = 'suria') {
  await page.goto(
    '/iframe.html?id=components-guides-booking--languages&viewMode=story&globals=mode:' + mode,
  )
  const demo = page.locator('.bilingual-booking')
  await expect(demo).toBeVisible()
  return demo
}

test('switching language preserves focus, form values and off-page workshop IDs', async ({
  page,
}) => {
  const demo = await open(page)
  await demo.getByRole('textbox', { name: 'Visitor name' }).fill('Nur Ayu')
  await demo.locator('kc-date-picker input').fill('2028-06-20')
  await demo.locator('kc-time-picker input').fill('11:15')
  await demo.getByRole('checkbox', { name: 'Select Batik' }).check()
  await demo.getByRole('button', { name: 'Next page' }).click()
  await demo.getByRole('checkbox', { name: 'Select Wau' }).check()
  const values = () =>
    demo
      .locator('form')
      .evaluate((form) => Array.from(new FormData(form as HTMLFormElement).entries()))
  const expected = [
    ['visitor', 'Nur Ayu'],
    ['date', '2028-06-20'],
    ['time', '11:15'],
    ['workshop', 'batik'],
    ['workshop', 'wau'],
  ]
  expect(await values()).toEqual(expected)

  // Programmatic activation simulates a locale change while the field is focused.
  await demo.getByRole('textbox', { name: 'Visitor name' }).focus()
  await demo
    .getByRole('button', { name: 'Bahasa Melayu' })
    .evaluate((button) => (button as HTMLButtonElement).click())
  await expect(demo.getByRole('textbox', { name: 'Nama pelawat' })).toBeFocused()
  await expect(demo.getByRole('checkbox', { name: 'Pilih Wau' })).toBeChecked()
  await expect(demo.getByRole('button', { name: 'Halaman 2' })).toHaveAttribute(
    'aria-current',
    'page',
  )
  await demo.getByRole('button', { name: 'Halaman sebelumnya' }).click()
  await expect(demo.getByRole('checkbox', { name: 'Pilih Batik' })).toBeChecked()
  expect(await values()).toEqual(expected)

  await demo.getByRole('button', { name: 'Semak tempahan' }).click()
  const summary = demo.locator('kc-dialog')
  await expect(summary.getByRole('heading', { name: 'Ringkasan tempahan' })).toBeVisible()
  await expect(summary.locator('dd')).toHaveText(['Nur Ayu', '2028-06-20', '11:15', 'Batik, Wau'])
  await summary.getByRole('button', { name: 'Tutup dialog' }).click()
  await expect(demo.getByRole('button', { name: 'Semak tempahan' })).toBeFocused()
  await demo.getByRole('button', { name: 'English' }).click()
  await expect(demo.getByRole('button', { name: 'Choose date for Visit date' })).toBeVisible()
  expect(await values()).toEqual(expected)
})

for (const mode of ['suria', 'purnama']) {
  test('Jawi alongside Rumi at phone width · ' + mode, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 740 })
    const demo = await open(page, mode)
    await demo.getByRole('button', { name: 'Bahasa Melayu' }).click()
    await demo.getByRole('button', { name: /Jawi/ }).click()
    await expect(demo).toHaveAttribute('dir', 'rtl')
    const name = demo.locator('bdi[lang="ms-Arab"][dir="rtl"]').first()
    await expect(name).toHaveText('کنچان')
    await expect(name).toHaveCSS('font-family', /Noto Naskh Arabic/)
    const next = demo.getByRole('button', { name: 'Halaman seterusnya' })
    await expect(next.locator('svg')).toHaveCSS('transform', /matrix\(-1,/)
    await next.press('Enter')
    await expect(demo.getByRole('checkbox', { name: 'Pilih Wau' })).toBeVisible()

    await demo.getByRole('button', { name: 'Pilih tarikh untuk Tarikh lawatan' }).click()
    const grid = demo.getByRole('grid', { name: 'Jun 2028' })
    await expect(grid.getByRole('button', { name: /14 Jun/ })).toBeFocused()
    await expect(demo.getByRole('button', { name: 'Bulan seterusnya' }).locator('svg')).toHaveCSS(
      'transform',
      /matrix\(-1,/,
    )
    await page.keyboard.press('ArrowLeft')
    await expect(grid.getByRole('button', { name: /15 Jun/ })).toBeFocused()
    await page.keyboard.press('ArrowRight')
    await expect(grid.getByRole('button', { name: /14 Jun/ })).toBeFocused()
    await page.keyboard.press('Escape')
    await demo.getByRole('button', { name: 'Pilih masa untuk Masa ketibaan' }).click()
    await demo.getByRole('button', { name: 'Tambah Minit' }).click()
    await demo.getByRole('button', { name: 'Tetapkan masa' }).click()
    await expect(demo.locator('kc-time-picker input')).toHaveValue('10:45')
    await page.evaluate(() => document.fonts.ready)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      320,
    )
    const scan = await new AxeBuilder({ page }).include('.bilingual-booking').analyze()
    expect(scan.violations.map((v) => v.id)).toEqual([])
  })
}
