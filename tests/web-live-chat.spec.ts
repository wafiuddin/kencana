import { mount } from '@vue/test-utils'
import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import LiveConversation from '../stories/ui/LiveConversation.vue'
import { defineChat, defineChatComposer, type ChatMessage } from '../web/plus'

const early = document.createElement('kc-chat')
early.value = 'Draft'
early.pending = true

beforeAll(() => {
  defineChat()
  defineChatComposer()
})
afterEach(() => {
  document.body.replaceChildren()
  vi.useRealTimers()
})

function enter(input: HTMLTextAreaElement) {
  input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', cancelable: true }))
}

it('upgrades a pending draft without loading chart controls', () => {
  document.body.append(early)
  expect(customElements.get('kc-line-chart')).toBeUndefined()
  expect(Object.hasOwn(early, 'pending')).toBe(false)
  expect(early.pending).toBe(true)
  expect(early.value).toBe('Draft')
  expect(early.shadowRoot!.querySelector('button')!.disabled).toBe(true)
})

it.each(['kc-chat', 'kc-chat-composer'] as const)(
  'allows editing but guards duplicate sends in %s',
  (tag) => {
    const host = document.createElement(tag)
    document.body.append(host)
    const root = host.shadowRoot!
    const input = root.querySelector('textarea')!
    const send = root.querySelector('button')!
    const listener = vi.fn(() => {
      host.pending = true
    })
    host.addEventListener('kc-send', listener)
    host.value = '  Rose  '
    enter(input)
    expect(input.value).toBe('  Rose  ')
    expect(input.disabled).toBe(false)
    expect(send.disabled).toBe(true)
    expect(send.getAttribute('aria-busy')).toBe('true')
    input.value = 'Next draft'
    input.dispatchEvent(new Event('input'))
    enter(input)
    send.click()
    expect(listener).toHaveBeenCalledOnce()
    host.pending = false
    expect(send.disabled).toBe(false)
    expect(host.value).toBe('Next draft')
  },
)

it('exposes retry only on identified, failed outgoing messages and reports their exact IDs', () => {
  const host = document.createElement('kc-chat')
  document.body.append(host)
  const failed: ChatMessage = {
    id: 'old-7',
    author: 'You',
    text: '<em>Rose</em>',
    delivery: 'failed',
    own: true,
  }
  host.messages = [
    failed,
    { ...failed, id: undefined },
    { ...failed, own: false },
    { ...failed, id: 'next', delivery: 'pending' },
  ]
  const root = host.shadowRoot!
  const listener = vi.fn()
  host.addEventListener('kc-retry', listener)
  const log = root.querySelector('[role=log]')!
  expect(log.querySelectorAll('button')).toHaveLength(1)
  expect(log.querySelector('em')).toBeNull()
  const retry = log.querySelector('button')!
  expect(retry.getAttribute('aria-label')).toContain(failed.text)
  for (const flag of ['pending', 'disabled'] as const) {
    host[flag] = true
    expect(retry.disabled).toBe(true)
    retry.click()
    host[flag] = false
  }
  expect(listener).not.toHaveBeenCalled()
  retry.click()
  expect(listener.mock.calls[0][0]).toMatchObject({
    detail: failed.id,
    composed: true,
    bubbles: true,
  })
  expect(root.activeElement).toBe(root.querySelector('textarea'))
  host.messages = [{ ...failed, delivery: 'sent' }]
  expect(log.textContent).toContain('Sent')
  expect(log.querySelector('button')).toBeNull()
  retry.click()
  expect(listener).toHaveBeenCalledOnce()
})

it('keeps the exact failed draft and retries in place even while a new message arrives', async () => {
  vi.useFakeTimers()
  const demo = mount(LiveConversation, { attachTo: document.body })
  const chat = demo.get('kc-chat').element as HTMLElementTagNameMap['kc-chat']
  const root = chat.shadowRoot!
  const input = root.querySelector('textarea')!
  const initial = chat.messages.length
  chat.value = '  Rose  '
  enter(input)
  enter(input)
  expect(chat.messages).toHaveLength(initial + 1)
  const id = chat.messages.at(-1)?.id
  expect(chat.messages.at(-1)?.delivery).toBe('pending')
  await vi.advanceTimersByTimeAsync(1200)
  expect(chat.value).toBe('  Rose  ')
  expect(chat.messages.at(-1)?.delivery).toBe('failed')
  await demo.get('button').trigger('click')
  await vi.advanceTimersByTimeAsync(800)
  root.querySelector<HTMLButtonElement>('[role=log] button')!.click()
  chat.value = 'Second draft'
  await vi.advanceTimersByTimeAsync(1200)
  expect(chat.value).toBe('Second draft')
  expect(chat.messages).toHaveLength(initial + 2)
  expect(chat.messages[initial]).toMatchObject({ id, delivery: 'sent', text: 'Rose' })
  expect(chat.messages.at(-1)?.author).toBe('Ayu')
  demo.unmount()
})

it('treats Enter on the same failed text as retry and clears only the completed draft', async () => {
  vi.useFakeTimers()
  const demo = mount(LiveConversation, { attachTo: document.body })
  const chat = demo.get('kc-chat').element as HTMLElementTagNameMap['kc-chat']
  const input = chat.shadowRoot!.querySelector('textarea')!
  chat.value = 'Gold'
  enter(input)
  await vi.advanceTimersByTimeAsync(1200)
  const id = chat.messages.at(-1)!.id
  enter(input)
  await vi.advanceTimersByTimeAsync(1200)
  expect(chat.value).toBe('')
  expect(chat.messages.filter((message) => message.text === 'Gold')).toEqual([
    expect.objectContaining({ id, delivery: 'sent' }),
  ])
  chat.value = 'One more'
  enter(input)
  await demo.get('button').trigger('click')
  demo.unmount()
  expect(vi.getTimerCount()).toBe(0)
})
