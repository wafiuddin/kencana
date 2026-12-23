import styles from '../assets/css/chat.css?inline'
import type { ChatMessage, PresenceStatus, ReactionChange, ReactionItem } from '../types/chat.js'
import { el, icon, KcElement } from './base.js'
import { iconButton } from './actions.js'

const deliveryLabels = { pending: 'Sending…', failed: 'Failed to send', sent: 'Sent' }

function messageRow(message: ChatMessage, slotted = false) {
  const author = el('strong', '', String(message.author || (message.own ? 'You' : 'Guest')))
  author.dir = 'auto'
  const meta = el('div', 'kc-chat-meta', author)
  if (message.time) meta.append(el('span', '', String(message.time)))
  if (typeof message.delivery === 'string' && Object.hasOwn(deliveryLabels, message.delivery))
    meta.append(el('span', '', deliveryLabels[message.delivery]))
  const text = String(message.text ?? '')
  // Let the text choose its own direction without moving the bubble's corner.
  const content = el('div', '', slotted ? el('slot', '', text) : text)
  content.dir = 'auto'
  const row = el('div', 'kc-chat-row', meta, el('div', 'kc-chat-bubble', content))
  row.classList.toggle('kc-chat-row--own', !!message.own)
  return row
}

export class KcChatMessage extends KcElement {
  static styles = styles
  static observedAttributes = ['author', 'text', 'time', 'own']
  static upgradeProperties = ['own']

  get own() {
    return this.hasAttribute('own')
  }
  set own(value: boolean) {
    this.toggleAttribute('own', value)
  }

  protected render() {
    this.root.replaceChildren(
      messageRow(
        {
          author: this.attr('author'),
          text: this.attr('text'),
          time: this.attr('time'),
          own: this.own,
        },
        true,
      ),
    )
  }
}

function typingIndicator() {
  const dots = el('span', 'kc-typing-dots', el('i'), el('i'), el('i'))
  dots.setAttribute('aria-hidden', 'true')
  const status = el('div', 'kc-typing', dots, el('span'))
  status.setAttribute('role', 'status')
  return status
}

export class KcTypingIndicator extends KcElement {
  static styles = styles
  static observedAttributes = ['label']
  private readonly status = typingIndicator()

  protected render() {
    this.status.lastElementChild!.textContent = this.attr('label').trim() || 'Typing…'
    if (!this.status.parentNode) this.root.append(this.status)
  }
}

const presenceLabels = { online: 'Online', away: 'Away', busy: 'Busy', offline: 'Offline' }

export class KcPresence extends KcElement {
  static styles = styles
  static observedAttributes = ['status', 'label']
  static upgradeProperties = ['status']
  private readonly badge = el('span')

  get status(): PresenceStatus {
    const key = this.attr('status')
    return Object.hasOwn(presenceLabels, key) ? (key as PresenceStatus) : 'offline'
  }
  set status(value: PresenceStatus) {
    this.setAttribute('status', value)
  }

  protected render() {
    this.badge.className = 'kc-presence kc-presence--' + this.status
    this.badge.setAttribute('role', 'status')
    this.badge.textContent = this.attr('label').trim() || presenceLabels[this.status]
    if (!this.badge.parentNode) this.root.append(this.badge)
  }
}

abstract class ChatInput extends KcElement {
  static styles = styles
  static observedAttributes = [
    'label',
    'placeholder',
    'send-label',
    'disabled',
    'value',
    'pending',
  ]
  static upgradeProperties = ['disabled', 'value', 'pending']
  private readonly input = el('textarea', 'kc-control')
  private readonly send = iconButton('send', '', 'kc-button kc-icon-button')
  protected readonly composer = el('div', 'kc-composer', this.input, this.send)
  private composing = false

  constructor() {
    super()
    this.input.rows = 1
    this.input.dir = 'auto'
    this.input.oninput = () => {
      if (this.disabled) return
      this.syncSend()
      this.emit('kc-input', this.value)
    }
    this.input.addEventListener('compositionstart', () => (this.composing = true))
    this.input.addEventListener('compositionend', () => (this.composing = false))
    this.input.onblur = () => (this.composing = false)
    this.input.onkeydown = (event) => {
      if (
        event.key !== 'Enter' ||
        event.shiftKey ||
        event.defaultPrevented ||
        event.isComposing ||
        this.composing ||
        event.keyCode === 229
      )
        return
      event.preventDefault()
      if (!event.repeat) this.submit()
    }
    this.send.onclick = () => this.submit()
  }

