import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { defineKencana } from '../web/index'

beforeAll(defineKencana)
afterEach(() => document.body.replaceChildren())

function press(item: Element, key: string) {
  return item.dispatchEvent(
    new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
  )
}

it('keeps chips mounted until the caller handles the removal request', () => {
  const chip = document.createElement('kc-chip')
  chip.textContent = 'Batik'
  document.body.append(chip)
  const root = chip.shadowRoot!
  const button = root.querySelector('button')!
  const remove = vi.fn()
  chip.addEventListener('kc-remove', remove)
  expect(button.hidden).toBe(true)
  button.click()
  expect(remove).not.toHaveBeenCalled()
  chip.setAttribute('removable', '')
  chip.setAttribute('icon', 'wau')
  expect(button.hidden).toBe(false)
  expect(button.getAttribute('aria-describedby')).toBe(
    root.querySelector('slot')!.parentElement!.id,
  )
  button.focus()
  chip.setAttribute('remove-label', 'Remove Batik')
  chip.setAttribute('tone', 'good')
  expect(root.activeElement).toBe(button)
  expect(button.getAttribute('aria-label')).toBe('Remove Batik')
  expect(button.hasAttribute('aria-describedby')).toBe(false)
  expect(root.querySelectorAll('svg')).toHaveLength(2)
  button.click()
  press(button, 'Delete')
  press(button, 'Backspace')
  chip.setAttribute('disabled', '')
  button.click()
  expect(remove).toHaveBeenCalledTimes(3)
  expect(remove.mock.calls[0][0]).toMatchObject({ bubbles: true, composed: true })
  expect(chip.isConnected).toBe(true)
})

it('keeps the chosen heading semantics independent of visual size', () => {
  const text = document.createElement('kc-typography')
  text.textContent = 'Perahu'
  text.setAttribute('variant', 'display')
  document.body.append(text)
  const root = text.shadowRoot!
  expect(root.querySelector('p.kc-title')).toBeTruthy()
  text.setAttribute('heading-level', '3')
  text.setAttribute('variant', 'caption')
  expect(
    root.querySelector<HTMLSlotElement>('h3.kc-type--caption slot')!.assignedNodes()[0]
      .textContent,
  ).toBe('Perahu')
  text.setAttribute('heading-level', '8')
  expect(root.querySelector('p')).toBeTruthy()
})

it('updates the group overflow as avatars arrive, move or leave', async () => {
  const group = document.createElement('kc-avatar-group')
  group.setAttribute('label', 'Teachers')
  group.setAttribute('max', '2')
  const names = ['Amir', 'Mai', 'Chee', 'Ayu']
  const avatars = names.map((name) => {
    const item = document.createElement('kc-avatar')
    item.setAttribute('name', name)
    return item
  })
  const root = group.shadowRoot!
  document.body.append(group)
  group.append(...avatars)
  await Promise.resolve()
  const count = () => root.querySelector('span')!
  expect(root.querySelector('[role=group]')?.getAttribute('aria-label')).toBe('Teachers')
  expect(count().textContent).toBe('+2')
  group.prepend(avatars[3])
  avatars[1].remove()
  await Promise.resolve()
  expect(count().textContent).toBe('+1')
  group.setAttribute('max', '4')
  await Promise.resolve()
  expect(count().hidden).toBe(true)
  group.setAttribute('max', '1')
  await Promise.resolve()
  expect(count().textContent).toBe('+2')
  group.removeAttribute('max')
  expect(count().hidden).toBe(true)
  expect(avatars.every((item) => !item.hidden)).toBe(true)
})

it('announces the bounded progress, and omits the numeric value while pending', () => {
  const progress = document.createElement('kc-circular-progress')
  progress.setAttribute('label', 'Loom')
  progress.value = 120
  document.body.append(progress)
  const root = progress.shadowRoot!
  const bar = () => root.querySelector('[role="progressbar"]')!
  expect(bar().getAttribute('aria-label')).toBe('Loom')
  expect(bar().textContent).toBe('100%')
  progress.value = 52.25
  expect(bar().getAttribute('aria-valuenow')).toBe('52.25')
  expect(root.querySelector('circle:last-child')?.getAttribute('stroke-dasharray')).toBe(
    '52.25 100',
  )
  expect(root.querySelector('circle:last-child')?.getAttribute('transform')).toBe(
    'rotate(-90 12 12)',
  )
  progress.setAttribute('hide-value', '')
  expect(bar().textContent).toBe('')
  expect(bar().getAttribute('aria-valuenow')).toBe('52.25')
  progress.setAttribute('indeterminate', '')
  expect(bar().hasAttribute('aria-valuenow')).toBe(false)
  expect(bar().querySelector('.kc-spinner')).toBeTruthy()
  progress.value = NaN
  progress.removeAttribute('indeterminate')
  expect(bar().getAttribute('aria-valuenow')).toBe('0')
})

