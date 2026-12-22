# Using Kencana

## Choose an integration

Use [`@kencana/web`](../web/README.md) for browser custom elements. It works with plain HTML and frontend frameworks that can render custom tags. The [installation guide](../README.md#install-in-a-web-application) shows how to pack and install it and how to keep an existing Vue integration. Use one package per example.

## Choose a theme

Start with Zamrud in Suria (light) or choose another palette with `<kc-theme theme="nila" mode="purnama">` in HTML or `<KcTheme theme="nila" mode="purnama">` in Vue. All components inside the wrapper follow its colors. For a grouped picker, use `collections` and `collectionNames` from `@kencana/web/tokens` or `kencana-vue/tokens`. The [theme guide](themes.md) covers all six collections, the inspiration behind each palette, the mode switch and nested sections.

## Choose a control

Use a button to run an action and an icon button for a compact action with a clear accessible label. A checkbox records an independent choice. A switch changes a setting immediately. For one choice from a short list, use a radio group. A select accommodates a longer list in a small space.

Use a single source of truth for each value. Checkbox and switch models are booleans. Select, radio group, text field and textarea models are strings.

### Web Components

After registration, set options through a property and handle `kc-change`. Setting `name` lets the browser include the field in `FormData`. Setting `value` in the markup gives the field a reset default.

```html
<kc-select label="Workshop" name="workshop" value="wau"></kc-select>
<output></output>
<script type="module">
  const workshop = document.querySelector('kc-select')
  const result = document.querySelector('output')
  workshop.options = [
    { value: 'wau', label: 'Wau making' },
    { value: 'batik', label: 'Batik painting' },
  ]
  result.value = workshop.value
  workshop.addEventListener('kc-change', (event) => {
    result.value = event.detail
  })
</script>
```

See the [web guide](../web/README.md) for a complete form and dialog, React JSX, Angular templates, Svelte events and a table of element properties.

### Vue controls

Use `kencana-vue` for Vue components, including server-rendered views. Import `kencana-vue/css` once in the app entry file.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { KcButton, KcDialog, KcSelect, KcSwitch, KcTextField } from 'kencana-vue'

const name = ref('')
const workshop = ref('wau')
const reminders = ref(true)
const open = ref(false)
const workshops = [
  { value: 'wau', label: 'Wau making' },
  { value: 'batik', label: 'Batik painting' },
]
</script>

<template>
  <form @submit.prevent="open = true">
    <KcTextField v-model="name" label="Name" required />
    <KcSelect v-model="workshop" label="Workshop" :options="workshops" />
    <KcSwitch v-model="reminders" label="Reminders" />
    <KcButton type="submit" :disabled="!name.trim()">Review</KcButton>
  </form>
  <KcDialog v-model="open" title="Workshop details">
    {{ name }} · {{ workshops.find((item) => item.value === workshop)?.label }}
    <template #footer>
      <KcButton @click="open = false">Close</KcButton>
    </template>
  </KcDialog>
</template>
```

Keep native labels visible. Pass help text in `hint` and validation feedback in `error`. The controls generate SSR-safe IDs. If you supply your own IDs, make each unique. The dialog uses the browser’s modal dialog API for keyboard focus and Escape.

## Show feedback

Use a badge for a state and include its text. Use a progress bar for a known percentage. During indeterminate work, provide a spinner with a label or a nearby status message. Place an alert beside the affected task. Reserve `urgent` for interruptions that require immediate attention. A dismissible alert emits `kc-dismiss` on the web or `dismiss` in Vue. The parent controls its visibility.

## Present data

On the web, give `kc-data-table` a `caption` and assign `.columns` and `.rows`. To customize one cell, place an element with `slot="cell-name-7"` inside the table for column `name` and row ID `7`. Listen to `kc-change` for the sort order.

In Vue, `KcDataTable` takes a caption, columns and rows. Give each row a unique `id` or set `rowKey`. Set `sortable: true` per column. Selecting the same heading cycles through ascending, descending and original order. Missing values remain last. Use `#cell-name` to render the field named `name`. A cell slot receives the row, column and value.

Sorting applies to the rows supplied. For paginated data, sort the full collection before slicing it, or request sorted pages from the server. Disable local column sorting when the server owns the order. `KcPagination` uses a one-based page number.

## Navigate and decorate

Use tabs to switch between views of a subject. Use an accordion to expand a short answer. Each item’s unique `value` names its panel slot. Tabs support the arrow keys, Home and End. The accordion allows one expanded item and uses an empty string to collapse all.

Icons inherit the text color. Unlabelled icons are decorative. Use the `label` prop for meaningful standalone symbols. The library includes eight Malaysian motifs called `wau`, `bunga`, `songket`, `ketupat`, `gasing`, `perahu`, `padi` and `pelita`.
