<script setup lang="ts">
import { computed, ref } from 'vue'
import { KcIcon } from '../../components'
import type { Mode } from '../../composables/generated/tokens'
import { examples, type Example } from './examples'
import BilingualBooking from './BilingualBooking.vue'
import ServerBookings from './ServerBookings.vue'
import LiveChart from './LiveChart.vue'
import LiveConversation from './LiveConversation.vue'
import CodeBlock from './CodeBlock.vue'
import '../../assets/css/kebun.css'

const props = defineProps<{ example: Example; mode: Mode }>()
defineEmits<{ select: [key: Example] }>()
const garden = { ros: 'Ros', melur: 'Melur', pudina: 'Pudina' }
const flower = ref<keyof typeof garden>('ros')
const snippets = computed(() => ({
  booking: `<kc-date-picker lang="ms" label="Tarikh lawatan"
  trigger-label="Pilih tarikh untuk {label}"
  previous-month-label="Bulan sebelumnya"
  next-month-label="Bulan seterusnya"
  today-label="Hari ini" cancel-label="Batal"
  clear-label="Kosongkan"></kc-date-picker>`,
  dashboard: `// The application provides fetchPage and handles loading and errors.
table.server = true
let ticket = 0
async function refresh(page) {
  const current = ++ticket
  const result = await fetchPage({ page, sort: table.sort, query: search.value })
  if (current !== ticket) return
  table.rows = result.rows
  pager.pages = result.pages
  pager.value = page
}
table.addEventListener('kc-change', () => refresh(1))
search.addEventListener('input', () => refresh(1))
pager.addEventListener('kc-change', event => refresh(event.detail))
refresh(1)`,
  chart: `import { defineLineChart } from '@kaikid/kencana/plus'
defineLineChart()
const chart = document.querySelector('kc-line-chart')
chart.setAttribute('label', 'Daily change in bookings')
chart.setAttribute('unit', 'seats')
chart.series = [
  { label: 'Batik', items: [
    { label: 'Mon', value: 5 }, { label: 'Tue', value: -3 }, { label: 'Wed', value: null }
  ] },
  { label: 'Weaving', items: [
    { label: 'Mon', value: -2 }, { label: 'Tue', value: 4 }, { label: 'Wed', value: 1 }
  ] }
]`,
  chat: `import { defineChat } from '@kaikid/kencana/plus'
defineChat()
const chat = document.querySelector('kc-chat')
chat.messages = [{
  id: 'reply-1', author: 'You', own: true,
  text: 'Please keep two seats.', delivery: 'failed'
}]
// Pass the same ID to your application's delivery function.
chat.addEventListener('kc-retry', event => deliver(event.detail))`,
  kebun: `import '@kaikid/kencana/css/core.css'
import '@kaikid/kencana/css/kebun.css'
import '@kaikid/kencana/css/rumi.css'
import '@kaikid/kencana/css/jawi.css'

const invitation = document.querySelector('.invitation')
invitation.dataset.kcTheme = '${flower.value}'
invitation.dataset.kcMode = '${props.mode}'`,
}))
</script>
<template>
  <section class="examples">
    <h1 class="kc-title">Workshop examples</h1>
    <div class="layout">
      <nav aria-label="Workshop examples">
        <button
          v-for="(item, key) in examples"
          :key="key"
          type="button"
          :aria-current="example === key ? 'page' : undefined"
          @click="$emit('select', key)"
        >
          <KcIcon :name="item.icon" :size="22" />{{ item.name }}
        </button>
      </nav>
      <div class="stage" :key="example">
        <BilingualBooking v-if="example === 'booking'" />
        <template v-else-if="example === 'dashboard'">
          <h2 class="kc-title">Workshop bookings</h2>
          <p>
            Search across all pages or sort by available seats. Choose rows on two pages, then
            simulate a failed request and retry. The sample service runs in your browser.
          </p>
          <ServerBookings />
        </template>
        <LiveChart v-else-if="example === 'chart'" />
        <LiveConversation v-else-if="example === 'chat'" />
        <template v-else>
          <h2 class="kc-title">The Kebun collection</h2>
          <p>
            Choose a garden palette for the invitation. Switch between Suria and Purnama at the
            top of the page to see the same colors after dark.
          </p>
          <div class="swatches" role="group" aria-label="Garden palettes">
            <button
              v-for="(name, key) in garden"
              :key="key"
              :data-kc-theme="key"
              :data-kc-mode="mode"
              type="button"
              :aria-pressed="flower === key"
              @click="flower = key"
            >
              <KcIcon :name="flower === key ? 'check' : 'bunga'" :size="18" />{{ name }}
            </button>
          </div>
          <article class="invitation" :data-kc-theme="flower" :data-kc-mode="mode">
            <div class="garland" aria-hidden="true">
              <KcIcon name="padi" :size="28" /><KcIcon name="bunga" :size="42" /><KcIcon
                name="padi"
                :size="28"
              />
            </div>
            <span>Rumah Seni · Ipoh</span>
            <h3 class="kc-title">Batik in bloom</h3>
            <bdi class="kc-title" lang="ms-Arab" dir="rtl">کنچان</bdi>
            <strong>Saturday · 10 am</strong>
          </article>
        </template>
        <details>
          <summary>
            View
            {{
              example === 'booking'
                ? 'date picker labels'
                : example === 'dashboard'
                  ? 'server request pattern'
                  : example === 'kebun'
                    ? 'theme imports'
                    : 'setup code'
            }}
          </summary>
          <CodeBlock :code="snippets[example]" />
        </details>
      </div>
    </div>
  </section>