  get disabled() {
    return this.hasAttribute('disabled')
  }
  set disabled(value: boolean) {
    this.toggleAttribute('disabled', value)
  }
  get pending() {
    return this.hasAttribute('pending')
  }
  set pending(value: boolean) {
    this.toggleAttribute('pending', value)
  }
  get value() {
    return this.input.value
  }
  set value(value: string) {
    if (this.input.value !== value) this.input.value = value ?? ''
    this.syncSend()
  }

  focus(options?: FocusOptions) {
    this.input.focus(options)
  }

  attributeChangedCallback(name: string, before: string | null, after: string | null) {
    if (name === 'value') {
      // During upgrade, a draft set by the app takes precedence over the markup.
      if (!Object.hasOwn(this, 'value')) this.value = after ?? ''
    } else super.attributeChangedCallback(name, before, after)
  }

  private syncSend() {
    this.send.disabled = this.disabled || this.pending || !this.value.trim()
    this.send.setAttribute('aria-busy', String(this.pending))
  }

  private submit() {
    const draft = this.value
    const detail = draft.trim()
    if (!detail || this.disabled || this.pending || this.composing) return
    const accepted = this.dispatchEvent(
      new CustomEvent('kc-send', { detail, bubbles: true, composed: true, cancelable: true }),
    )
    // A listener can reject the draft or replace it with a new one synchronously.
    if (accepted && !this.pending && draft === this.value) this.value = ''
    this.focus({ preventScroll: true })
  }

  protected configure(label: string) {
    this.input.setAttribute('aria-label', label.trim() || 'Message')
    this.input.disabled = this.disabled
    this.input.placeholder = this.attr('placeholder', 'Write a message…')
    this.send.title = this.attr('send-label').trim() || 'Send message'
    this.send.setAttribute('aria-label', this.send.title)
    this.syncSend()
  }
}

export class KcChatComposer extends ChatInput {
  protected render() {
    this.configure(this.attr('label'))
    if (!this.composer.parentNode) this.root.append(this.composer)
  }
}

function sameMessage(a: ChatMessage, b: ChatMessage) {
  return (
    a.text === b.text &&
    a.author === b.author &&
    a.own === b.own &&
    a.time === b.time &&
    a.id === b.id &&
    a.delivery === b.delivery
  )
}

function hasText(value: unknown): value is string {
  return typeof value === 'string' && !!value.trim()
}

export class KcChat extends ChatInput {
  static observedAttributes = [
    'label',
    'placeholder',
    'send-label',
    'disabled',
    'value',
    'pending',
    'input-label',
    'empty-label',
    'typing',
    'typing-label',
  ]
  static upgradeProperties = ['disabled', 'value', 'pending', 'messages', 'typing']
  private readonly heading = el('strong')
  private readonly log = el('div', 'kc-chat-log')
  private readonly empty = el('div', 'kc-chat-empty', icon('wau', 30), el('span'))
  private readonly indicator = typingIndicator()
  private entries: readonly ChatMessage[] = []
  private displayed: readonly ChatMessage[] = []
  private following = true
  private reveal?: ResizeObserver

  constructor() {
    super()
    this.log.setAttribute('role', 'log')
    this.log.setAttribute('aria-labelledby', 'conversation')
    this.log.onscroll = () => this.trackPosition()
    this.heading.id = 'conversation'
    const title = el('div', 'kc-chat-title', icon('songket', 20), this.heading)
    this.root.append(
      el('div', 'kc-chat', title, this.empty, this.log, this.indicator, this.composer),
    )
  }

  connectedCallback() {
    this.reveal?.observe(this.log)
    super.connectedCallback()
  }

  disconnectedCallback() {
    this.reveal?.disconnect()
  }

  private trackPosition() {
    const log = this.log
    if (log.clientHeight)
      this.following = log.scrollHeight - log.clientHeight - log.scrollTop <= 2
  }

  private followLatest() {
    const log = this.log
    if (!this.entries.length) this.following = true
    // A hidden panel has no scroll range. Retry once the log has a layout.
    if (this.following && this.entries.length && !log.clientHeight) {
      if (!this.reveal && typeof ResizeObserver !== 'undefined') {
        this.reveal = new ResizeObserver(() => this.followLatest())
        this.reveal.observe(log)
      }
      return
    }
    this.reveal?.disconnect()
    this.reveal = undefined
    if (this.following) log.scrollTop = log.scrollHeight
  }

  get messages() {
    return this.entries
  }
  set messages(value: readonly ChatMessage[]) {
    const messages: readonly ChatMessage[] = Array.isArray(value) ? value : []
    this.entries = messages
      .filter(
        (item) =>
          typeof item?.author === 'string' &&
          hasText(item.text) &&
          (item.time === undefined || typeof item.time === 'string') &&
          (item.own === undefined || typeof item.own === 'boolean'),
      )
      .map((item) => ({ ...item }))
    this.refresh()
  }
  get typing() {
    return this.hasAttribute('typing')
  }
  set typing(value: boolean) {
    this.toggleAttribute('typing', value)
  }

