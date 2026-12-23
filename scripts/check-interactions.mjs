import { expect } from '@playwright/test'

// Exercise native form internals that are unavailable in the simulated DOM.
async function checkFieldState(region) {
  const result = await region.evaluate((host) => {
    const form = document.createElement('form')
    const email = document.createElement('kc-text-field')
    email.setAttribute('type', 'email')
    email.name = 'email'
    email.value = 'invalid'
    const upload = document.createElement('kc-file-upload')
    upload.required = true
    upload.clear()
    form.append(email, upload)
    host.append(form)
    const invalid = !email.checkValidity() && !upload.checkValidity()
    email.disabled = true
    const omitted = !new FormData(form).has('email')
    email.disabled = false
    email.setAttribute('readonly', '')
    const readOnly = email.checkValidity()
    email.removeAttribute('readonly')
    const restored = !email.checkValidity()
    email.value = '  client@example.org  '
    const normalized = new FormData(form).get('email') === email.value
    form.remove()
    return { invalid, omitted, readOnly, restored, normalized }
  })
  expect(result).toEqual({
    invalid: true,
    omitted: true,
    readOnly: true,
    restored: true,
    normalized: true,
  })
}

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
    await checkFieldState(region)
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

    await region.evaluate((host) => {
      const table = document.createElement('kc-data-table')
      table.setAttribute('caption', 'Bookings')
      table.selectable = table.sticky = true
      table.columns = [{ key: 'id', label: 'Booking', sortable: true }]
      table.rows = Array.from({ length: 30 }, (_, id) => ({ id }))
      host.replaceChildren(table)
    })
    const first = region.getByRole('checkbox', { name: 'Select row 0' })
    await first.focus()
    await region.locator('kc-data-table').evaluate((table) => {
      table.sort = { key: 'id', direction: 'desc' }
    })
    await expect(first).toBeFocused()
    await expect(first).toBeInViewport({ ratio: 1 })

    await region.evaluate((host) => {
      host.style.zoom = '2'
      host.innerHTML = `
        <kc-tooltip label="Help" style="position:fixed;right:8px;bottom:8px">Details</kc-tooltip>
        <kc-dropdown label="Export" style="position:fixed;right:8px;bottom:72px"></kc-dropdown>
        <kc-toast></kc-toast>
        <kc-drawer title="Details"></kc-drawer>
      `
      host.querySelector('kc-dropdown').items = [{ label: 'Print', value: 'print' }]
      host.querySelector('kc-toast').textContent = 'Workshop registration confirmed. '.repeat(80)
    })
    await region.getByRole('button', { name: 'Details' }).focus()
    await region.locator('kc-tooltip').evaluate((host) => {
      host.setAttribute('label', 'Includes all workshop materials, refreshments and tools.')
    })
    await expect(tip).toBeInViewport({ ratio: 1 })
    await page.keyboard.press('Escape')
    await region.getByRole('button', { name: 'Export' }).press('ArrowDown')
    await expect(region.getByRole('menu')).toBeInViewport({ ratio: 1 })
    await page.keyboard.press('Escape')
    await region.locator('kc-toast').evaluate((toast) => (toast.open = true))
    await expect(region.getByRole('button', { name: 'Dismiss' })).toBeInViewport({ ratio: 1 })
    await region.locator('kc-drawer').evaluate((drawer) => drawer.showModal())
    await expect(region.getByRole('dialog')).toBeInViewport({ ratio: 1 })
    await page.keyboard.press('Escape')
    await expect(region.getByRole('dialog')).toBeHidden()
  } finally {
    await region.evaluate((node) => node.remove())
  }
}