it('presents item text with decorative icons and a current event in an ordered timeline', () => {
  const list = document.createElement('kc-list')
  const timeline = document.createElement('kc-timeline')
  list.setAttribute('label', 'Supplies')
  list.items = [
    { label: 'Kain', detail: 'Cotton', icon: 'songket', meta: '3 m' },
    { label: '<b>Pins</b>' },
  ]
  timeline.items = [
    { label: 'Measure', time: '11:15' },
    { label: 'Cut', current: true, detail: 'Pattern A' },
  ]
  document.body.append(list, timeline)
  const items = list.shadowRoot!.querySelectorAll('ul[aria-label="Supplies"] li')
  expect(items[0].querySelector('svg')?.getAttribute('aria-hidden')).toBe('true')
  expect(items[0].textContent).toBe('KainCotton3 m')
  expect(items[1].textContent).toBe('<b>Pins</b>')
  const events = timeline.shadowRoot!.querySelectorAll('ol li')
  expect(events[0].textContent).toBe('11:15Measure')
  expect(events[1].getAttribute('aria-current')).toBe('step')
  timeline.items = []
  expect(timeline.shadowRoot!.querySelector('li')).toBeNull()
})

it('draws bars from a shared zero and keeps numbers available as text', () => {
  const chart = document.createElement('kc-bar-chart')
  chart.setAttribute('label', 'Attendance')
  chart.setAttribute('unit', 'people')
  chart.items = [
    { label: 'A', value: 9 },
    { label: 'B', value: -3 },
    { label: 'C', value: Infinity },
  ]
  document.body.append(chart)
  const root = chart.shadowRoot!
  expect(root.querySelector('figcaption')?.textContent).toBe('Attendance')
  expect([...root.querySelectorAll('dt')].map((el) => el.textContent)).toEqual(['A', 'B', 'C'])
  expect([...root.querySelectorAll('dd')].map((el) => el.textContent)).toEqual([
    '9 people',
    '-3 people',
    '—',
  ])
  const bars = () => root.querySelectorAll<HTMLElement>('.kc-progress__track > div')
  expect(bars()[0].style.width).toBe('75%')
  expect(bars()[0].style.marginInlineStart).toBe('25%')
  expect(bars()[1].style.width).toBe('25%')
  expect(bars()[1].style.marginInlineStart).toBe('0%')
  expect(bars()[2].style.width).toBe('0%')
  chart.items = [{ label: 'A', value: 0 }]
  expect(bars()[0].style.width).toBe('0%')
})

const items = [
  {
    label: 'Textiles',
    value: 'a',
    children: [
      { label: 'Batik', value: 'b', children: [{ label: 'Block print', value: 'c' }] },
      { label: 'Songket', value: 'd' },
    ],
  },
  { label: 'Woodwork', value: 'e' },
]

function makeTree() {
  const tree = document.createElement('kc-tree-view')
  tree.items = items
  tree.setAttribute('label', 'Collection')
  document.body.append(tree)
  const root = tree.shadowRoot!
  const node = (key: string) => root.querySelector<HTMLElement>(`[data-key="${key}"]`)!
  const focus = (key: string) => {
    expect(root.activeElement).toBe(node(key))
    expect(root.querySelectorAll('[tabindex="0"]')).toHaveLength(1)
    expect(node(key).tabIndex).toBe(0)
    expect(node(key).closest('[hidden]')).toBeNull()
  }
  const key = (name: string) => press(root.activeElement!, name)
  return { tree, root, node, focus, key }
}

it('navigates visible tree items and keeps focus independent of selection', () => {
  const { tree, root, node, focus, key } = makeTree()
  const changes: unknown[] = []
  const expand: unknown[] = []
  tree.addEventListener('kc-change', (event) => changes.push((event as CustomEvent).detail))
  tree.addEventListener('kc-expand', (event) => expand.push((event as CustomEvent).detail))
  expect(root.querySelector('[role=tree]')?.getAttribute('aria-label')).toBe('Collection')
  expect(node('a').getAttribute('aria-expanded')).toBe('false')
  expect(node('c').hasAttribute('aria-expanded')).toBe(false)
  node('a').focus()
  key('ArrowDown')
  focus('e')
  key('Home')
  key('ArrowRight')
  focus('a')
  key('ArrowRight')
  focus('b')
  key('ArrowRight')
  key('ArrowDown')
  focus('c')
  key('Enter')
  expect(node('c').getAttribute('aria-selected')).toBe('true')
  key('ArrowLeft')
  key('ArrowLeft')
  focus('b')
  expect(tree.value).toBe('c')
  expect(expand).toEqual([['a'], ['a', 'b'], ['a']])
  key('s')
  focus('d')
  key(' ')
  key('Enter')
  expect(changes).toEqual(['c', 'd'])
  key('End')
  focus('e')
  key('ArrowUp')
  focus('d')
  expect(key('Tab')).toBe(true)
})

it('reveals selected paths and preserves visible focus across branch changes and new data', () => {
  const { tree, node, focus, key } = makeTree()
  tree.value = 'c'
  expect(tree.expanded).toEqual(expect.arrayContaining(['a', 'b']))
  expect(node('c').tabIndex).toBe(0)
  node('c').focus()
  tree.expanded = ['a']
  focus('b')
  tree.expanded = []
  focus('a')
  node('a').style.direction = 'rtl'
  key('ArrowLeft')
  key('ArrowLeft')
  focus('b')
  node('b').querySelector('span')!.click()
  expect(node('b').getAttribute('aria-expanded')).toBe('true')
  expect(tree.value).toBe('c')
  node('d').querySelector<HTMLElement>('.kc-tree__row')!.click()
  expect(tree.value).toBe('d')
  tree.items = [...items].reverse()
  focus('d')
  tree.items = [items[1]]
  focus('e')
  tree.items = []
  expect(node('e')).toBeNull()
})
