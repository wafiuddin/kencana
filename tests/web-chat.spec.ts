import { afterEach, beforeAll, expect, it, vi } from 'vitest'
import {
  KcChat,
  KcChatComposer,
  KcChatMessage,
  KcPresence,
  KcReactions,
  KcTypingIndicator,
} from '../web/chat'

const earlyChat = document.createElement('kc-chat') as KcChat
earlyChat.setAttribute('value', 'Original')
earlyChat.messages = [{ author: 'Ayu', text: 'Selamat pagi!' }]
earlyChat.typing = true
earlyChat.value = 'Hai'

beforeAll(() => {
  const definitions = {
    'kc-chat': KcChat,
    'kc-chat-message': KcChatMessage,
    'kc-chat-composer': KcChatComposer,
    'kc-presence': KcPresence,
    'kc-reactions': KcReactions,
    'kc-typing-indicator': KcTypingIndicator,
  }
  for (const [tag, ctor] of Object.entries(definitions)) {
    if (!customElements.get(tag)) customElements.define(tag, ctor)
  }
})
afterEach(() => document.body.replaceChildren())

function enter(input: HTMLTextAreaElement, options: KeyboardEventInit = {}) {
  return input.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true, ...options }),
  )
}

it('replays conversation properties assigned before registration', () => {
  document.body.append(earlyChat)
  const root = earlyChat.shadowRoot!
  expect(Object.hasOwn(earlyChat, 'messages')).toBe(false)
  expect(root.querySelector('[role=log]')!.textContent).toContain('Selamat pagi!')
  expect(root.querySelector<HTMLElement>('[role=status]')!.hidden).toBe(false)
  expect(root.querySelector('textarea')!.value).toBe('Hai')
})

it('renders a named log, localized empty and typing states and safe multiline messages', () => {
  const chat = new KcChat()
  chat.setAttribute('label', 'Pasukan')
  chat.setAttribute('empty-label', 'Tiada mesej')
  chat.setAttribute('typing-label', 'Ayu sedang menaip…')
  chat.setAttribute('input-label', 'Mesej')
  document.body.append(chat)
  const root = chat.shadowRoot!
  const log = root.querySelector<HTMLElement>('[role=log]')!
  expect(root.getElementById(log.getAttribute('aria-labelledby')!)!.textContent).toBe('Pasukan')
  const empty = root.querySelector<HTMLElement>('.kc-chat-empty')!
  expect(empty.textContent).toBe('Tiada mesej')
  expect(empty.hidden).toBe(false)
  expect(log.tabIndex).toBe(-1)
  const input = root.querySelector('textarea')!
  expect(input.getAttribute('aria-label')).toBe('Mesej')
  chat.value = 'Unfinished'
  input.focus()
  input.setSelectionRange(1, 4)
  chat.typing = true
  const status = root.querySelector<HTMLElement>('[role=status]')!
  expect(status.hidden).toBe(false)
  expect(status.textContent).toBe('Ayu sedang menaip…')
  const first = { author: '<b>Ayu</b>', time: '10:30', text: '<img src=x>\nPagi!' }
  chat.messages = [first]
  expect(log.querySelector('img, b')).toBeNull()
  expect(log.textContent).toBe(first.author + first.time + first.text)
  expect(log.tabIndex).toBe(0)
  expect(empty.hidden).toBe(true)
  chat.typing = false
  expect(status.hidden).toBe(true)
  expect(root.activeElement).toBe(input)
  expect([input.selectionStart, input.selectionEnd]).toEqual([1, 4])
  expect(input.value).toBe('Unfinished')
  const row = log.firstElementChild!
  chat.messages = [first, { author: 'You', own: true, text: 'Pagi!' }]
  expect(log.firstElementChild).toBe(row)
  expect(log.lastElementChild!.classList.contains('kc-chat-row--own')).toBe(true)
  chat.messages = [{ ...first, text: 'Edited' }]
  expect(log.childElementCount).toBe(1)
  expect(log.textContent).toContain('Edited')
  chat.messages = []
  expect(log.childElementCount).toBe(0)
  expect(empty.hidden).toBe(false)
})

function simulateLogLayout(chat: KcChat) {
  const log = chat.shadowRoot!.querySelector<HTMLElement>('[role=log]')!
  let offset = 0
  Object.defineProperties(log, {
    scrollHeight: { get: () => (chat.hidden ? 0 : log.childElementCount * 80) },
    clientHeight: { get: () => (chat.hidden ? 0 : 90) },
    scrollTop: {
      get: () => (chat.hidden ? 0 : offset),
      set: (value: number) => (offset = Math.min(value, log.scrollHeight - log.clientHeight)),
    },
  })
  return log
}

it('follows the latest messages only when the reader is at the end of the log', () => {
  const chat = new KcChat()
  document.body.append(chat)
  const log = simulateLogLayout(chat)
  const message = { author: 'Ayu', text: 'Hai' }
  chat.messages = [message, message]
  expect(log.scrollTop).toBe(70)
  chat.messages = [...chat.messages, message]
  expect(log.scrollTop).toBe(150)
  log.scrollTop = 18
  chat.messages = [...chat.messages, message]
  expect(log.scrollTop).toBe(18)
})

