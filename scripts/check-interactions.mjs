import { expect } from '@playwright/test'

// Exercise viewport boundaries and focus changes that a simulated DOM cannot reproduce.
export async function checkInteractions(page) {
  await page.evaluate(() => {
    const region = document.createElement('div')
    region.id = 'interaction-check'
    region.style.cssText = 'position:fixed;inset:0;z-index:10;background:var(--kc-canvas)'
    region.innerHTML = `
      <button>Before</button>
      <kc-tooltip label="Materials included">What to bring</kc-tooltip>
      <kc-stepper label="Booking"></kc-stepper>
      <kc-autocomplete label="City" style="position:fixed;bottom:4px;left:8px;width:14rem"></kc-autocomplete>
    `
    region.querySelector('kc-stepper').items = [
      { label: 'Choose', value: 'choose' },
      { label: 'Review', value: 'review' },
    ]
    document.querySelector('main').append(region)
  })
  const region = page.locator('#interaction-check')
  try {
    const before = region.getByRole('button', { name: 'Before' })
    const tip = region.getByRole('tooltip')
    await before.focus()
    await region.getByRole('button', { name: 'What to bring' }).hover()
    await expect(tip).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(tip).toBeHidden()
    await expect(before).toBeFocused()

    await region.getByRole('button', { name: 'Choose' }).focus()
    await region.locator('kc-stepper').evaluate((steps) => {
      steps.items = [{ ...steps.items[0], disabled: true }, steps.items[1]]
    })
    await expect(region.getByRole('button', { name: 'Review' })).toBeFocused()

    const city = region.getByRole('combobox', { name: 'City' })
    await city.fill('Kua')
    await region.locator('kc-autocomplete').evaluate((field) => {
      field.options = [{ label: 'Kuala Lumpur', value: 'KUL' }]
    })
    const option = region.getByRole('option', { name: 'Kuala Lumpur' })
    await expect(option).toBeInViewport({ ratio: 1 })
    await option.click()
    await expect(city).toHaveValue('Kuala Lumpur')
  } finally {
    await region.evaluate((node) => node.remove())
  }
}
