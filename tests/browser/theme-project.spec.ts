import { expect, test } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { palettes } from '../../composables/generated/tokens'

test('round-trips both drafts and applies the downloaded rules only to matching studio sections', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 320, height: 844 })
  await page.goto(
    '/iframe.html?id=design-system-foundations--builder&viewMode=story&globals=theme:zamrud;mode:suria',
  )
  const builder = page.getByRole('region', { name: 'Theme builder' })
  const brand = builder.getByRole('textbox', { name: 'Brand', exact: true })
  const mode = builder.getByRole('group', { name: 'Edit mode' })
  const day = mode.getByRole('button', { name: 'Suria' })
  const night = mode.getByRole('button', { name: 'Purnama' })
  const preview = builder.getByRole('button', { name: 'Save workshop' })
  const file = builder.getByLabel('Import project JSON')
  const download = async (name: string, filename: string) => {
    const pending = page.waitForEvent('download')
    await builder.getByRole('link', { name, exact: true }).click()
    const result = await pending
    expect(result.suggestedFilename()).toBe(filename)
    const path = testInfo.outputPath(filename)
    await result.saveAs(path)
    return path
  }

  await brand.fill('#123456')
  await expect(preview).toHaveCSS('background-color', 'rgb(18, 52, 86)')
  await night.press('Enter')
  await expect(night).toHaveAttribute('aria-pressed', 'true')
  await brand.fill('#fedcba')
  await expect(preview).toHaveCSS('background-color', 'rgb(254, 220, 186)')
  const path = await download('Download project JSON', 'kencana-zamrud.json')
  const project = JSON.parse(readFileSync(path, 'utf8'))
  expect(project).toMatchObject({
    version: 1,
    theme: 'zamrud',
    suria: { brand: '#123456' },
    purnama: { brand: '#fedcba' },
  })

  // Corrupt the second mode and change the first. Neither half may be committed.
  await brand.fill('#99ccff')
  await day.press('Space')
  await brand.fill('#334455')
  await file.setInputFiles({
    name: 'invalid.json',
    mimeType: 'application/json',
    buffer: Buffer.from(
      JSON.stringify({ ...project, purnama: { ...project.purnama, focus: '#xyz' } }),
    ),
  })
  await expect(builder.getByText(/Your drafts are unchanged/)).toBeVisible()
  await expect(brand).toHaveValue('#334455')
  await night.click()
  await expect(brand).toHaveValue('#99ccff')

  await file.setInputFiles(path)
  await expect(builder.getByText('Imported Suria and Purnama for Zamrud.')).toBeVisible()
  await expect(brand).toHaveValue('#fedcba')
  await expect(preview).toHaveCSS('background-color', 'rgb(254, 220, 186)')
  await day.click()
  await expect(brand).toHaveValue('#123456')
  await expect(preview).toHaveCSS('background-color', 'rgb(18, 52, 86)')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)

  const css = readFileSync(
    await download('Download both modes as CSS', 'kencana-zamrud.css'),
    'utf8',
  )
  await page.addStyleTag({ content: css })
  const rendered = await page.evaluate(() => {
    function brand(theme: string, mode: string, studio = true) {
      const section = document.createElement('section')
      section.dataset.kcTheme = theme
      section.dataset.kcMode = mode
      if (studio) section.className = 'studio'
      document.body.append(section)
      return getComputedStyle(section).getPropertyValue('--kc-brand').trim()
    }
    return [
      brand('zamrud', 'suria'),
      brand('zamrud', 'purnama'),
      brand('zamrud', 'suria', false),
      brand('zamrud', 'purnama', false),
      brand('nila', 'suria'),
    ]
  })
  expect(rendered).toEqual([
    '#123456',
    '#fedcba',
    palettes.zamrud.suria.brand,
    palettes.zamrud.purnama.brand,
    palettes.nila.suria.brand,
  ])
})