it('follows a log filled while hidden on reveal until the reader scrolls up', () => {
  let resize!: () => void
  const disconnect = vi.fn()
  const observe = vi.fn()
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: () => void) {
        resize = callback
      }
      observe = observe
      disconnect = disconnect
    },
  )
  try {
    const chat = new KcChat()
    chat.hidden = true
    document.body.append(chat)
    const log = simulateLogLayout(chat)
    const message = { author: 'Ayu', text: 'Hai' }
    chat.messages = [message, message]
    expect(observe).toHaveBeenCalledWith(log)
    chat.hidden = false
    resize()
    expect(log.scrollTop).toBe(70)
    expect(disconnect).toHaveBeenCalled()
    chat.messages = [...chat.messages, message]
    expect(log.scrollTop).toBe(150)
    log.scrollTop = 18
    log.dispatchEvent(new Event('scroll'))
    chat.hidden = true
    chat.messages = [...chat.messages, message]
    chat.hidden = false
    expect(observe).toHaveBeenCalledOnce()
    expect(log.scrollTop).toBe(18)
  } finally {
    vi.unstubAllGlobals()
  }
})

it('ignores holes and malformed records without adding empty chat rows', () => {
  const chat = new KcChat()
  document.body.append(chat)
  const log = chat.shadowRoot!.querySelector('[role=log]')!
  const message = { author: 'Ayu', text: 'Pagi!' }
  const input = [null, {}, { ...message, text: ' ' }, { ...message, time: {} }]
  input[6] = message
  Reflect.set(chat, 'messages', input)
  expect(chat.messages).toEqual([message])
  expect(log.childElementCount).toBe(1)
  expect(log.textContent).toBe('AyuPagi!')
  Reflect.set(chat, 'messages', [null])
  expect(chat.messages).toEqual([])
  expect(log.childElementCount).toBe(0)
  expect(chat.shadowRoot!.querySelector<HTMLElement>('.kc-chat-empty')!.hidden).toBe(false)
})

it('leaves history to the app and keeps a draft when it rejects a send', () => {
  const chat = new KcChat()
  document.body.append(chat)
  const send = vi.fn((event: Event) => event.preventDefault())
  chat.addEventListener('kc-send', send, { once: true })
  chat.value = '  Batik\nSutera  '
  const root = chat.shadowRoot!
  const button = root.querySelector('button')!
  button.click()
  expect(send.mock.calls[0][0]).toMatchObject({
    detail: 'Batik\nSutera',
    composed: true,
    bubbles: true,
    cancelable: true,
  })
  expect(chat.value).toBe('  Batik\nSutera  ')
  button.click()
  expect(chat.messages).toEqual([])
  expect(chat.value).toBe('')
  expect(button.disabled).toBe(true)
  expect(root.activeElement).toBe(root.querySelector('textarea'))
  chat.addEventListener('kc-send', (event) => {
    chat.messages = [
      ...chat.messages,
      { author: 'You', text: (event as CustomEvent<string>).detail, own: true },
    ]
    chat.value = 'Next draft'
  })
  chat.value = 'Yes'
  enter(root.querySelector('textarea')!)
  expect(chat.messages).toEqual([{ author: 'You', text: 'Yes', own: true }])
  expect(chat.value).toBe('Next draft')
})

it('keeps multiline input and composition intact and sends once on Enter', () => {
  const composer = new KcChatComposer()
  composer.setAttribute('label', 'Mesej')
  composer.setAttribute('send-label', 'Hantar')
  composer.setAttribute('placeholder', 'Tulis di sini')
  document.body.append(composer)
  const root = composer.shadowRoot!
  const input = root.querySelector('textarea')!
  const button = root.querySelector('button')!
  expect(input.getAttribute('aria-label')).toBe('Mesej')
  expect(input.placeholder).toBe('Tulis di sini')
  expect(button.getAttribute('aria-label')).toBe('Hantar')
  const send = vi.fn()
  const edit = vi.fn()
  composer.addEventListener('kc-send', send)
  composer.addEventListener('kc-input', edit)
  input.value = ' Selamat\npagi '
  input.dispatchEvent(new Event('input'))
  expect(edit.mock.calls[0][0].detail).toBe(input.value)
  expect(button.disabled).toBe(false)
  expect(enter(input, { shiftKey: true })).toBe(true)
  expect(enter(input, { isComposing: true })).toBe(true)
  expect(enter(input, { keyCode: 229 })).toBe(true)
  input.dispatchEvent(new Event('compositionstart'))
  expect(enter(input)).toBe(true)
  button.click()
  input.dispatchEvent(new Event('compositionend'))
  enter(input, { repeat: true })
  expect(send).not.toHaveBeenCalled()
  expect(enter(input)).toBe(false)
  expect(send).toHaveBeenCalledTimes(1)
  expect(send.mock.calls[0][0].detail).toBe('Selamat\npagi')
  expect(input.value).toBe('')
  expect(button.disabled).toBe(true)
})