  protected render() {
    this.configure(this.attr('input-label'))
    for (const retry of this.log.querySelectorAll('button')) {
      retry.disabled = this.disabled || this.pending
    }
    this.heading.textContent = this.attr('label').trim() || 'Conversation'
    this.empty.lastElementChild!.textContent =
      this.attr('empty-label').trim() || 'No messages yet'
    this.empty.hidden = !!this.entries.length
    this.log.tabIndex = this.entries.length ? 0 : -1
    this.indicator.hidden = !this.typing
    const typingLabel = this.typing ? this.attr('typing-label').trim() || 'Typing…' : ''
    if (this.indicator.lastElementChild!.textContent !== typingLabel)
      this.indicator.lastElementChild!.textContent = typingLabel
    if (this.displayed === this.entries) return

    const log = this.log
    if (!this.reveal) this.trackPosition()
    // Keep unchanged rows in the live region so appending announces only the new text.
    for (let i = 0; i < this.entries.length; i++) {
      const message = this.entries[i]
      if (this.displayed[i] && sameMessage(this.displayed[i], message)) continue
      const row = messageRow(message)
      const id = message.id
      if (message.delivery === 'failed' && message.own && hasText(id)) {
        const retry = el('button', 'kc-button kc-button--secondary kc-button--sm', 'Retry')
        retry.type = 'button'
        retry.disabled = this.disabled || this.pending
        retry.setAttribute('aria-label', 'Retry “' + message.text + '”')
        retry.onclick = () => {
          if (this.pending || this.disabled || !retry.isConnected) return
          this.focus({ preventScroll: true })
          this.emit('kc-retry', id)
        }
        row.append(retry)
      }
      if (log.children[i]) log.children[i].replaceWith(row)
      else log.append(row)
    }
    while (log.childElementCount > this.entries.length) log.lastElementChild!.remove()
    this.followLatest()
    this.displayed = this.entries
  }
}

export class KcReactions extends KcElement {
  static styles = styles
  static observedAttributes = ['label', 'disabled']
  static upgradeProperties = ['items', 'disabled']
  private readonly group = el('div', 'kc-reactions')
  private entries: readonly ReactionItem[] = []

  get items() {
    return this.entries
  }
  set items(value: readonly ReactionItem[]) {
    const items: readonly ReactionItem[] = Array.isArray(value) ? value : []
    this.entries = items
      .filter(
        (item) =>
          hasText(item?.value) &&
          hasText(item.emoji) &&
          (item.selected === undefined || typeof item.selected === 'boolean'),
      )
      .map((item) => ({
        ...item,
        label: hasText(item.label) ? item.label : item.emoji,
        count: Number.isSafeInteger(item.count) && item.count > 0 ? item.count : 0,
      }))
    this.refresh()
  }
  get disabled() {
    return this.hasAttribute('disabled')
  }
  set disabled(value: boolean) {
    this.toggleAttribute('disabled', value)
  }

  private toggle(index: number) {
    if (this.disabled || !this.items[index]) return
    const { value, count, selected } = this.items[index]
    const detail: ReactionChange = {
      value,
      selected: !selected,
      count: Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, count + (selected ? -1 : 1))),
    }
    this.items = this.items.map((item, i) => (i === index ? { ...item, ...detail } : item))
    this.emit('kc-change', detail)
  }

  protected render() {
    this.group.setAttribute('role', 'group')
    this.group.setAttribute('aria-label', this.attr('label').trim() || 'Reactions')
    if (!this.group.parentNode) this.root.append(this.group)
    const active = (this.root.activeElement as HTMLElement | null)?.dataset.value
    this.items.forEach(({ value, emoji, count, label, selected }, i) => {
      const button =
        (this.group.children[i] as HTMLButtonElement) ??
        el('button', 'kc-button kc-button--sm kc-button--secondary')
      button.type = 'button'
      button.dataset.value = value
      button.disabled = this.disabled
      button.setAttribute('aria-pressed', String(!!selected))
      button.setAttribute('aria-label', label.trim() + ' ' + count)
      button.replaceChildren(el('span', '', String(emoji)), String(count))
      button.onclick = () => this.toggle(i)
      if (!button.parentNode) this.group.append(button)
      if (active === value && this.root.activeElement !== button) button.focus()
    })
    while (this.group.childElementCount > this.items.length) this.group.lastElementChild!.remove()
  }
}
