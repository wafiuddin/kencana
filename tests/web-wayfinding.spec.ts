import { afterEach, beforeAll, expect, it } from 'vitest'
import { defineKencana } from '../web/index'

beforeAll(defineKencana)
afterEach(() => document.body.replaceChildren())

const items = [
  { value: 'visits', label: 'Visits', icon: 'calendar' },
  { value: 'map', label: 'Map', disabled: true },
  { value: 'people', label: 'People', icon: 'user' },
] as const

function key(target: Element, key: string) {
  target.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, composed: true }))
}

function mount(host: HTMLElement) {
  const changes: unknown[] = []
  host.addEventListener('kc-change', (event) => {
    if (event.bubbles && event.composed) changes.push((event as CustomEvent).detail)
  })
  document.body.append(host)
  return { root: host.shadowRoot!, changes }
}

it('kc-app-bar slots preserve the identity of title, leading control and actions', () => {
  const bar = document.createElement('kc-app-bar')
  const start = document.createElement('button')
  start.slot = 'start'
  const title = document.createElement('h1')
  const actions = document.createElement('button')
  actions.slot = 'actions'
  bar.append(start, title, actions)
  const { root } = mount(bar)
  const slots = Array.from(root.querySelectorAll('slot'))
  expect(slots.map((slot) => slot.assignedElements()[0])).toEqual([start, title, actions])
  start.remove()
  expect(slots[0].assignedElements()).toHaveLength(0)
  expect(slots[0].firstElementChild).toBeInstanceOf(SVGElement)
})

it('kc-link preserves safe destinations and focus, rendering unsupported schemes as text', () => {
  const host = document.createElement('kc-link')
  host.textContent = 'Workshops'
  host.setAttribute('href', '/workshops')
  const { root } = mount(host)
  const link = root.querySelector('a')!
  expect(link.pathname).toBe('/workshops')
  link.focus()
  host.setAttribute('target', '_blank')
  expect(link.relList.contains('noopener')).toBe(true)
  expect(link.querySelector('svg')).toBeTruthy()
  host.setAttribute('href', '#visit')
  expect(root.activeElement).toBe(link)
  host.removeAttribute('target')
  expect(link.querySelector('svg')).toBeNull()
  for (const unsafe of ['', 'javascript:void(0)', 'data:text/html,Hello', 'file:///notes']) {
    host.setAttribute('href', unsafe)
    expect(root.querySelector('a')).toBeNull()
    expect(root.querySelector('slot')?.assignedNodes()[0].textContent).toBe('Workshops')
  }
  host.setAttribute('href', 'mailto:studio@example.com')
  expect(root.querySelector('a')?.protocol).toBe('mailto:')
})

it('kc-fab keeps its native button, name and click behavior through loading and disabled states', () => {
  const fab = document.createElement('kc-fab')
  fab.setAttribute('label', 'Add a visit')
  let clicks = 0
  fab.onclick = () => clicks++
  const { root } = mount(fab)
  const button = root.querySelector('button')!
  expect(button.getAttribute('aria-label')).toBe('Add a visit')
  expect(button.querySelector('path')?.getAttribute('d')).toBeTruthy()
  fab.click()
  fab.loading = true
  expect(button.getAttribute('aria-busy')).toBe('true')
  fab.click()
  fab.loading = false
  fab.disabled = true
  fab.click()
  expect(clicks).toBe(1)
})

it('kc-speed-dial shares enabled menu navigation, selection and dismissal with dropdown', () => {
  const dial = document.createElement('kc-speed-dial')
  dial.setAttribute('label', 'Create')
  const { root, changes } = mount(dial)
  const button = root.querySelector('button')!
  expect(button.disabled).toBe(true)
  dial.items = items
  expect(button.getAttribute('aria-label')).toBe('Create')
  key(button, 'ArrowUp')
  expect(button.getAttribute('aria-expanded')).toBe('true')
  expect(root.activeElement?.textContent).toBe('People')
  key(root.activeElement!, 'ArrowDown')
  expect(root.activeElement?.textContent).toBe('Visits')
  expect(root.activeElement?.querySelector('svg')).toBeTruthy()
  ;(root.activeElement as HTMLButtonElement).click()
  expect(changes).toEqual(['visits'])
  expect(root.activeElement).toBe(button)
  button.click()
  key(root.activeElement!, 'Escape')
  expect(button.getAttribute('aria-expanded')).toBe('false')
  expect(changes).toEqual(['visits'])
})