it.each([KcChat, KcChatComposer])('prevents empty and disabled sends in %s', (Element) => {
  const host = new Element()
  document.body.append(host)
  const input = host.shadowRoot!.querySelector('textarea')!
  const button = host.shadowRoot!.querySelector('button')!
  const send = vi.fn()
  host.addEventListener('kc-send', send)
  host.value = ' \n '
  enter(input)
  expect(button.disabled).toBe(true)
  host.setAttribute('value', 'A draft')
  host.disabled = true
  expect(button.disabled && input.disabled).toBe(true)
  enter(input)
  button.click()
  expect(send).not.toHaveBeenCalled()
  host.disabled = false
  expect(input.value).toBe('A draft')
  button.click()
  expect(send).toHaveBeenCalledOnce()
})

it('supports standalone message text or slotted content', () => {
  const message = new KcChatMessage()
  message.own = true
  message.setAttribute('text', '<em>Hi</em>')
  document.body.append(message)
  const root = message.shadowRoot!
  const slot = root.querySelector('slot')!
  expect(root.querySelector('strong')!.textContent).toBe('You')
  expect(root.querySelector('em')).toBeNull()
  expect(slot.textContent).toBe('<em>Hi</em>')
  message.textContent = 'Slotted'
  expect(slot.assignedNodes()[0].textContent).toBe('Slotted')
})

it('uses visible status descriptions with safe defaults and localized labels', () => {
  const presence = new KcPresence()
  const typing = new KcTypingIndicator()
  document.body.append(presence, typing)
  const status = presence.shadowRoot!.querySelector('[role=status]')!
  expect(status.textContent).toBe('Offline')
  presence.status = 'online'
  expect(status.textContent).toBe('Online')
  presence.setAttribute('status', 'constructor')
  expect(presence.status).toBe('offline')
  presence.setAttribute('label', 'Tidak aktif')
  expect(status.textContent).toBe('Tidak aktif')
  const indicator = typing.shadowRoot!.querySelector('[role=status]')!
  expect(indicator.textContent).toBe('Typing…')
  typing.setAttribute('label', 'Menaip…')
  expect(indicator.textContent).toBe('Menaip…')
})

it('toggles each reaction independently, preserving focus and incoming data', () => {
  const reactions = new KcReactions()
  const items = [
    { value: 'like', label: 'Like', emoji: '👍', count: 3 },
    { value: 'thanks', label: 'Thanks', emoji: '<img>', count: -1 },
  ]
  reactions.items = items
  document.body.append(reactions)
  const root = reactions.shadowRoot!
  const change = vi.fn()
  reactions.addEventListener('kc-change', change)
  expect(root.querySelector('[role=group]')!.getAttribute('aria-label')).toBe('Reactions')
  expect(root.querySelector('img')).toBeNull()
  const [like, thanks] = root.querySelectorAll('button')
  expect(thanks.getAttribute('aria-label')).toBe('Thanks 0')
  like.focus()
  like.click()
  expect(change.mock.calls[0][0].detail).toEqual({ value: 'like', selected: true, count: 4 })
  expect(like.getAttribute('aria-pressed')).toBe('true')
  expect(like.getAttribute('aria-label')).toBe('Like 4')
  expect(thanks.getAttribute('aria-pressed')).toBe('false')
  expect(items[0].count).toBe(3)
  expect(root.activeElement).toBe(like)
  like.click()
  expect(change.mock.calls[1][0].detail).toEqual({ value: 'like', selected: false, count: 3 })
  reactions.items = [...reactions.items].reverse()
  expect(root.activeElement?.getAttribute('aria-label')).toBe('Like 3')
  reactions.disabled = true
  thanks.click()
  expect(change).toHaveBeenCalledTimes(2)
  reactions.items = []
  expect(root.querySelector('button')).toBeNull()
})

it('drops invalid reaction entries and uses the emoji when a label is missing', () => {
  const reactions = new KcReactions()
  document.body.append(reactions)
  const items = [
    null,
    { value: 'empty', emoji: ' ' },
    { value: 3, emoji: '🌸' },
    { value: 'like', emoji: '👍', count: 2 },
    { value: 'thanks', emoji: '🙏', label: {}, count: 1 },
  ]
  Reflect.set(reactions, 'items', items)
  expect(reactions.items.map((item) => item.label)).toEqual(['👍', '🙏'])
  const [like, thanks] = reactions.shadowRoot!.querySelectorAll('button')
  expect(like.getAttribute('aria-label')).toBe('👍 2')
  expect(thanks.getAttribute('aria-label')).toBe('🙏 1')
  like.click()
  expect(like.getAttribute('aria-label')).toBe('👍 3')
  Reflect.set(reactions, 'items', [null])
  expect(reactions.items).toEqual([])
  expect(reactions.shadowRoot!.querySelector('button')).toBeNull()
})