</template>
<style scoped>
.examples {
  padding-block: clamp(1.75rem, 4vw, 4rem);
  max-width: 68rem;
  margin: auto;
}
.layout {
  display: grid;
  grid-template-columns: 14rem minmax(0, 1fr);
  gap: clamp(1.25rem, 4vw, 4rem);
  margin-block-start: 2rem;
  align-items: start;
}
nav {
  display: grid;
  gap: 0.3rem;
  border-block: 1px solid var(--kc-line);
  padding-block: 0.65rem;
}
button {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  font: 600 0.95rem/1.4 var(--kc-font);
  padding: 0.75rem;
  color: var(--kc-ink);
  text-align: start;
  border: 1px solid transparent;
  border-radius: var(--kc-radius);
  background: none;
  cursor: pointer;
  min-width: 0;
  overflow-wrap: anywhere;
}
button svg {
  flex: none;
  color: var(--kc-brand);
}
button[aria-current],
button:hover {
  color: var(--kc-brand);
  background: var(--kc-tint);
}
button[aria-current] {
  border-inline-start: 0.23rem solid var(--kc-gold);
  border-start-start-radius: 0;
  border-end-start-radius: 0;
}
:is(button, summary):focus-visible {
  outline: 3px solid var(--kc-focus);
  outline-offset: 2px;
}
.stage {
  min-width: 0;
}
.stage > p {
  color: var(--kc-muted);
  max-width: 62ch;
  margin: 0.75rem 0 1.5rem;
}
details {
  margin-top: 1.5rem;
  border-block-start: 1px solid var(--kc-line);
}
summary {
  cursor: pointer;
  color: var(--kc-brand);
  font-weight: 650;
  padding-block: 1rem;
}
.swatches,
.garland {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
  align-items: center;
}
.swatches button {
  background: var(--kc-paper);
  color: var(--kc-brand);
  border-color: var(--kc-line);
}
.swatches [aria-pressed='true'] {
  background: var(--kc-tint);
  border-color: currentColor;
}
.invitation {
  margin-top: 1rem;
  display: grid;
  justify-items: center;
  gap: 0.75rem;
  padding: clamp(1.5rem, 4vw, 3rem) 1rem;
  text-align: center;
  color: var(--kc-brand);
  background: var(--kc-paper);
  border: double 0.35rem var(--kc-gold);
  border-radius: 3rem var(--kc-radius);
  font-family: var(--kc-font);
}
.invitation span {
  font-size: 0.8125rem;
  text-transform: uppercase;
  letter-spacing: 0.09em;
}
.invitation strong {
  color: var(--kc-ink);
}
.garland {
  color: var(--kc-gold-ink);
}
.garland svg:last-child {
  transform: scaleX(-1);
}
@container showcase (max-width:55rem) {
  .layout {
    grid-template-columns: minmax(0, 1fr);
    margin-top: 1rem;
  }
  nav {
    display: flex;
    flex-wrap: wrap;
  }
  nav button {
    font-size: 0.875rem;
    padding: 0.6rem 0.5rem;
    gap: 0.35rem;
  }
}
</style>