it('kc-popover lets focus enter the slotted content and dismisses on Escape, outside focus or disable', () => {
  const host = document.createElement('kc-popover')
  const inner = document.createElement('button')
  const outside = document.createElement('button')
  document.body.append(outside)
  host.setAttribute('label', 'Visiting hours')
  host.append(inner)
  const { root } = mount(host)
  const button = root.querySelector('button')!
  const panel = root.getElementById(button.getAttribute('aria-controls')!)!
  button.click()
  expect(panel.hidden).toBe(false)
  expect(panel.getAttribute('aria-label')).toBe('Visiting hours')
  inner.focus()
  expect(button.getAttribute('aria-expanded')).toBe('true')
  key(inner, 'Escape')
  expect(root.activeElement).toBe(button)
  expect(panel.hidden).toBe(true)
  button.click()
  outside.focus()
  expect(panel.hidden).toBe(true)
  expect(document.activeElement).toBe(outside)
  button.click()
  host.disabled = true
  expect(panel.hidden).toBe(true)
  expect(button.disabled).toBe(true)
})

it('kc-menubar keeps a single tab stop, wraps in both directions and repeats commands', () => {
  const menu = document.createElement('kc-menubar')
  menu.items = items
  const { root, changes } = mount(menu)
  const bar = root.querySelector<HTMLElement>('[role=menubar]')!
  const buttons = bar.querySelectorAll('button')
  buttons[0].focus()
  key(buttons[0], 'ArrowRight')
  expect(root.activeElement).toBe(buttons[2])
  expect(Array.from(buttons).filter((button) => !button.tabIndex)).toEqual([buttons[2]])
  buttons[2].click()
  buttons[2].click()
  expect(changes).toEqual(['people', 'people'])
  key(buttons[2], 'ArrowRight')
  expect(root.activeElement).toBe(buttons[0])
  bar.style.direction = 'rtl'
  key(buttons[0], 'ArrowRight')
  expect(root.activeElement).toBe(buttons[2])
  key(buttons[2], 'Home')
  expect(root.activeElement).toBe(buttons[0])
  key(buttons[0], 'End')
  menu.items = [...items].reverse()
  expect(root.activeElement?.textContent).toBe('People')
})

it('kc-bottom-navigation separates browsing from selecting and preserves focus as the view changes', () => {
  const nav = document.createElement('kc-bottom-navigation')
  nav.items = items
  nav.value = 'map'
  const { root, changes } = mount(nav)
  const buttons = root.querySelectorAll('button')
  expect(nav.value).toBe('visits')
  buttons[0].focus()
  key(buttons[0], 'ArrowRight')
  expect(root.activeElement).toBe(buttons[2])
  expect(changes).toEqual([])
  buttons[2].click()
  buttons[2].click()
  buttons[1].click()
  expect(root.querySelector('[aria-current=page]')).toBe(buttons[2])
  expect(changes).toEqual(['people'])
  nav.value = 'visits'
  expect(root.activeElement).toBe(buttons[2])
  expect(root.querySelector('[aria-current=page]')).toBe(buttons[0])
  nav.items = []
  expect(nav.value).toBe('')
  expect(changes).toEqual(['people'])
})

it('kc-backdrop marks only the covered subtree busy and inert, keeping its contents mounted', () => {
  const backdrop = document.createElement('kc-backdrop')
  const input = document.createElement('input')
  input.value = 'Keep this'
  backdrop.append(input)
  const { root } = mount(backdrop)
  const status = root.querySelector('[role=status]')!
  const slot = root.querySelector('slot')!
  backdrop.open = true
  backdrop.setAttribute('label', 'Saving visit')
  expect(root.querySelector('[inert][aria-busy=true]')).toBe(slot.parentElement)
  expect(status.closest('[inert]')).toBeNull()
  expect(status.textContent).toBe('Saving visit')
  backdrop.open = false
  expect(root.querySelector('[inert]')).toBeNull()
  expect(status.textContent).toBe('')
  expect(slot.assignedElements()[0]).toBe(input)
  expect(input.value).toBe('Keep this')
})
