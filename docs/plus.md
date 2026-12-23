# Charts, graphs and conversations

[Kencana 1.1.0](releases/v1.1.0.md) introduced 18 optional elements and 119 icons through `@kaikid/kencana/plus`. They ship in the same npm package as the core elements. [Version 1.2.0](releases/v1.2.0.md) adds line comparisons and chat delivery states. Run `npm ls @kaikid/kencana` to check your version and `npm install @kaikid/kencana@1.2.0` to use all the examples below. For 0.x, review the [migration guide](migration.md) first.

Try the [chart](https://wafiuddin.github.io/kencana/?theme=kopi&mode=purnama#components/kc-line-chart), [graph](https://wafiuddin.github.io/kencana/#components/kc-graph) or [conversation](https://wafiuddin.github.io/kencana/?theme=pelita#components/kc-chat) in the playground.

## Register what you use

For a page with a line chart and a conversation, call the two registration functions in your browser entry file.

```js
import '@kaikid/kencana/css'
import { defineChat, defineLineChart } from '@kaikid/kencana/plus'

defineLineChart()
defineChat()
```

Each registration works on its own. For instance, `defineChat()` provides the conversation log, typing indicator and composer inside `kc-chat`. Register `kc-chat-composer` separately only when you want a standalone input.

To try every example below, register all 18 additions and the [core components](usage.md) together. Run the setup before mounting your app. The first call installs the extra icons before either set of elements renders.

```js
import '@kaikid/kencana/css'
import { defineKencana } from '@kaikid/kencana'
import { defineKencanaPlus } from '@kaikid/kencana/plus'

defineKencanaPlus()
defineKencana()
```

Importing a module alone leaves the browser registry unchanged. Inspect `plusTagNames` for the optional tags. TypeScript consumers can import `KencanaPlusTag`, `KencanaPlusElements` and the data types below from the same entry point.

For [React 19 with TypeScript](usage.md#react-19), import `@kaikid/kencana/react` to enable JSX declarations for both sets of elements. Keep optional registrations such as `defineGraph` in `@kaikid/kencana/plus`.

## Show a trend

Use a line to show how many places were booked each day. Place the following markup in the page, then assign the data after the elements are available.

```html
<kc-line-chart label="Daily bookings" unit="seats"></kc-line-chart>
<kc-gauge label="Saturday capacity" value="18" max="24" unit="seats"></kc-gauge>
```

```js
const bookings = document.querySelector('kc-line-chart')
bookings.items = [
  { label: 'Monday', value: 8 },
  { label: 'Tuesday', value: 14 },
  { label: 'Wednesday', value: 11 },
]
bookings.items = [...bookings.items, { label: 'Thursday', value: 18 }]
```

Assign arrays as JavaScript properties. Replace the array to refresh a chart. Each `ChartItem` needs a nonempty `label` and a finite numeric `value`. The charts below accept `label`, `unit` and `tone`. Choose `brand` (the default), `neutral`, `good`, `caution` or `danger`.

| Element            | Individual registration | Data and reading                                                                                                                     |
| ------------------ | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `kc-line-chart`    | `defineLineChart()`     | Set `.items` in display order. Open **View data** for the exact values.                                                              |
| `kc-area-chart`    | `defineAreaChart()`     | Set `.items` in display order. The fill extends to zero.                                                                             |
| `kc-sparkline`     | `defineSparkline()`     | Set `.items` for a compact trend with the latest value.                                                                              |
| `kc-scatter-chart` | `defineScatterChart()`  | Each `ScatterChartItem` adds a numeric `x`. Use `x-unit` for the horizontal axis and `unit` for the vertical axis.                   |
| `kc-pie-chart`     | `definePieChart()`      | Set `.items` to nonnegative amounts. The legend shows each value.                                                                    |
| `kc-donut-chart`   | `defineDonutChart()`    | Same input as a pie chart, drawn as a ring.                                                                                          |
| `kc-gauge`         | `defineGauge()`         | Set numeric `value`, `min` and `max` as attributes or properties. The default range is 0 to 100. The reading stays within the range. |

## Compare live readings

In the [live comparison](https://wafiuddin.github.io/kencana/#examples/chart), start the updates, hide a workshop and add Wednesday’s missing count. Comparing multiple series requires Kencana 1.2.0 or later.

Use `defineLineChart()` for both single and comparison charts. Set `.series` to an array of `ChartSeries` with distinct labels. The following example compares two workshops on the same scale. A negative value means cancellations exceeded new bookings.

```html
<kc-line-chart label="Daily change in bookings" unit="seats"></kc-line-chart>
```

```js
const chart = document.querySelector('kc-line-chart')
chart.series = [
  {
    label: 'Batik',
    items: [
      { label: 'Tuesday', value: -3 },
      { label: 'Wednesday', value: null },
      { label: 'Thursday', value: 2 },
    ],
  },
  {
    label: 'Weaving',
    items: [
      { label: 'Tuesday', value: 4 },
      { label: 'Wednesday', value: 2 },
      { label: 'Thursday', value: -2 },
    ],
  },
]

// Replace the array when a late reading arrives.
chart.series = chart.series.map((line) =>
  line.label === 'Batik'
    ? {
        ...line,
        items: line.items.map((item) =>
          item.label === 'Wednesday' ? { ...item, value: -2 } : item,
        ),
      }
    : line,
)
```

The chart matches samples by label in first-seen order. Use a unique label for each observation within a line. Set `value: null` to reserve a missing reading’s place. Missing or nonfinite samples leave gaps. A zero remains a plotted value.

Press Tab to reach each legend button, then Enter or Space to hide or show that line. Circles and diamonds distinguish the lines alongside solid and dashed strokes. The scale stays fixed when visibility changes. **View data** lists both series with units and identifies each missing reading. Replacing `.series` preserves the open table and hidden lines by name. Set `.series = []` to return to the single `.items` chart.

## Explore connections

Use `defineGraph()` for a network of related items. Give each `GraphNode` a unique string `value` and a visible `label`. Supply each connection in the `links` array at either end. Links work in both directions.

```html
<kc-graph label="Workshops and instructors"></kc-graph> <output id="selection"></output>
```

```js
const graph = document.querySelector('kc-graph')
graph.items = [
  { value: 'batik', label: 'Batik', links: ['ayu', 'mei'] },
  { value: 'ayu', label: 'Ayu' },
  { value: 'weaving', label: 'Weaving', links: ['mei'] },
  { value: 'mei', label: 'Mei' },
]
graph.addEventListener('kc-change', (event) => {
  const node = graph.items.find((item) => item.value === event.detail)
  document.querySelector('#selection').textContent = node?.label ?? 'Selection cleared'
})
```

Activate a node with a click, Enter or Space to highlight its neighbors. Activating it again clears the selection. The `kc-change` event carries the selected key or an empty string. Set `graph.value` to select a node from your app. Open **Connections** for a text list of neighbors.

## Start a conversation

The app owns the conversation history and handles delivery. This example keeps everything on the page. Each `ChatMessage` has `author` and `text`. Add `own: true` to align the reader's messages on the opposite side. Supply `time` as a display string in the reader's locale.

```html
<kc-chat label="Batik workshop" input-label="Reply" placeholder="Write a reply…"></kc-chat>
```

```js
const chat = document.querySelector('kc-chat')
chat.messages = [{ author: 'Ayu', text: 'Can you bring the cloth?', time: '08:35' }]
chat.addEventListener('kc-send', (event) => {
  chat.messages = [...chat.messages, { author: 'You', text: event.detail, own: true }]
})
```

Enter sends a nonempty message. Shift+Enter inserts a line break. The composer waits for an active input method to finish. Both the chat and standalone composer emit `kc-input` with the draft and `kc-send` with trimmed text. Call `event.preventDefault()` during `kc-send` to keep the draft. This is useful when validation fails or while you wait for a server. A successful send clears the draft. New messages follow the end of the log unless the reader has scrolled up.

| Element               | Individual registration   | Attributes and properties                                                                                                                                        |
| --------------------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `kc-chat`             | `defineChat()`            | Assign `.messages` and use `label`, `empty-label`, `typing`, `typing-label` and `input-label`. Also accepts `value`, `placeholder`, `send-label` and `disabled`. |
| `kc-chat-message`     | `defineChatMessage()`     | Use `author`, `time`, `own` and `text`. Content in the default slot takes precedence over `text`.                                                                |
| `kc-chat-composer`    | `defineChatComposer()`    | Use `label`, `placeholder`, `send-label` and `disabled`. Read or set the draft through `.value`.                                                                 |
| `kc-typing-indicator` | `defineTypingIndicator()` | Change the visible status with `label`. Hide the element when the person stops typing.                                                                           |
| `kc-presence`         | `definePresence()`        | Set `status` to `online`, `away`, `busy` or `offline` (the default). Override the status text with `label`.                                                      |
| `kc-reactions`        | `defineReactions()`       | Assign `.items` and use `label` and `disabled`. Each toggle emits `kc-change` with a `ReactionChange`.                                                           |

## Retry a failed message

Try [chat delivery](https://wafiuddin.github.io/kencana/#examples/chat) with Kencana 1.2.0 or later. The example simulates a failed first send in your browser. Send a reply, try **Retry** and edit the draft while delivery is pending. Select **Schedule a reply** and scroll to an earlier message to see how the log handles delayed arrivals.

Use `defineChat()` for the conversation. The app supplies a stable `ChatMessage.id` and sets `delivery` to `'pending'`, `'failed'` or `'sent'`. An outgoing message with `own: true`, a nonempty ID and failed delivery shows a **Retry** button. Its `kc-retry` event carries the ID in `event.detail`. Messages without delivery metadata keep their original appearance.

Set `.pending` on `kc-chat` or `kc-chat-composer` to prevent a second send while keeping the draft editable. The example below replaces the earlier `kc-send` handler. Pass your own asynchronous delivery function to `connect`. It should accept the message ID and text, resolve on success and reject on failure. Use the same ID on the server to prevent a retry from delivering the same reply twice.

```js
function connect(chat, send) {
  async function deliver(id, text) {
    if (chat.pending) return
    const draft = chat.value
    chat.pending = true
    const message = { id, author: 'You', own: true, text, delivery: 'pending' }
    const update = (delivery) => {
      chat.messages = chat.messages.map((item) => (item.id === id ? { ...item, delivery } : item))
    }
    if (chat.messages.some((item) => item.id === id)) update('pending')
    else chat.messages = [...chat.messages, message]
    try {
      await send(id, text)
      update('sent')
      if (draft.trim() === text && chat.value === draft) chat.value = ''
    } catch {
      update('failed')
    } finally {
      chat.pending = false
    }
  }
  chat.addEventListener('kc-send', (event) => {
    event.preventDefault()
    const text = event.detail
    const retry = chat.messages.find(
      (item) => item.own && item.delivery === 'failed' && item.text === text,
    )
    deliver(retry?.id ?? crypto.randomUUID(), text)
  })
  chat.addEventListener('kc-retry', (event) => {
    const failed = chat.messages.find(
      (item) => item.id === event.detail && item.delivery === 'failed',
    )
    if (failed) deliver(failed.id, failed.text)
  })
}
```

Each completion reads the latest `.messages`, so a reply that arrived during a send stays in the log. A failure keeps the draft. Success clears it only when the draft still matches the submitted text.

## Collect reactions

For a standalone reaction group, give each `ReactionItem` a stable key, an accessible name and a count that includes the current user's reaction when selected.

```html
<kc-reactions label="Reactions to Ayu’s message"></kc-reactions>
```

```js
const reactions = document.querySelector('kc-reactions')
reactions.items = [
  { value: 'like', emoji: '👍', label: 'Like', count: 3 },
  { value: 'thanks', emoji: '🙏', label: 'Thanks', count: 1, selected: true },
]
reactions.addEventListener('kc-change', (event) => {
  const { value, count, selected } = event.detail
  console.log(value, count, selected)
})
```

## Present a summary or a search result

```html
<kc-stat label="Seats booked" value="18 of 24" change="+4 today" tone="good"></kc-stat>
<kc-highlight text="Batik workshop" query="batik"></kc-highlight>
<kc-empty-state label="No more dates" icon="teratai">
  <a href="#workshops">Browse workshops</a>
</kc-empty-state>
<kc-code-block
  language="HTML"
  code='&lt;kc-stat label="Seats" value="18"&gt;&lt;/kc-stat&gt;'
></kc-code-block>
```

| Element          | Individual registration | Attributes and behavior                                                                                                                                                                              |
| ---------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `kc-stat`        | `defineStat()`          | Supply `label`, a formatted `value`, optional `change` text and a `tone` as for charts.                                                                                                              |
| `kc-highlight`   | `defineHighlight()`     | Highlights every literal occurrence of `query` in `text`, ignoring case.                                                                                                                             |
| `kc-empty-state` | `defineEmptyState()`    | Supply `label`, `description` and `icon`. Put the next action in the default slot.                                                                                                                   |
| `kc-code-block`  | `defineCodeBlock()`     | Set `.code` for multiline text and `language` for the heading. Translate `copy-label`, `copied-label` and `error-label`. If clipboard access fails, the control selects the text for manual copying. |

## Add more icons

The 61 core icons and 119 entries in `extraIcons` give you [180 icons](https://wafiuddin.github.io/kencana/#icons) in total. The `extraMotifs` list names 10 of the 119 additions, including `teratai`, `enggang` and `kelarai`. Use the `ExtraIconName` type for extra keys or `KencanaIconName` for the complete set.

When registering individual components, call `defineExtraIcons()` **before** defining components that render those icons. `defineKencanaPlus()` already performs this step. You can also use the extra paths with a single core element.

```js
import { defineIcon } from '@kaikid/kencana'
import { defineExtraIcons } from '@kaikid/kencana/plus'

defineExtraIcons()
defineIcon()
```

```html
<kc-icon name="enggang" size="32" label="Hornbill"></kc-icon>
```
