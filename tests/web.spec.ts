import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { defineKencana, icons, tagNames } from '../web/index.js'

beforeAll(defineKencana)
afterEach(() => document.body.replaceChildren())

it('can register repeatedly and creates typed elements for the entire inventory', () => {
  const constructors = tagNames.map((name) => customElements.get(name))
  defineKencana()
  tagNames.forEach((name, index) => {
    const element = document.createElement(name)
    expect(element.constructor).toBe(constructors[index])
    expect(element.shadowRoot).toBeTruthy()
  })
})

it('uses the mode attribute alone to switch to Purnama', () => {
  const scope = document.createElement('kc-theme')
  scope.setAttribute('theme', 'purnama')
  document.body.append(scope)
  expect(scope.dataset).toMatchObject({ kcTheme: 'zamrud', kcMode: 'suria' })
  scope.mode = 'purnama'
  expect(scope.dataset).toMatchObject({ kcTheme: 'zamrud', kcMode: 'purnama' })
})

it('updates inherited theme and mode independently, including after moving the section', async () => {
  const outer = document.createElement('kc-theme')
  const section = document.createElement('kc-theme')
  const inner = document.createElement('kc-theme')
  outer.theme = 'nila'
  outer.mode = 'purnama'
  section.theme = 'tekat'
  section.append(inner)
  outer.append(section)
  document.body.append(outer)
  expect(inner.dataset).toMatchObject({ kcTheme: 'tekat', kcMode: 'purnama' })
  outer.mode = 'suria'
  await vi.waitFor(() => expect(inner.mode).toBe('suria'))
  inner.mode = 'purnama'
  section.removeAttribute('theme')
  await vi.waitFor(() => expect(inner.theme).toBe('nila'))
  expect(inner.mode).toBe('purnama')
  document.body.append(inner)
  expect(inner.theme).toBe('zamrud')
  outer.theme = 'selat'
  await Promise.resolve()
  expect(inner.theme).toBe('zamrud')
})

it('reacts when a wrapper gains or loses theme settings after mount', async () => {
  const outer = document.createElement('kc-theme')
  const wrapper = document.createElement('section')
  const inner = document.createElement('kc-theme')
  outer.theme = 'nila'
  outer.mode = 'purnama'
  outer.append(wrapper)
  wrapper.append(inner)
  document.body.append(outer)
  expect(inner.dataset).toMatchObject({ kcTheme: 'nila', kcMode: 'purnama' })
  wrapper.dataset.kcTheme = 'tekat'
  wrapper.dataset.kcMode = 'suria'
  await vi.waitFor(() =>
    expect(inner.dataset).toMatchObject({ kcTheme: 'tekat', kcMode: 'suria' }),
  )
  delete wrapper.dataset.kcTheme
  await vi.waitFor(() => expect(inner.theme).toBe('nila'))
  expect(inner.mode).toBe('suria')
  delete wrapper.dataset.kcMode
  await vi.waitFor(() => expect(inner.mode).toBe('purnama'))
})

it('preserves slotted text and native button focus through icon and loading changes', () => {
  const action = document.createElement('kc-button')
  const click = vi.fn()
  action.addEventListener('click', click)
  action.textContent = 'Launch'
  action.setAttribute('icon', 'wau')
  document.body.append(action)
  const root = action.shadowRoot!
  const button = root.querySelector('button')!
  expect(button.querySelector('path')!.getAttribute('d')).toBe(icons.wau)
  button.focus()
  action.setAttribute('variant', 'secondary')
  expect(root.activeElement).toBe(button)
  action.loading = true
  expect(button.getAttribute('aria-busy')).toBe('true')
  expect(button.querySelector('.kc-spinner')).toBeTruthy()
  action.click()
  expect(click).not.toHaveBeenCalled()
  action.loading = false
  expect(button.querySelector('slot')!.assignedNodes()[0].textContent).toBe('Launch')
  action.click()
  expect(click).toHaveBeenCalledOnce()
})

