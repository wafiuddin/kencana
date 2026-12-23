import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import { KcStat, KcEmptyState, KcCodeBlock, KcHighlight } from '../web/tools'

const example = document.createElement('kc-code-block') as KcCodeBlock
example.code = '<a>First</a>\n  const total = 5'
beforeAll(() => {
  customElements.define('kc-stat', KcStat)
  customElements.define('kc-empty-state', KcEmptyState)
  customElements.define('kc-code-block', KcCodeBlock)
  customElements.define('kc-highlight', KcHighlight)
})
afterEach(() => {
  document.body.replaceChildren()
  vi.unstubAllGlobals()
})

it('pairs a metric with a visible change and updates both without parsing markup', () => {
  const stat = new KcStat()
  stat.setAttribute('label', 'Visitors')
  stat.setAttribute('value', '450')
  stat.setAttribute('change', '+12%')
  document.body.append(stat)
  const root = stat.shadowRoot!
  expect(root.querySelector('dt')?.textContent).toBe('Visitors')
  expect(root.querySelector('dd')?.textContent).toBe('450+12%')
  stat.setAttribute('value', '<b>24</b>')
  stat.removeAttribute('change')
  expect(root.querySelector('dd')?.textContent).toBe('<b>24</b>')
  expect(root.querySelector('b, span')).toBeNull()
})

it('pairs an empty state with a slotted action and a decorative illustration', () => {
  const empty = new KcEmptyState()
  const retry = document.createElement('button')
  empty.append(retry)
  empty.setAttribute('label', 'No results')
  document.body.append(empty)
  const root = empty.shadowRoot!
  expect(root.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true')
  expect(root.querySelector('slot')?.assignedElements()).toEqual([retry])
  empty.setAttribute('description', 'Clear filters')
  expect(root.querySelector('p')?.textContent).toBe('Clear filters')
})

it('upgrades code assigned early and copies exact literal text, including indentation', async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal('navigator', { clipboard: { writeText } })
  document.body.append(example)
  const root = example.shadowRoot!
  expect(Object.hasOwn(example, 'code')).toBe(false)
  expect(root.querySelector('code')?.textContent).toBe(example.code)
  expect(root.querySelector('a')).toBeNull()
  root.querySelector('button')!.click()
  await vi.waitFor(() => expect(root.querySelector('[role=status]')?.textContent).toBe('Copied'))
  expect(writeText).toHaveBeenCalledWith('<a>First</a>\n  const total = 5')
})

it('reports a manual fallback when clipboard access is blocked', async () => {
  vi.stubGlobal('navigator', {})
  const block = new KcCodeBlock()
  block.code = 'Salam'
  block.setAttribute('error-label', 'Copy from the selection')
  document.body.append(block)
  block.shadowRoot!.querySelector('button')!.click()
  await vi.waitFor(() =>
    expect(block.shadowRoot!.querySelector('[role=status]')?.textContent).toBe(
      'Copy from the selection',
    ),
  )
})

it('highlights every literal match regardless of case and preserves the original text', () => {
  const node = new KcHighlight()
  const text = '<em>C++</em> and c++ [a-z]'
  node.setAttribute('text', text)
  node.setAttribute('query', 'c++')
  document.body.append(node)
  const root = node.shadowRoot!
  expect([...root.querySelectorAll('mark')].map((m) => m.textContent)).toEqual(['C++', 'c++'])
  expect(root.querySelector('em')).toBeNull()
  node.setAttribute('query', '[a-z]')
  expect(root.querySelector('mark')?.textContent).toBe('[a-z]')
  node.removeAttribute('query')
  expect(root.querySelector('mark')).toBeNull()
  expect(root.querySelector('span')?.textContent).toBe(text)
})
