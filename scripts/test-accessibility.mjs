import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { once } from 'node:events'
import { cpSync, existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import AxeBuilder from '@axe-core/playwright'
import { chromium, expect, firefox, webkit } from '@playwright/test'
import { build, preview } from 'vite'
import { checkInteractions } from './check-interactions.mjs'
import { consumerArchive } from './consumer-archive.mjs'

async function scan(page, state) {
  const { violations } = await new AxeBuilder({ page }).analyze()
  assert.deepEqual(
    violations.map(({ id, nodes }) => [
      id,
      nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
    ]),
    [],
    'axe violations in ' + state,
  )
  // Check Chromium's computed accessibility tree in addition to Playwright's DOM locators.
  if (
    ['validation', 'dialog', 'drawer'].includes(state) &&
    page.context().browser().browserType() === chromium
  ) {
    const client = await page.context().newCDPSession(page)
    const { nodes } = await client.send('Accessibility.getFullAXTree')
    await client.detach()
    const exposed = nodes.filter((node) => !node.ignored)
    const properties = (role, name) => {
      const found = exposed.filter(
        (node) => node.role.value === role && node.name?.value === name,
      )
      assert.equal(found.length, 1, 'Expected one accessible ' + role + ' named ' + name)
      return Object.fromEntries(found[0].properties.map(({ name, value }) => [name, value.value]))
    }
    if (state === 'validation') {
      const input = properties('textbox', 'Name')
      assert.equal(input.required, true)
      assert.equal(input.invalid, 'true')
      assert.equal(properties('switch', 'Workshop reminders').checked, 'true')
    } else {
      assert.equal(
        properties('dialog', state === 'drawer' ? 'Your booking' : 'Review your registration')
          .modal,
        true,
      )
      assert.ok(
        !exposed.some((node) => node.role.value === 'textbox'),
        'Background form should be inert',
      )
    }
  }
}

async function checkControls(page, tab) {
  const input = page.getByRole('textbox', { name: 'Name' })
  const reminder = page.getByRole('switch', { name: 'Workshop reminders' })
  const review = page.getByRole('button', { name: 'Review' })
  const dialog = page.getByRole('dialog', { name: 'Review your registration' })
  const hint = 'As it should appear on your badge.'
  const error = page.locator('kc-text-field[name=name] #error')
  await page.keyboard.press(tab)
  await expect(input).toBeFocused()
  await expect(input).toHaveAccessibleDescription(hint)
  await expect(input).toHaveJSProperty('required', true)
  await expect(error).toHaveAttribute('aria-live', 'polite')
  await expect(error).not.toHaveAttribute('hidden')
  await expect(error).toHaveCSS('position', 'absolute')
  await expect(input).not.toHaveAttribute('aria-invalid')
  await page.keyboard.press(tab)
  await expect(reminder).toBeFocused()
  await page.keyboard.press('Space')
  await expect(reminder).toBeChecked()
  await page.keyboard.press(tab)
  await expect(review).toBeFocused()
  await expect(review).toHaveCSS('outline-style', 'solid')
  await page.keyboard.press('Enter')
  await expect(input).toBeFocused()
  await expect(input).toHaveAttribute('aria-invalid', 'true')
  await expect(input).toHaveAccessibleDescription(hint)
  await expect(input).toHaveAccessibleErrorMessage('Enter your name.')
  await expect(error).toHaveAttribute('aria-live', 'polite')
  await expect(error).not.toHaveAttribute('role')
  assert.equal(
    await page.locator('kc-text-field[name=name]').evaluate((field) => field.validationMessage),
    'Enter your name.',
  )
  await expect(page.getByText('Enter your name.', { exact: true })).toBeVisible()
  await expect(page.getByRole('alert')).toHaveCount(0)
  await expect(dialog).toBeHidden()
  await scan(page, 'validation')

  // A subsequent submit from inside the field has no focus change to speak the error.
  await input.fill('A')
  await input.fill('')
  await expect(error).toHaveAttribute('aria-live', 'polite')
  await expect(error).not.toHaveAttribute('hidden')
  await input.press('Enter')
  await expect(input).toBeFocused()
  await expect(input).toHaveAccessibleErrorMessage('Enter your name.')
  await expect(input).toHaveAccessibleDescription(hint)
  await expect(error).toHaveAttribute('aria-live', 'polite')
  await expect(error).toBeVisible()
  await expect(error).not.toHaveAttribute('role')
  await input.fill('Aina')
  await expect(input).not.toHaveAttribute('aria-invalid', 'true')
  await expect(input).not.toHaveAttribute('aria-errormessage')
  await expect(input).toHaveAccessibleDescription(hint)
  await expect(page.getByText('Enter your name.', { exact: true })).toHaveCount(0)
  await review.press('Enter')
  await expect(dialog).toBeVisible()
  await expect(page.getByText('Aina', { exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Close dialog' })).toBeFocused()
  await scan(page, 'dialog')
  await page.keyboard.press(tab)
  await expect(page.getByRole('button', { name: 'Edit registration' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(review).toBeFocused()

  await page.keyboard.press(tab)
  const when = page.getByRole('tab', { name: 'When' })
  const where = page.getByRole('tab', { name: 'Where' })
  await expect(when).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await expect(where).toBeFocused()
  await expect(where).toHaveAttribute('aria-selected', 'true')
  await expect(page.getByRole('tabpanel', { name: 'Where' })).toBeVisible()
  await expect(page.getByText('Teluk Bahang, by the entrance.')).toBeVisible()
  await page.keyboard.press('Home')
  await expect(when).toBeFocused()
}

async function checkQuickCorrection(page, url) {
  await page.clock.install()
  await page.goto(url)
  const input = page.getByRole('textbox', { name: 'Name' })
  await input.focus()
  await input.dispatchEvent('keydown', {
    key: 'Enter',
    isComposing: true,
    bubbles: true,
    composed: true,
  })
  await expect(input).not.toHaveAttribute('aria-invalid')

  // Submit and correct the value within the same turn, before the polite message is due.
  await page.getByRole('button', { name: 'Review' }).focus()
  const initial = await input.evaluate((control) => {
    document.querySelector('form').requestSubmit()
    const focused = control.matches(':focus')
    const invalid = control.hasAttribute('aria-invalid')
    control.value = 'Mira'
    control.dispatchEvent(new Event('input', { bubbles: true, composed: true }))
    return { focused, invalid }
  })
  assert.deepEqual(initial, { focused: true, invalid: false })
  await page.clock.fastForward(500)
  await expect(input).toHaveValue('Mira')
  await expect(input).not.toHaveAttribute('aria-invalid')
  await expect(input).not.toHaveAttribute('aria-errormessage')
  await expect(page.getByText('Enter your name.', { exact: true })).toHaveCount(0)
  await input.press('Enter')
  await expect(page.getByRole('dialog')).toBeVisible()
  await expect(page.getByText('Mira', { exact: true })).toBeVisible()
}

async function checkCatalogue(page, tab) {
  const { tags, rendered, missing } = await page.evaluate(() => {
    const hosts = [...document.querySelectorAll('*')].filter((node) =>
      node.localName.startsWith('kc-'),
    )
    return {
      tags: window.tags,
      rendered: [...new Set(hosts.map((node) => node.localName))],
      missing: hosts
        .filter((node) => !node.shadowRoot?.childElementCount)
        .map((node) => node.localName),
    }
  })
  assert.ok(tags.length > 0)
  assert.deepEqual(rendered.sort(), tags.sort(), 'Packed element coverage')
  assert.deepEqual(missing, [], 'Missing shadow content')
  const button = (name) => page.getByRole('button', { name, exact: true })
  await expect(page.getByRole('navigation', { name: 'Workshop location' })).toBeVisible()
  await expect(page.getByRole('img', { name: 'Hana Ismail' })).toBeVisible()
  await expect(page.getByRole('img', { name: 'Kite' })).toBeVisible()
  await expect(page.getByRole('progressbar', { name: 'Registration progress' })).toHaveAttribute(
    'aria-valuenow',
    '30',
  )
  await expect(page.getByRole('status', { name: 'Loading attendees' })).toBeVisible()
  await expect(page.getByRole('separator')).toBeVisible()
  const jetty = button('South jetty')
  await expect(jetty).toHaveAccessibleDescription('Connected to Workshop hall')
  await jetty.press('Space')
  await expect(jetty).toHaveAttribute('aria-pressed', 'true')
  const reply = page.getByRole('textbox', { name: 'Reply to Ayu' })
  await reply.fill('Meet at nine')
  await reply.press('Enter')
  await expect(reply).toHaveValue('')
  await expect(page.getByRole('log')).toContainText('Meet at nine')
  await expect(page.locator('kc-empty-state path')).toHaveAttribute('d', /.+/)
  await button('Save workshop').focus()
  await expect(button('Save workshop')).toBeFocused()
  await button('Materials').press('Enter')
  await expect(page.getByRole('region', { name: 'Materials' })).toBeVisible()

  await button('Choose').press('ArrowRight')
  await expect(button('Confirm')).toBeFocused()
  await expect(button('Confirm')).toHaveAttribute('aria-current', 'step')
  await expect(page.getByRole('region', { name: 'Confirm' })).toBeVisible()
  await page.keyboard.press('Home')
  await expect(button('Choose')).toBeFocused()
  await expect(button('Choose')).toHaveAttribute('aria-current', 'step')

  await page.getByRole('combobox', { name: 'Session' }).selectOption('pm')
  await page.getByRole('radio', { name: 'Bus' }).press('ArrowRight')
  await expect(page.getByRole('radio', { name: 'Train' })).toBeChecked()
  const guest = page.getByRole('checkbox', { name: 'Bring a guest' })
  await guest.press('Space')
  await expect(guest).toBeChecked()
  await page.getByRole('textbox', { name: 'Requests' }).press(tab)
  const date = page.locator('kc-date-picker input')
  await expect(date).toBeFocused()
  await expect(date).toHaveAccessibleName('Arrival')
  await date.fill('2028-03-01')
  assert.equal(await date.evaluate((input) => input.validity.rangeOverflow), true)
  await date.fill('2028-02-29')
  assert.equal(await date.evaluate((input) => input.validity.valid), true)
  await date.press('Alt+ArrowDown')
  const calendar = page.getByRole('dialog', { name: 'Choose date for Arrival' })
  const cursor = calendar.locator('td button[tabindex="0"]')
  await expect(cursor).toBeFocused()
  await expect(cursor).toHaveText('29')
  await expect(calendar.getByRole('button', { name: 'Next month' })).toBeDisabled()
  await page.keyboard.press('ArrowLeft')
  await expect(cursor).toHaveText('28')
  await expect(calendar.locator('[aria-selected="true"]')).toHaveText('29')
  await scan(page, 'calendar')
  await page.keyboard.press('Enter')
  await expect(calendar).toBeHidden()
  await expect(date).toHaveValue('2028-02-28')
  await expect(date).toBeFocused()
  await date.click()
  await expect(calendar).toBeVisible()
  await calendar.getByRole('button', { name: /Choose year/ }).press('Enter')
  await expect(cursor).toHaveText('2028')
  await page.keyboard.press('ArrowLeft')
  await expect(cursor).toHaveText('2027')
  await scan(page, 'years')
  await page.keyboard.press('Enter')
  await expect(cursor).toHaveText('28')
  await expect(cursor).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(calendar).toBeHidden()
  await expect(date).toHaveValue('2028-02-28')
  await button('Choose date for Arrival').click()
  await calendar.getByRole('button', { name: 'Clear' }).click()
  await expect(date).toHaveValue('')
  await expect(page.locator('kc-date-picker')).toHaveJSProperty('value', '')

  const time = page.locator('kc-time-picker input')
  await expect(time).toHaveAccessibleName('Start time')
  await time.press('Alt+ArrowDown')
  const clock = page.getByRole('dialog', { name: 'Choose time for Start time' })
  const hour = clock.getByRole('combobox', { name: 'Hour' })
  const minute = clock.getByRole('combobox', { name: 'Minute' })
  await expect(hour).toBeFocused()
  await hour.selectOption('17')
  await expect(minute.locator('option')).toHaveText(['00'])
  await expect(button('Increase Minute')).toBeDisabled()
  await page.keyboard.press('Escape')
  await expect(time).toBeFocused()
  await expect(time).toHaveValue('10:30')
  await button('Choose time for Start time').click()
  await button('Increase Minute').press('Space')
  await expect(minute).toHaveValue('45')
  await scan(page, 'time')
  await button('Set time').press('Enter')
  await expect(time).toHaveValue('10:45')
  await expect(button('Choose time for Start time')).toBeFocused()
  await time.click()
  await clock.getByRole('button', { name: 'Clear' }).click()
  await expect(time).toHaveValue('')

  const upload = page.locator('kc-file-upload input')
  await expect(upload).toHaveAccessibleName('Receipt')
  const [chooser] = await Promise.all([
    page.waitForEvent('filechooser', { timeout: 5000 }),
    upload.press('Enter'),
  ])
  await chooser.setFiles({
    name: 'booking.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('Booked'),
  })
  assert.equal(
    await page.locator('kc-file-upload').evaluate((field) => field.files[0].name),
    'booking.txt',
  )

  const place = page.getByRole('combobox', { name: 'Meeting point' })
  await place.fill('Main')
  await place.press('ArrowDown')
  await page.keyboard.press('ArrowDown')
  await expect(place).toBeFocused()
  const option = page.getByRole('option', { name: 'Main gate', selected: true })
  await expect(option).toBeVisible()
  await expect(place).toHaveAttribute('aria-activedescendant', await option.getAttribute('id'))
  await scan(page, 'suggestions')
  await place.press('Enter')
  await expect(place).toHaveValue('Main gate')
  await expect(place).toHaveAttribute('aria-expanded', 'false')

  const workshops = page.getByRole('combobox', { name: 'Workshops' })
  const multi = page.locator('kc-multi-select')
  await workshops.fill('batik')
  assert.equal(await multi.evaluate((field) => field.validity.valueMissing), true)
  await workshops.press('ArrowDown')
  await workshops.press('Enter')
  await workshops.press('ArrowDown')
  const next = page.getByRole('option', { name: 'Pandan weaving', selected: false })
  await expect(workshops).toHaveAttribute('aria-activedescendant', await next.getAttribute('id'))
  await expect(page.getByRole('option', { name: 'Batik painting', selected: true })).toBeVisible()
  await scan(page, 'workshops')
  await workshops.press('Enter')
  await workshops.press('Escape')
  await expect(multi).toHaveJSProperty('value', ['batik', 'pandan'])
  await button('Remove Batik painting').press('Enter')
  await expect(workshops).toBeFocused()
  await workshops.press('Backspace')
  await expect(multi).toHaveJSProperty('value', [])

  const tickets = page.getByRole('spinbutton', { name: 'Tickets' })
  await button('Increase Tickets').press('Space')
  await expect(tickets).toHaveValue('2')
  const dates = page.getByRole('group', { name: 'Visit dates' })
  await dates.getByLabel('Start date', { exact: true }).fill('2028-02-28')
  const end = dates.getByLabel('End date', { exact: true })
  await end.fill('2028-02-27')
  await expect(end).toHaveAttribute('aria-invalid', 'true')
  await button('Choose date for End date').click()
  const days = page.getByRole('grid').locator('td button')
  await expect(days.filter({ hasText: /^27$/ })).toBeDisabled()
  await days.filter({ hasText: /^29$/ }).click()
  await expect(end).toHaveValue('2028-02-29')
  await expect(end).not.toHaveAttribute('aria-invalid')

  const help = button('Change date')
  await help.focus()
  await expect(help).toHaveAccessibleDescription('You can change your date until Friday.')
  await expect(page.getByRole('tooltip')).toBeVisible()
  await scan(page, 'tooltip')
  await help.press('Escape')
  await expect(page.getByRole('tooltip')).toBeHidden()
  await expect(help).toBeFocused()

  const actions = button('Booking actions')
  await actions.press('ArrowDown')
  await expect(page.getByRole('menuitem', { name: 'Print' })).toBeFocused()
  await page.keyboard.press('ArrowDown')
  await expect(page.getByRole('menuitem', { name: 'Download' })).toBeFocused()
  await scan(page, 'menu')
  await page.keyboard.press('Escape')
  await expect(actions).toBeFocused()
  await expect(actions).toHaveAttribute('aria-expanded', 'false')

  await button('View details').press('Enter')
  const drawer = page.getByRole('dialog', { name: 'Your booking' })
  await expect(drawer).toBeVisible()
  await expect(button('Close dialog')).toBeFocused()
  await scan(page, 'drawer')
  await page.keyboard.press(tab)
  await expect(button('Done')).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(drawer).toBeHidden()
  await expect(button('View details')).toBeFocused()

  await button('Save changes').press('Enter')
  const confirmation = page.locator('kc-toast').getByRole('status')
  await expect(confirmation).toBeVisible()
  assert.match(await confirmation.ariaSnapshot(), /Changes saved\./)
  await scan(page, 'toast')
  await button('Dismiss confirmation').press('Enter')
  await expect(confirmation).toBeHidden()

  await page.getByRole('checkbox', { name: 'Select row 1' }).press('Space')
  await expect(page.getByRole('checkbox', { name: 'Select all visible rows' })).toHaveJSProperty(
    'indeterminate',
    true,
  )
  await button('Seats').press('Enter')
  await expect(button('Seats')).toBeFocused()
  await expect(page.getByRole('columnheader', { name: 'Seats' })).toHaveAttribute(
    'aria-sort',
    'ascending',
  )
  await button('Next page').press('Enter')
  await expect(button('Page 2')).toHaveAttribute('aria-current', 'page')
  await expect(button('Next page')).toBeFocused()
  await checkStudio(page, tab)
  await checkKit(page)
  console.log('Checked all ' + tags.length + ' custom elements')
}

async function checkStudio(page, tab) {
  const tools = page.getByRole('menubar', { name: 'Sketch tools' })
  await page.getByRole('button', { name: 'New sketch' }).press(tab)
  await expect(tools.getByRole('menuitem', { name: 'Edit' })).toBeFocused()
  await page.keyboard.press('ArrowRight')
  await expect(tools.getByRole('menuitem', { name: 'Share' })).toBeFocused()
  await page.keyboard.press(tab)
  const dial = page.getByRole('button', { name: 'Quick commands' })
  await expect(dial).toBeFocused()
  await dial.press('ArrowUp')
  const commands = page.getByRole('menu', { name: 'Quick commands' })
  await expect(commands.getByRole('menuitem', { name: 'Share' })).toBeFocused()
  await scan(page, 'speed dial')
  await page.keyboard.press('Escape')
  await expect(dial).toBeFocused()
  await expect(commands).toBeHidden()

  const hours = page.getByRole('button', { name: 'Opening hours' })
  await hours.press('Enter')
  await expect(hours).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press(tab)
  await expect(page.getByRole('link', { name: 'Return to the studio desk' })).toBeFocused()
  await scan(page, 'popover')
  await page.keyboard.press('Escape')
  await expect(hours).toBeFocused()
  const views = page.getByRole('navigation', { name: 'Studio views' })
  await views.getByRole('button', { name: 'Studio' }).press('ArrowRight')
  const saved = views.getByRole('button', { name: 'Saved' })
  await expect(saved).toBeFocused()
  await saved.press('Enter')
  await expect(saved).toHaveAttribute('aria-current', 'page')
  await expect(saved).toBeFocused()
}

async function checkKit(page) {
  const kit = page.getByRole('form', { name: 'Prepare your kit' })
  const grid = kit.getByRole('button', { name: 'Show grid' })
  await grid.press('Space')
  await expect(grid).toHaveAttribute('aria-pressed', 'true')
  const density = kit.getByRole('slider', { name: 'Weave density' })
  await density.press('ArrowRight')
  await expect(density).toHaveAttribute('aria-valuetext', '70%')
  await kit.getByRole('radio', { name: '3 / 5' }).press('ArrowRight')
  await expect(kit.getByRole('radio', { name: '4 / 5' })).toBeChecked()
  await expect(kit.getByRole('checkbox', { name: 'Dye' })).toBeDisabled()
  await kit.getByRole('checkbox', { name: 'Brush' }).press('Space')
  await kit.getByRole('button', { name: 'Add (1)' }).press('Enter')
  await expect(kit.getByRole('checkbox', { name: 'Wax' })).toBeFocused()
  const submission = () => kit.evaluate((form) => Array.from(new FormData(form)))
  assert.deepEqual(await submission(), [
    ['grid', 'on'],
    ['density', '70'],
    ['score', '4'],
    ['tools', 'cotton'],
    ['tools', 'brush'],
  ])

  const tree = page.getByRole('tree', { name: 'Design archive' })
  const textiles = tree.getByRole('treeitem', { name: 'Textiles' })
  await textiles.press('ArrowRight')
  await expect(textiles).toHaveAttribute('aria-expanded', 'true')
  await page.keyboard.press('ArrowRight')
  const leaf = tree.getByRole('treeitem', { name: 'Batik' })
  await expect(leaf).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(leaf).toHaveAttribute('aria-selected', 'true')
  await scan(page, 'workshop choices')
  await page.keyboard.press('ArrowLeft')
  await expect(textiles).toBeFocused()
  await page.keyboard.press('ArrowLeft')
  await expect(leaf).toBeHidden()
  await kit.evaluate((form) => form.reset())
  assert.deepEqual(await submission(), [
    ['density', '65'],
    ['score', '3'],
    ['tools', 'cotton'],
  ])

  const busy = page.locator('kc-backdrop')
  await expect(busy.getByRole('status')).toHaveText('Preparing proofs')
  const send = busy.getByRole('button', { name: 'Send proofs', includeHidden: true })
  await send.evaluate((node) => node.focus())
  await expect(textiles).toBeFocused()
  await busy.evaluate((host) => (host.open = false))
  await send.focus()
  await expect(send).toBeFocused()
  await expect(page.getByRole('progressbar', { name: 'Drying' })).toHaveAttribute(
    'aria-valuenow',
    '72',
  )
}

async function checkContent(page) {
  await page.evaluate(() => {
    const region = document.createElement('div')
    region.id = 'content-check'
    region.style.width = '320px'
    region.innerHTML = `
      <form style="display:block">
        <input aria-label="Booking code" value="ABC">
        <kc-button id="requestSubmit" type="submit" icon="wau">Submit</kc-button>
        <kc-icon-button id="reset" type="reset" label="Reset" icon="close"></kc-icon-button>
      </form>
      <kc-badge dot>Code</kc-badge>
      <kc-button id="open-details">Open details</kc-button>
      <kc-dialog title="Booking details">Your booking</kc-dialog>
    `
    const code = 'Kencana'.repeat(14)
    region.querySelector('kc-badge').append(code)
    region.querySelector('#requestSubmit').append(code)
    region.querySelector('form').onsubmit = (event) => {
      event.preventDefault()
      region.dataset.submitted = 'true'
    }
    region.querySelector('#open-details').onclick = () =>
      region.querySelector('kc-dialog').showModal()
    document.querySelector('kc-theme').append(region)
  })
  const region = page.locator('#content-check')
  try {
    assert.ok(
      await region.evaluate((node) => node.scrollWidth <= node.clientWidth),
      'Long button and badge labels must fit a 320px container',
    )
    const code = region.getByRole('textbox', { name: 'Booking code' })
    await code.fill('DEF')
    await region.getByRole('button', { name: /^Submit/ }).press('Enter')
    await expect(region).toHaveAttribute('data-submitted', 'true')
    await region.getByRole('button', { name: 'Reset' }).press('Space')
    await expect(code).toHaveValue('ABC')

    const open = region.getByRole('button', { name: 'Open details' })
    const dialog = region.getByRole('dialog', { name: 'Booking details' })
    await open.press('Enter')
    await expect(dialog).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(open).toBeFocused()
    await page.keyboard.press('Space')
    await expect(dialog).toBeVisible()
    await dialog.getByRole('button', { name: 'Close dialog' }).press('Enter')
    await expect(open).toBeFocused()
  } finally {
    await region.evaluate((node) => node.remove())
  }
}

async function checkMotionAndZoom(page) {
  const sheen = () =>
    page
      .locator('kc-skeleton span')
      .first()
      .evaluate((line) => {
        const style = getComputedStyle(line, '::after')
        return [style.animationName, style.animationIterationCount]
      })
  assert.deepEqual(await sheen(), ['kc-sheen', 'infinite'])
  const spinner = page.locator('kc-spinner svg')
  await expect(spinner).toHaveCSS('animation-name', 'kc-spin')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  assert.equal((await sheen())[0], 'none')
  await expect(spinner).toHaveCSS('animation-name', 'none')
  await expect(page.locator('kc-switch .kc-choice__face')).toHaveCSS(
    'transition-duration',
    /^0s(, 0s)*$/,
  )
  // 640px at 2x CSS zoom gives the controls 320 CSS pixels of layout space.
  await page.setViewportSize({ width: 640, height: 900 })
  const button = page.getByRole('button', { name: 'Review' })
  const height = await button.evaluate((el) => el.getBoundingClientRect().height)
  await page.evaluate(() => {
    document.body.style.zoom = '2'
  })
  assert.equal(await button.evaluate((el) => el.getBoundingClientRect().height), height * 2)
  assert.ok(
    await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    'Page overflows at 2x zoom',
  )
  await button.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  assert.ok(
    await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth),
    'Dialog overflows at 2x zoom',
  )
  await page.getByRole('button', { name: 'Edit registration' }).press('Enter')
  await expect(dialog).toBeHidden()
  await expect(button).toBeFocused()
}

async function checkGallery(page, storybook, mode) {
  const samples = await page.evaluate(() => window.sampleThemes())
  const names = Object.keys(samples)
  assert.ok(names.length > 0)
  await page.goto(
    storybook +
      'iframe.html?id=design-system-foundations--theme&viewMode=story&globals=mode:' +
      mode,
  )
  const tiles = page.locator('.theme-gallery .tile')
  await expect(tiles).toHaveCount(names.length)
  const gallery = await tiles.evaluateAll((tiles) =>
    Object.fromEntries(
      tiles.map((tile) => {
        const art = getComputedStyle(tile.querySelector('.art'))
        const inspiration = getComputedStyle(tile.querySelector('.inspiration'))
        return [
          tile.dataset.kcTheme,
          {
            mode: tile.dataset.kcMode,
            brand: art.backgroundColor,
            onBrand: art.color,
            paper: getComputedStyle(tile.querySelector('.preview')).backgroundColor,
            ink: getComputedStyle(tile).color,
            muted: inspiration.color,
            font: inspiration.fontFamily,
          },
        ]
      }),
    ),
  )
  for (const name of names) {
    assert.equal(samples[name].mode, mode)
    assert.deepEqual(samples[name], gallery[name], 'Storybook mismatch for ' + name + ' ' + mode)
  }
  console.log('Checked ' + names.length + ' themes in ' + mode)
}

async function checkBrowser(engine, url, storybook) {
  const browser = await engine.launch()
  try {
    console.log(engine.name(), browser.version())
    // macOS WebKit uses Option-Tab to include buttons and switches.
    const tab = engine === webkit && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab'
    const context = await browser.newContext({ reducedMotion: 'no-preference' })
    for (const mode of ['suria', 'purnama']) {
      const page = await context.newPage()
      const errors = []
      page.on('pageerror', (error) => errors.push(error.message))
      await page.goto(url + '?catalogue&mode=' + mode)
      await checkControls(page, tab)
      await checkCatalogue(page, tab)
      await checkInteractions(page)
      await checkContent(page)
      await checkMotionAndZoom(page)
      await checkGallery(page, storybook, mode)
      assert.deepEqual(errors, [])
      await page.close()
    }
    await checkQuickCorrection(await context.newPage(), url)
  } finally {
    await browser.close()
  }
}

const serve = process.argv[2] === '--serve'
const root = mkdtempSync(join(tmpdir(), 'kencana-accessibility-'))
let app
let storybook
try {
  const { archive } = consumerArchive(root, process.argv[serve ? 3 : 2] ?? '')
  cpSync('scripts/accessibility', root, { recursive: true })
  writeFileSync(join(root, 'package.json'), JSON.stringify({ private: true, type: 'module' }))
  execFileSync('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', archive], {
    cwd: root,
    stdio: 'inherit',
  })
  const config = { root, configFile: false, preview: { host: '127.0.0.1', port: 0 } }
  await build(config)
  app = await preview(config)
  if (serve) {
    app.printUrls()
    await once(process, 'SIGINT')
  } else {
    assert.ok(
      existsSync('storybook-static/iframe.html'),
      'Build Storybook with npm run build-storybook first',
    )
    storybook = await preview({
      ...config,
      root: process.cwd(),
      build: { outDir: 'storybook-static' },
    })
    for (const engine of [webkit, firefox, chromium]) {
      await checkBrowser(engine, app.resolvedUrls.local[0], storybook.resolvedUrls.local[0])
    }
  }
} finally {
  await Promise.all([app?.close(), storybook?.close()])
  rmSync(root, { recursive: true, force: true })
}