it('names actionable and standalone icons and hides purely decorative glyphs', () => {
  const button = document.createElement('kc-icon-button')
  const icon = document.createElement('kc-icon')
  const spinner = document.createElement('kc-spinner')
  button.setAttribute('label', 'Favorite')
  button.setAttribute('icon', 'heart')
  spinner.setAttribute('label', 'Loading')
  document.body.append(button, icon, spinner)
  expect(button.shadowRoot!.querySelector('button')!.getAttribute('aria-label')).toBe('Favorite')
  expect(icon.shadowRoot!.querySelector('svg')!.getAttribute('aria-hidden')).toBe('true')
  icon.setAttribute('label', 'Kite')
  expect(icon.shadowRoot!.querySelector('[role=img]')!.getAttribute('aria-label')).toBe('Kite')
  expect(spinner.shadowRoot!.querySelector('[role=status]')!.getAttribute('aria-label')).toBe(
    'Loading',
  )
})

it.each(['kc-icon', 'kc-spinner'])('keeps valid SVG dimensions for %s', (tag) => {
  const host = document.createElement(tag)
  document.body.append(host)
  for (const size of ['', 'NaN', 'Infinity', '-1', '20px', '0', '18.5']) {
    host.setAttribute('size', size)
    const svg = host.shadowRoot!.querySelector('svg')!
    const expected = size === '0' || size === '18.5' ? size : '24'
    expect(svg.getAttribute('width')).toBe(expected)
    expect(svg.getAttribute('height')).toBe(expected)
  }
})

it('shows card regions only while populated and keeps optional badge and avatar details', async () => {
  const card = document.createElement('kc-card')
  const badge = document.createElement('kc-badge')
  const avatar = document.createElement('kc-avatar')
  avatar.setAttribute('name', 'Nur Aina Ali')
  badge.slot = 'header'
  badge.setAttribute('dot', '')
  card.append(avatar)
  document.body.append(card)
  const heading = card.shadowRoot!.querySelector<HTMLElement>('.kc-card__header')!
  expect(heading.hidden).toBe(true)
  card.append(badge)
  await vi.waitFor(() => expect(heading.hidden).toBe(false))
  expect(badge.shadowRoot!.querySelector('.kc-badge__dot')).toBeTruthy()
  expect(avatar.shadowRoot!.querySelector('[role=img]')!.textContent).toBe('NA')
  badge.remove()
  await vi.waitFor(() => expect(heading.hidden).toBe(true))
})

it('bounds progress and leaves alert dismissal to the application', () => {
  const progress = document.createElement('kc-progress')
  const alert = document.createElement('kc-alert')
  progress.setAttribute('label', 'Completion')
  alert.title = '<b>Saved</b>'
  alert.setAttribute('dismissible', '')
  const dismiss = vi.fn()
  alert.addEventListener('kc-dismiss', dismiss)
  document.body.append(progress, alert)
  for (const [requested, value] of [
    [101, 100],
    [-1, 0],
    [Number.NaN, 0],
    [30, 30],
  ]) {
    progress.value = requested
    expect(
      progress.shadowRoot!.querySelector('[role=progressbar]')!.getAttribute('aria-valuenow'),
    ).toBe(String(value))
  }
  const root = alert.shadowRoot!
  expect(root.querySelector('strong')!.textContent).toBe(alert.title)
  expect(root.querySelector('b')).toBeNull()
  const close = root.querySelector('button')!
  close.focus()
  alert.title = 'Check your changes'
  alert.setAttribute('urgent', '')
  alert.setAttribute('tone', 'caution')
  alert.setAttribute('dismiss-label', 'Clear warning')
  expect(root.querySelector('[role=alert] strong')!.textContent).toBe(alert.title)
  expect(root.activeElement).toBe(close)
  expect(close.getAttribute('aria-label')).toBe('Clear warning')
  close.click()
  expect(dismiss).toHaveBeenCalledOnce()
  expect(alert.isConnected).toBe(true)
})

it('keeps a motif out of the accessibility tree and falls back to a plain divider', () => {
  const line = document.createElement('kc-divider')
  line.setAttribute('motif', 'ketupat')
  document.body.append(line)
  const root = line.shadowRoot!
  expect(root.querySelector('[role=separator] svg')?.getAttribute('aria-hidden')).toBe('true')
  expect(root.querySelector('path')?.getAttribute('d')).toBe(icons.ketupat)
  line.setAttribute('decorative', '')
  expect(root.querySelector('[role=separator]')).toBeNull()
  expect(root.querySelector('.kc-divider')?.getAttribute('aria-hidden')).toBe('true')
  line.setAttribute('motif', 'unknown')
  line.removeAttribute('decorative')
  expect(root.querySelector('[role=separator]')?.childElementCount).toBe(0)
})
