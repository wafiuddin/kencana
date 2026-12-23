<script setup lang="ts">
import { onMounted, onUnmounted, ref, useTemplateRef } from 'vue'
import { defineChat, type ChatMessage } from '../../web/plus'

const host = useTemplateRef<HTMLElement>('host')
const failNext = ref(true)
const arriving = ref(false)
const messages: ChatMessage[] = [
  { author: 'Ayu', time: '09:10', text: 'Selamat pagi! Are you joining us on Saturday?' },
  { author: 'You', time: '09:11', text: 'Yes, I’m bringing my sister.', own: true },
  { author: 'Ayu', time: '09:12', text: 'I’ll set up two looms by the window.' },
  { author: 'You', time: '09:14', text: 'Can we pick our threads?', own: true },
  { author: 'Ayu', time: '09:15', text: 'Of course. We have indigo, turmeric and rose.' },
  { author: 'You', time: '09:16', text: 'Indigo for me, please.', own: true },
  { author: 'Ayu', time: '09:17', text: 'What colour would your sister like?' },
]

let chat: HTMLElementTagNameMap['kc-chat']
let nextId = 1
let outgoing: number | undefined
let incoming: number | undefined

// The demo owns its transport. Replace the timer with a request using the same ID on retries.
function deliver(text: string, id: string) {
  if (chat.pending) return
  const draft = chat.value
  const fail = failNext.value
  failNext.value = false
  chat.pending = true
  const pending: ChatMessage = { id, author: 'You', own: true, text, delivery: 'pending' }
  chat.messages = chat.messages.some((item) => item.id === id)
    ? chat.messages.map((item) => (item.id === id ? pending : item))
    : [...chat.messages, pending]
  outgoing = window.setTimeout(() => {
    // Read the current log so arrivals during the request are retained.
    chat.messages = chat.messages.map((item) =>
      item.id === id ? { ...item, delivery: fail ? 'failed' : 'sent' } : item,
    )
    if (!fail && draft.trim() === text && chat.value === draft) chat.value = ''
    chat.pending = false
  }, 1200)
}

function receive() {
  arriving.value = true
  chat.typing = true
  incoming = window.setTimeout(() => {
    chat.messages = [
      ...chat.messages,
      { author: 'Ayu', text: 'I’ll have the gold thread ready too.' },
    ]
    chat.typing = false
    arriving.value = false
  }, 1600)
}

onMounted(() => {
  defineChat()
  chat = document.createElement('kc-chat')
  chat.setAttribute('label', 'Songket workshop')
  chat.setAttribute('input-label', 'Reply to Ayu')
  chat.setAttribute('typing-label', 'Ayu is typing…')
  chat.messages = messages
  chat.addEventListener('kc-send', (event) => {
    event.preventDefault()
    const text = (event as CustomEvent<string>).detail
    const retry = chat.messages.find((item) => item.delivery === 'failed' && item.text === text)
    deliver(text, retry?.id ?? 'reply-' + nextId++)
  })
  chat.addEventListener('kc-retry', (event) => {
    const id = (event as CustomEvent<string>).detail
    const failed = chat.messages.find((item) => item.id === id && item.delivery === 'failed')
    if (failed) deliver(failed.text, id)
  })
  host.value!.append(chat)
})
onUnmounted(() => {
  window.clearTimeout(outgoing)
  window.clearTimeout(incoming)
})
</script>

<template>
  <section class="conversation">
    <h2 class="kc-title">A reply to Ayu</h2>
    <p>
      The first send fails so you can try again. Schedule a reply from Ayu, then scroll up to read
      an older message. This demo keeps the conversation in your browser.
    </p>
    <div class="controls">
      <label><input v-model="failNext" type="checkbox" /> Fail next send</label>
      <button
        type="button"
        class="kc-button kc-button--secondary"
        :disabled="arriving"
        @click="receive"
      >
        {{ arriving ? 'Waiting for Ayu…' : 'Schedule a reply' }}
      </button>
    </div>
    <div ref="host"></div>
  </section>
</template>

<style scoped>
.conversation {
  max-width: 35rem;
  margin-inline: auto;
  overflow-wrap: anywhere;
}
.controls,
label {
  display: flex;
  align-items: center;
  gap: var(--kc-space-2);
}
.controls {
  flex-wrap: wrap;
  justify-content: space-between;
  margin-block-end: 1rem;
}
p {
  color: var(--kc-muted);
}
input {
  accent-color: var(--kc-brand);
  width: 1.15rem;
  height: 1.15rem;
}
</style>
