import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { defineKencana } from '../web/index'

beforeAll(defineKencana)
afterEach(() => document.body.replaceChildren())

it('kc-breadcrumb keeps the final page unlinked and treats unsafe URLs as plain text', () => {
  const trail = document.createElement('kc-breadcrumb')
  trail.items = [
    { label: 'Back', href: '/safe' },
    { label: 'Text', href: 'javascript:void(0)' },
    { label: 'Page', href: '/current' },
  ]
  document.body.append(trail)
  expect(trail.shadowRoot!.querySelectorAll('a')).toHaveLength(1)
  expect(trail.shadowRoot!.querySelector('[aria-current]')?.textContent).toBe('Page')
})

it('retains the focused destination when the breadcrumb labels or order change', () => {
  const trail = document.createElement('kc-breadcrumb')
  trail.items = [{ label: 'Workshops', href: '/classes' }, { label: 'Kites' }]
  document.body.append(trail)
  const root = trail.shadowRoot!
  root.querySelector('a')!.focus()
  trail.items = [
    { label: 'Home', href: '/' },
    { label: 'Classes', href: '/classes' },
    { label: 'Kites' },
  ]
  expect(root.activeElement?.textContent).toBe('Classes')
})

it('kc-dropdown skips disabled actions and dismisses outside without emitting', () => {
  const menu = document.createElement('kc-dropdown')
  menu.items = [
    { label: 'A', value: '1', disabled: true },
    { label: 'B', value: '2' },
  ]
  document.body.append(menu)
  const root = menu.shadowRoot!
  const trigger = root.querySelector('button')!
  const listener = vi.fn()
  menu.addEventListener('kc-change', listener)
  trigger.click()
  expect(root.activeElement?.textContent).toBe('B')
  document.body.dispatchEvent(new Event('pointerdown', { bubbles: true }))
  expect(trigger.getAttribute('aria-expanded')).toBe('false')
  expect(listener).not.toHaveBeenCalled()
  trigger.click()
  root.querySelector<HTMLButtonElement>('button[role=menuitem]:enabled')!.click()
  expect(listener.mock.calls[0][0].detail).toBe('2')
  expect(root.activeElement).toBe(trigger)
})
it('kc-tooltip has a programmatic description and can be dismissed without losing focus', () => {
  const hint = document.createElement('kc-tooltip')
  hint.setAttribute('label', 'Helpful')
  document.body.append(hint)
  const button = hint.shadowRoot!.querySelector('button')!
  button.focus()
  const panel = hint.shadowRoot!.getElementById(button.getAttribute('aria-describedby')!)!
  expect(panel.textContent).toBe('Helpful')
  expect(panel.hidden).toBe(false)
  button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  expect(panel.hidden).toBe(true)
  expect(hint.shadowRoot!.activeElement).toBe(button)
})

it('positions a zoomed tooltip when the browser lacks currentCSSZoom', () => {
  const hint = document.createElement('kc-tooltip')
  hint.setAttribute('label', 'Materials included')
  document.body.append(hint)
  const trigger = hint.shadowRoot!.querySelector('button')!
  const panel = hint.shadowRoot!.getElementById('panel')!
  Object.defineProperty(panel, 'currentCSSZoom', { value: undefined })
  // A 200.5px border box at 150% zoom measures 300.75px in viewport coordinates.
  panel.style.width = '200.5px'
  vi.spyOn(panel, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 300.75, 60))
  vi.spyOn(trigger, 'getBoundingClientRect').mockReturnValue(new DOMRect(150, 30, 120, 60))
  trigger.focus()
  expect(panel.style.left).toBe('100px')
  expect(panel.style.top).toBe('68px')
})

it('kc-toast closes and signals dismissal without timing out', () => {
  const toast = document.createElement('kc-toast')
  const dismissed = vi.fn()
  toast.addEventListener('kc-dismiss', dismissed)
  document.body.append(toast)
  toast.open = true
  toast.shadowRoot!.querySelector('button')!.click()
  expect(dismissed).toHaveBeenCalledOnce()
  expect(toast.open).toBe(false)
})
it('kc-drawer uses the modal title and logical edge', () => {
  const drawer = document.createElement('kc-drawer')
  drawer.title = 'Order'
  drawer.setAttribute('side', 'start')
  document.body.append(drawer)
  expect(drawer.shadowRoot!.querySelector('.kc-drawer--start h2')?.textContent).toBe('Order')
})
it('kc-skeleton caps the number of lines and only exposes named loading states', () => {
  const loading = document.createElement('kc-skeleton')
  loading.setAttribute('lines', '100000')
  document.body.append(loading)
  expect(loading.shadowRoot!.querySelectorAll('span')).toHaveLength(12)
  expect(loading.shadowRoot!.querySelector('[aria-hidden=true]')).toBeTruthy()
  loading.setAttribute('label', 'Fetching')
  expect(loading.shadowRoot!.querySelector('[role=status]')?.getAttribute('aria-label')).toBe(
    'Fetching',
  )
})

it('limits tooltip hover to the trigger and panel and respects Escape with focus elsewhere', () => {
  const before = document.createElement('button')
  const hint = document.createElement('kc-tooltip')
  hint.setAttribute('label', 'Details')
  document.body.append(before, hint)
  const trigger = hint.shadowRoot!.querySelector('button')!
  const panel = hint.shadowRoot!.getElementById('panel')!
  before.focus()
  hint.dispatchEvent(new Event('pointerenter'))
  expect(panel.hidden).toBe(true)
  trigger.dispatchEvent(new Event('pointerenter'))
  expect(panel.hidden).toBe(false)
  before.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
  expect(panel.hidden).toBe(true)
  expect(document.activeElement).toBe(before)
  trigger.dispatchEvent(new Event('pointerenter'))
  hint.remove()
  const escape = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
  expect(before.dispatchEvent(escape)).toBe(true)
})
