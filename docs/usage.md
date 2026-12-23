# Using Kencana

Kencana 1.2.0 provides 64 core custom elements and [18 optional elements](plus.md), for a total of 82. The package includes [51 core themes](themes.md), [three optional Kebun palettes](themes.md#optional-kebun-collection), Rumi and Jawi typefaces, 180 icons and design tokens. It has no runtime dependencies or framework peers.

If you use a coding assistant, the optional [use-kencana skill](agents.md) provides setup instructions and examples for Claude Code, Cursor, GitHub Copilot, Codex and other agents.

Upgrading an existing application? Read the [1.2.0 release notes](releases/v1.2.0.md) for the additions and upgrade steps. If you are moving from 0.x, start with the [1.0 migration guide](migration.md) for compatibility, public entry points and checks to run against your app.

## Explore the playground

Open [Components](https://wafiuddin.github.io/kencana/#components) and search by name, tag, family or a phrase describing what the control does. Try `Tree view`, `kc-tree-view` or `nested collections`. Open a guide to try the control and inspect its code. Share the standalone link, such as [`#components/kc-tree-view`](https://wafiuddin.github.io/kencana/#components/kc-tree-view).

There are 46 guides with two live examples each. Compare the expanded and collapsed tree, or switch the [bar chart](https://wafiuddin.github.io/kencana/#components/kc-bar-chart) from total bookings to gains and losses. Change the theme and switch between Suria and Purnama to check the result.

The playground and npm package can update separately. Run `npm ls @kaikid/kencana` in the app to check the installed version. Read `tagNames` and `themeNames` from `@kaikid/kencana` for the core tags and palettes. Version 1.0.0 includes 32 elements and 27 themes.

### Optional elements in 1.1.0

Try the [line chart](https://wafiuddin.github.io/kencana/?theme=kopi&mode=purnama#components/kc-line-chart), [relationship graph](https://wafiuddin.github.io/kencana/#components/kc-graph) and [chat](https://wafiuddin.github.io/kencana/?theme=pelita#components/kc-chat). Each guide includes a registration you can copy. Chat replies stay on the page until reset. Connect `kc-send` to your app for delivery.

Version 1.1.0 introduced `@kaikid/kencana/plus`. Read its `plusTagNames` for the optional tags. To use the whole catalogue, call `defineKencanaPlus()` before `defineKencana()`. The [optional component guide](plus.md) shows how to register individual additions and install extra icons.

### Workshop examples in 1.2.0

Open [Examples](https://wafiuddin.github.io/kencana/#examples) to switch languages during a booking, sort and filter a dashboard, compare two chart series, retry a failed message or preview the Kebun palettes. The dashboard and chat simulate requests in your browser. Each example has a shareable link and sample code.

## Start with HTML

Install the version used in this guide.

```sh
npm install @kaikid/kencana@1.2.0
```

In a browser entry file processed by a bundler such as Vite, load the CSS once and register the elements before mounting your application.

```js
import '@kaikid/kencana/css'
import { defineKencana } from '@kaikid/kencana'

defineKencana()
```

Place the following markup in the page. `kc-theme` sets the palette for this section. See the [theme guide](themes.md) for the six collections, the inspiration behind each palette and how to switch modes.

```html
<kc-theme theme="nila" mode="purnama">
  <form id="booking">
    <kc-text-field label="Name" name="name" required></kc-text-field>
    <kc-select label="Workshop" name="workshop" value="wau"></kc-select>
    <kc-button type="submit" icon="wau">Review</kc-button>
  </form>
  <kc-dialog title="Your booking"></kc-dialog>
</kc-theme>
```

In the same entry file, assign the choices and handle submission after the markup is available.

```js
const form = document.querySelector('#booking')
const dialog = document.querySelector('kc-dialog')
const workshop = document.querySelector('kc-select')
workshop.options = [
  { label: 'Kite making', value: 'wau' },
  { label: 'Batik painting', value: 'batik' },
]

form.addEventListener('submit', (event) => {
  event.preventDefault()
  const data = new FormData(form)
  const choice = workshop.options.find((item) => item.value === data.get('workshop'))
  if (!choice) return
  dialog.textContent = data.get('name') + ' · ' + choice.label
  dialog.showModal()
})
```

Without a bundler, serve the contents of `node_modules/@kaikid/kencana/dist/` under a public path such as `/kencana/`. Link `/kencana/kencana.css` and use `import { defineKencana } from '/kencana/index.js'` in a module script. Keep the sibling JavaScript files together. Always use closing tags for custom elements in HTML.

## Choose a control

Use a button to run an action and an icon button for a compact action with a clear accessible label. A checkbox records an independent choice. A switch changes a setting immediately. For one choice from a short list, use a radio group. A select accommodates a longer list in a small space.

Listen for `kc-change` to react to an edit before submission. Single selects, autocomplete, single dates, times, radio groups, number fields, sliders, ratings, text fields and textareas report strings. Multi-select and transfer list report arrays of IDs. Date range reports a pair of dates. File upload reports an array of files. Use a multipart form or send the FormData directly to upload the bytes. Switches, checkboxes and toggle buttons report booleans. Assign the corresponding property to update a field from your app.

```js
workshop.addEventListener('kc-change', (event) => {
  const choice = workshop.options.find((item) => item.value === event.detail)
  dialog.title = choice ? 'Review ' + choice.label : 'Your booking'
})
```

## Plan a visit

The following example uses four core controls introduced in 1.1.0. Call `defineKencana()` or register `defineMultiSelect()`, `defineNumberField()`, `defineDateRange()` and `defineTimePicker()` alongside `defineButton()`.

```html
<form id="visit">
  <kc-multi-select name="workshop" label="Workshops" required></kc-multi-select>
  <kc-date-range
    label="Visit dates"
    start-name="arrival"
    end-name="departure"
    required
  ></kc-date-range>
  <kc-time-picker
    label="Arrival time"
    name="time"
    value="10:30"
    min="09:00"
    max="17:00"
    minute-step="15"
    required
  ></kc-time-picker>
  <kc-number-field
    name="guests"
    label="Guests"
    min="1"
    max="8"
    value="2"
    required
  ></kc-number-field>
  <kc-button type="submit">Review</kc-button>
  <kc-button type="reset" variant="ghost">Reset</kc-button>
  <output></output>
</form>
```

```js
const visit = document.querySelector('#visit')
const workshops = visit.querySelector('kc-multi-select')
workshops.options = [
  { label: 'Pandan weaving', value: 'pandan' },
  { label: 'Wau making (full)', value: 'wau', disabled: true },
  { label: 'Batik painting', value: 'batik' },
]
workshops.defaultValue = ['pandan']
visit.addEventListener('submit', (event) => {
  event.preventDefault()
  const data = new FormData(visit)
  const classes = data.getAll('workshop').join(', ')
  visit.querySelector('output').value =
    `${classes} · ${data.get('guests')} guests · ${data.get('arrival')} at ${data.get('time')} to ${data.get('departure')}`
})
```

Type to filter the list. Up and Down move the highlight and skip disabled options. Enter toggles the highlighted option. Escape closes the list. With an empty search, Backspace removes the last choice. Each selected item also has a removal button. Only selected IDs count toward `required`. Use `.value` for current IDs and `.defaultValue` for form reset. Replacing options drops unavailable selections. Assign new arrays instead of editing existing ones.

Keep a number field’s value as a string while editing. Check for `''` before converting, since `Number('')` returns zero. The native input checks `min`, `max` and `step`. Setting `step="any"` permits arbitrary precision and disables the step buttons.

The range submits each named endpoint as a calendar string. A blank optional endpoint submits `''`. The end can equal the start. An earlier end stays visible and fails validation. Setting `required` requires both endpoints. Reset restores the `start` and `end` attributes.

### Choose a date

Type a date or click the field or calendar button to open the Kencana calendar. With the field focused, press **Alt+Down** or **Space**. The calendar opens on the selected date or today, within the allowed interval. The filled petal marks the selection, the underline marks today and the outline follows keyboard focus.

| Key                  | Action                                               |
| -------------------- | ---------------------------------------------------- |
| Arrow keys           | Move a day horizontally or a week vertically         |
| Home or End          | Move to Monday or Sunday within the allowed interval |
| Page Up or Page Down | Move one month. Hold Shift to move one year.         |
| Enter or Space       | Select the focused day                               |
| Escape               | Close without changing the date                      |

Select the month and year heading to browse up to 12 years at a time. Use the arrow buttons or Page Up and Page Down to switch pages. Choosing a year returns to the day grid. The calendar keeps the month and day where possible, so February 29 becomes February 28 in a non-leap year. Only choosing a day updates the full date.

Each endpoint of `kc-date-range` uses the same calendar as `kc-date-picker`. The end calendar disables earlier dates. **Today** uses the visitor's local date. **Clear** empties the field. Calendar navigation leaves the submitted value unchanged until selection.

### Choose a time

Type a time or open the clock with the button or Alt+Down. Choose the hour and minute directly or use the arrows. **Set time** applies the draft. **Cancel** and Escape discard it. **Clear** empties the field.

Use local 24-hour strings such as `09:15` and `00:00`. The editable field follows browser display preferences. The clock, submitted value and `kc-change` detail use 24-hour time. Keep the date and time separate until the application knows the intended time zone.

Set `minute-step` or the numeric `.minuteStep` property to a whole number from 1 to 60. The default is one minute. Intervals start at `min` or midnight. For example, `min="09:05" minute-step="15"` offers 09:05, 09:20 and 09:35. A minimum later than the maximum allows times across midnight. The clock offers valid times and the browser validates typed entries.

## Assemble a workshop kit

Use a transfer list when people need to review both the stock and their kit. A checked item moves only after **Add** or **Remove**. The form submits each packed ID under the same name.

```html
<kc-container size="sm">
  <kc-paper>
    <form id="kit">
      <kc-stack gap="md">
        <kc-typography variant="overline">Kuala Terengganu</kc-typography>
        <kc-typography heading-level="2">Batik workshop</kc-typography>
        <kc-transfer-list name="supply" label="Materials" required></kc-transfer-list>
        <kc-slider
          name="clothLength"
          label="Cloth length"
          min="1"
          max="5"
          value="2"
          unit=" m"
        ></kc-slider>
        <kc-button-group label="Kit actions">
          <kc-button type="submit">Review kit</kc-button>
          <kc-button type="reset" variant="ghost">Reset</kc-button>
        </kc-button-group>
        <output></output>
      </kc-stack>
    </form>
  </kc-paper>
</kc-container>
```

```js
const kit = document.querySelector('#kit')
const supplies = kit.querySelector('kc-transfer-list')
supplies.options = [
  { label: 'Cotton', value: 'cotton' },
  { label: 'Wax', value: 'wax' },
  { label: 'Brush', value: 'brush' },
]
supplies.defaultValue = ['cotton']
kit.addEventListener('submit', (event) => {
  event.preventDefault()
  const data = new FormData(kit)
  kit.querySelector('output').value =
    `${data.getAll('supply').join(', ')} · ${data.get('clothLength')} m`
})
```

Try adding wax and changing the cloth length with the arrow keys. **Reset** clears pending checks and restores cotton and two metres. The slider’s `unit` supplies the visible and spoken suffix. The submitted length stays a string such as `"2"`.

## Register individual elements

For a smaller production JavaScript bundle, import the registration functions your page uses. A function registers one tag and is safe to call repeatedly. For example, this page needs a theme boundary and a button. The icon inside the button is drawn internally.

```js
import '@kaikid/kencana/css'
import { defineButton, defineTheme } from '@kaikid/kencana'

defineTheme()
defineButton()
```

Use the tag in PascalCase without the `kc-` prefix, for example `defineTextField()`, `defineTransferList()`, `defineFab()` or `defineTreeView()`. Register any tags you place in slots too. The React entry exports the same core functions. You can still call `defineKencana()` later to register the remaining core tags.

The savings depend on the bundler removing unused ES module exports. Elements share base shadow styles and load additional styles by component family. The full document stylesheet still embeds fonts. Use `@kaikid/kencana/css/index.css` if the application supplies its own fonts.

### Choose a font strategy

For apps using only Web Components, import `@kaikid/kencana/css/core.css` once in place of the full CSS entry. This supplies theme tokens and base styles. Controls keep their shadow styles. To load DM Sans on demand, add `import '@kaikid/kencana/css/body.css'` and serve the adjacent WOFF2 files your bundler emits. The browser chooses subsets by script. Keep the full CSS entry for the four embedded typefaces.

From 1.2.0, load [title fonts separately](themes.md#load-title-fonts-separately) after core CSS with `@kaikid/kencana/css/rumi.css` for Cormorant Upright and `@kaikid/kencana/css/jawi.css` for Noto Naskh Arabic. Omit either import to use a fallback or a font supplied by your app.

From 1.1.0, import `@kaikid/kencana/css/cursive.css` separately for a signature or a short dedication in Latin script. Use `<span class="kc-cursive">Terima kasih</span>` or apply `font-family: var(--kc-cursive)` at weights from 400 to 700. Serve the emitted Dancing Script files beside the stylesheet. Keep Jawi text in `--kc-jawi`.

## Framework examples

See the [compatibility matrix](compatibility.md) for production tests and the [server-rendering guide](ssr.md) for hydration in Next.js, Nuxt and SvelteKit.

These examples use the browser entry above. Import the CSS once. Register before rendering so the framework can assign arrays and objects to element properties. With other frameworks, use element references to assign properties and `addEventListener('kc-change', handler)` to read changes. Remove listeners when the view unmounts.

### React 19

For TypeScript, import a core registration function from `@kaikid/kencana/react` to enable React JSX declarations. These declarations cover all 82 tags. Import optional registration functions such as `defineChat` from `@kaikid/kencana/plus`. The app provides React and its types.

```tsx
import { useState } from 'react'
import { defineKencana } from '@kaikid/kencana/react'
import '@kaikid/kencana/css'

defineKencana()

export function Workshop() {
  const [craft, setCraft] = useState('wau')
  return (
    <kc-select
      label="Workshop"
      options={[
        { label: 'Kite making', value: 'wau' },
        { label: 'Batik painting', value: 'batik' },
      ]}
      value={craft}
      onkc-change={(event) => setCraft(event.detail)}
    />
  )
}
```

### Angular 21

In an Angular CLI app, put `@import '@kaikid/kencana/css';` in the global `src/styles.css`. Call `defineKencana()` before `bootstrapApplication`. Allow custom elements on the standalone component. Bind arrays as properties and read the custom event.

```ts
import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core'

@Component({
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <kc-select
      label="Workshop"
      [options]="choices"
      [value]="craft"
      (kc-change)="choose($event)"
    ></kc-select>
  `,
})
export class Workshop {
  choices = [
    { label: 'Kite making', value: 'wau' },
    { label: 'Batik painting', value: 'batik' },
  ]
  craft = 'wau'
  choose(event: Event) {
    this.craft = (event as CustomEvent<string>).detail
  }
}
```

This example uses DOM bindings. For `formControlName`, `[formControl]` or `[(ngModel)]`, use the optional [Angular value accessor](angular.md).

### Svelte 5

Register before `mount`. Bind data as properties and listen with the lowercase event name. For form actions, put `onsubmit` on the form and use `<kc-button type="submit">` inside it.

```svelte
<script lang="ts">
  let page = $state(1)
</script>

<kc-pagination
  pages={5}
  value={page}
  onkc-change={(event: CustomEvent<number>) => (page = event.detail)}
></kc-pagination>
<p>Page {page}</p>
```

### Vue 3

In the [Vite configuration](https://github.com/wafiuddin/kencana/blob/v1.2.0/scripts/consumers/vue/vite.config.mjs), tell the Vue compiler to treat tags starting with `kc-` as custom elements. Call `defineKencana()` before mounting your app. Assign arrays with `.prop` and read the native event’s `detail` as in the [standalone workshop form](https://github.com/wafiuddin/kencana/blob/v1.2.0/scripts/consumers/vue/WorkshopForm.vue).

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { KcOption } from '@kaikid/kencana'

const options = ref<KcOption[]>([{ value: 'wau', label: 'Kite' }])
const motif = ref('')
function select(event: Event) {
  motif.value = (event as CustomEvent<string>).detail
}
</script>

<template>
  <kc-select label="Motif" name="motif" :options.prop="options" @kc-change="select" />
  <output>{{ motif }}</output>
</template>
```

## API guide

See [additional elements and icons](plus.md) for charts, graphs, chat, stats, empty states, code blocks and search highlights.

Use attributes for strings and numbers. Boolean attributes such as `disabled` are true when present. Remove them to turn them off. Use properties for arrays and objects, replacing the array when it changes. The `value` and `checked` attributes specify reset defaults for single-value fields. The properties hold current values. Give each field a visible `label` and each submitted value a `name`. A date range uses `start-name` and `end-name`. Use `hint` for help and `error` for validation feedback.

| Element                        | Inputs, content and events                                                                                                                                                                                                                   |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `kc-theme`                     | Set `theme` and `mode`. A nested theme inherits whichever choice you omit. The defaults are `zamrud` and `suria`.                                                                                                                            |
| `kc-button`, `kc-icon-button`  | Use `variant`, `size`, `icon`, `disabled`, `loading` and `type`. For a text button, supply content and optionally `trailing-icon`. Give an icon button a `label`. Listen for `click`.                                                        |
| `kc-icon`, `kc-spinner`        | Use numeric `size` and an accessible `label` for meaningful graphics. An icon takes a `name` such as `wau`. Unlabelled graphics are decorative.                                                                                              |
| `kc-text-field`, `kc-textarea` | Read or set the string `.value`. For a field use `type`, `icon` and `pattern`. For a textarea use `rows`.                                                                                                                                    |
| `kc-select`, `kc-radio-group`  | Assign `.options` as an array of objects with a unique string `value`, a `label` and optional `disabled`. Use `.value` for the selection.                                                                                                    |
| `kc-multi-select`              | Supply `.options`, `.value` and `.defaultValue` as arrays. `kc-change` supplies the selected string IDs in selection order. Localize with `placeholder`, `empty-text` and the `remove-label` prefix.                                         |
| `kc-number-field`              | The string `.value` preserves zero and blank. Supports `min`, `max`, `step`, `readonly`, `placeholder`, `increment-label` and `decrement-label`.                                                                                             |
| `kc-date-range`                | Read or set `.start` and `.end`. Listen for `kc-change` with `{ start, end }`. Use `start-name`, `end-name`, `start-label`, `end-label`, `min` and `max`.                                                                                    |
| `kc-switch`, `kc-checkbox`     | Use boolean `.checked`. The form receives the checked control’s `value` or `on` by default.                                                                                                                                                  |
| `kc-divider`                   | A horizontal separator. Use `motif="ketupat"` or another icon name for decoration. Add `decorative` to hide a redundant separator from assistive technology.                                                                                 |
| `kc-breadcrumb`                | Assign `.items` with labels and optional HTTP(S) or relative links. The last item marks the current page. Supply a unique `label` for each trail.                                                                                            |
| `kc-dropdown`                  | Set `label` and assign `.items` with label, value and optional disabled state. Listen for `kc-change` with the action value. Arrow keys, Home, End and Escape navigate the menu.                                                             |
| `kc-tooltip`                   | Put plain text inside the trigger and supplementary help in `label`. Hover, focus or activate to read the hint. Escape hides it. Keep essential instructions visible.                                                                        |
| `kc-skeleton`                  | Set `lines` from 1 to 12. Supply a loading `label` for a status or omit it for a decorative placeholder. The sheen stops for reduced motion and forced colors. Replace the skeleton when content is ready.                                   |
| `kc-drawer`                    | A modal side panel. Supply `title`, optional `side="start"` and footer slot. Control `.open` or call `.showModal()` and `.close()`. Synchronize on `kc-close`.                                                                               |
| `kc-toast`                     | Use `.open` for a polite, persistent message. Dismissal closes it and emits `kc-dismiss`. Set `dismiss-label` to localize the button.                                                                                                        |
| `kc-time-picker`               | [Choose a time](#choose-a-time) with `value`, `min`, `max` and `minute-step`. A cleared field submits an empty string.                                                                                                                       |
| `kc-date-picker`               | Use the [Kencana calendar](#choose-a-date) or type directly. Provide a label and ISO dates such as `2027-02-18` for `value`, `min` and `max`. The submitted value and `kc-change` detail are strings without a time zone.                    |
| `kc-file-upload`               | Use `accept` to hint at file types and `multiple` to allow several. Read the File array from `.files` or `kc-change`. Call `.clear()` to reset. Empty controls omit the field. Validate files on your server.                                |
| `kc-autocomplete`              | Assign `.options` like a select. Users can type free text, or choose a suggestion with the arrow keys and Enter. Escape closes suggestions. A choice shows the label and submits the option value. Listen for `kc-change`.                   |
| `kc-stepper`                   | Assign `.items` with unique values and matching panel slots. Label the sequence. Set `.value` to the active step and listen for `kc-change`. Disable steps until their prerequisites are met. The parent owns validation.                    |
| `kc-card`                      | Place content inside. Optional named slots are `media`, `header` and `footer`. Use `raised` for a shadow.                                                                                                                                    |
| `kc-avatar`, `kc-badge`        | Use `tone` for color. Avatars use `name`, `src`, `size` and optional `decorative`. Badges take text content and optional `dot`.                                                                                                              |
| `kc-alert`                     | Supply content, `title` and `tone`. With `dismissible`, handle `kc-dismiss` to remove it. Use `urgent` for interruptions.                                                                                                                    |
| `kc-progress`                  | Give a `label` and numeric `.value` from 0 to 100. Optional `tone` and `hide-value`.                                                                                                                                                         |
| `kc-dialog`                    | Supply a `title`, content and optional `footer` slot. Use `.open`, `.showModal()` or `.close()`. Listen for `kc-close`, including Escape.                                                                                                    |
| `kc-tabs`, `kc-accordion`      | Assign `.items` with `label`, unique `value` and optional `disabled`. Each value names a slot, e.g. `<p slot="wind">Breezy</p>`. Set `.value` to select a panel. Label tabs and set `heading-level` on accordions as needed.                 |
| `kc-pagination`                | Set `pages` and a one-based `.value`. Supply a unique `label` for multiple pagers.                                                                                                                                                           |
| `kc-data-table`                | Supply a `caption`, `.columns` with `key`, `label` and optional `sortable`, and `.rows` with unique `id` values. Set `row-key` for another identifier. Use `slot="cell-name-7"` for the name cell of row 7 or `slot="empty"` for no results. |

The `kc-change` event bubbles and crosses shadow boundaries. Read `event.detail` for the string value, selected IDs, date pair, files, checked state or page number. For tables the detail matches `.sort`, either `{ key, direction: 'asc' | 'desc' }` or `null` to restore the supplied order. Handle user changes in your state and assign new values back to the element.

Read a mounted text control’s `.value` for the string that goes into the form. The underlying input normalizes values such as email addresses with surrounding spaces and textarea line endings. A disabled field is omitted from `FormData`.

For validation that moves focus, set `error-live="polite"` before submitting. Focus the first invalid field, then show its error separately. If the field already has focus, show the message immediately. Clear it on correction. The default remains an alert. See the [workshop example and screen reader checks](accessibility.md#field-validation).

### Actions and inputs

| Element            | Inputs, content and events                                                                                                                                                                                                                |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `kc-button-group`  | Give related buttons a group `label`. Use `vertical` to stack them. Each button keeps its own tab stop and action.                                                                                                                        |
| `kc-toggle-button` | Keep a stable `label` and optional `icon`. Set `.checked` to press it. A pressed button submits its `value` or `on`. `kc-change` carries a boolean.                                                                                       |
| `kc-fab`           | Place this raised icon button where it keeps the primary action within reach. Provide `label` and `icon`. It accepts button variants, `type`, `disabled` and `loading`. Listen for `click`.                                               |
| `kc-speed-dial`    | Give the trigger a `label` and optional `icon`. Assign commands to `.items`. Up and Down move through enabled actions. Escape closes the menu. Choosing a command emits its value in `kc-change`.                                         |
| `kc-slider`        | Set `min`, `max` and `step` for the range. The defaults are 0, 100 and 1. Read the string `.value`. Include any desired spacing in `unit`.                                                                                                |
| `kc-rating`        | Choose a `max` from 1 to 10. The default is 5. Arrow keys change the score. Clearing emits `''` and omits the field from submission. Use `clear-label` to name that action.                                                               |
| `kc-transfer-list` | Supply `.options` as for a multi-select and assign ID arrays to `.defaultValue` and `.value`. Localize with `available-label`, `selected-label`, `add-label` and `remove-label`. See [Assemble a workshop kit](#assemble-a-workshop-kit). |

### Feedback and navigation

Give each speed dial, menubar and bottom navigation a descriptive `label`. Assign `.items` an array of `WayfindingItem` objects with a unique string `value`, a `label` and optional `icon` and `disabled`. Handle `kc-change` in your app to run the command or switch views.

| Element                | Inputs, content and events                                                                                                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `kc-app-bar`           | Put the title in the default slot. Use `slot="start"` to replace the wau and `slot="actions"` for labelled controls. The bar stays in the page flow.                                             |
| `kc-bottom-navigation` | Use short destination labels. Set `.value` to mark the active page. Keep your view and router in sync when the selection changes.                                                                |
| `kc-link`              | Supply descriptive text and an `href` with a relative, HTTP(S), `mailto:` or `tel:` destination. Tell readers when `target="_blank"` opens a new tab.                                            |
| `kc-menubar`           | A single tab stop for commands. Use Left, Right, Home or End to move focus and Enter or Space to run a command.                                                                                  |
| `kc-popover`           | Set the trigger `label` and put details or controls inside. Tab reaches the controls. Escape closes the panel and returns focus to the trigger.                                                  |
| `kc-backdrop`          | Wrap the busy region and set `.open = true` during work. Its contents become inert while the `label` announces status. Keep cancellation outside the region. Set `.open = false` when work ends. |
| `kc-circular-progress` | Supply a `label`, numeric `.value` from 0 to 100 and optional `tone`. Use `hide-value` to hide the percentage or `indeterminate` while completion is unknown.                                    |

When a dialog or drawer edits a record, update your open state on `kc-close` and clear the discarded draft before reopening the same record. A close notification can precede browser focus restoration. If saving removes the original trigger, wait until the next frame and move focus to a stable heading only if the page has no focused control.

Use a badge for a state and include its text. Use a progress bar for a known percentage. During indeterminate work, provide a spinner with a label or a nearby status message. Place an alert beside the affected task. Reserve `urgent` for interruptions that require immediate attention. A dismissible alert emits `kc-dismiss`. The parent controls its visibility.

Use tabs to switch between views of a subject. Use an accordion to expand a short answer. Each item’s unique `value` names its panel slot. Tabs support the arrow keys, Home and End. The accordion allows one expanded item and uses an empty string to collapse all.

Icons inherit the text color. Unlabelled icons are decorative. Use the `label` attribute for meaningful standalone symbols. The 61 core icons include nine Malaysian motifs called `wau`, `bunga`, `songket`, `ketupat`, `gasing`, `perahu`, `padi`, `pelita` and `anyaman`. The interlaced strips of a woven basket inspired the `anyaman` icon.

For all 180 glyphs in 1.1.0, register the extra paths first. The additional 119 cover common actions, formatting, commerce, media and ten more Kencana motifs, including `tanjak`, `kebaya` and `bunga-raya`. The [icon gallery](https://wafiuddin.github.io/kencana/#icons) lets you filter to the 19 Malaysian motifs. Import the type `KencanaIconName` for the combined names and `extraIcons` for the optional paths from `@kaikid/kencana/plus`.

```js
import { defineKencana } from '@kaikid/kencana'
import { defineExtraIcons } from '@kaikid/kencana/plus'

defineExtraIcons()
defineKencana()
```

### Content and collections

| Element           | Inputs, content and events                                                                                                                                                                                                 |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `kc-chip`         | Put the tag text inside. Add `tone` or `icon`. For a filter, set `removable` and a specific `remove-label`. Handle `kc-remove` to clear the filter and move focus to a neighbour. Delete also works on the removal button. |
| `kc-avatar-group` | Supply a group `label` and named `kc-avatar` children. A positive integer `max` limits visible people and shows a count for the rest.                                                                                      |
| `kc-typography`   | Choose `display`, `title`, `body`, `caption` or `overline` for `variant`. Set `heading-level` from 1 to 6 for heading semantics. For Jawi, add `lang="ms-Arab"` and `dir="rtl"`.                                           |
| `kc-list`         | Give the list a `label`. Assign `.items` an array of `ListItem` objects with `label` and optional `detail`, `icon` and `meta`.                                                                                             |
| `kc-timeline`     | Supply a `label` and chronological `.items`. Each `TimelineItem` has a `label` and optional `time` and `detail`. Mark the active stage with `current: true`.                                                               |
| `kc-tree-view`    | Give the tree a `label`. Each `TreeItem` in `.items` needs a `label` and a unique nonempty `value`. Nest items in `children`. Set `.expanded` to branch IDs and `.value` to the selected ID.                               |
| `kc-bar-chart`    | Supply a visible `label` and assign `.items` an array of `BarChartItem` objects with `label` and numeric `value`. Positive and negative bars share a zero point. Optional `tone` and `unit` apply to the series.           |

Select a craft in the archive to compare visits across two days. Focus stays on the tree as the chart updates. Each bar includes a text value.

```html
<kc-grid columns="2" min-width="240">
  <kc-tree-view label="Craft archive" value="batik"></kc-tree-view>
  <kc-bar-chart label="Batik visits" unit="visits"></kc-bar-chart>
</kc-grid>
```

```js
const tree = document.querySelector('kc-tree-view')
const chart = document.querySelector('kc-bar-chart')
tree.items = [
  {
    label: 'Textiles',
    value: 'textiles',
    children: [
      { label: 'Batik', value: 'batik' },
      { label: 'Songket', value: 'songket' },
    ],
  },
]
const visits = {
  textiles: ['Textiles', 30, 25],
  batik: ['Batik', 18, 15],
  songket: ['Songket', 12, 10],
}
function showVisits(id) {
  const [craft, friday, saturday] = visits[id]
  chart.setAttribute('label', craft + ' visits')
  chart.items = [
    { label: 'Friday', value: friday },
    { label: 'Saturday', value: saturday },
  ]
}
showVisits(tree.value)
tree.addEventListener('kc-change', (event) => showVisits(event.detail))
```

The tree opens the path to Batik. Use arrow keys to browse, then press Enter or Space to select. The chart updates on selection. Listen for `kc-expand` to save the open branch IDs.

### Layout and surfaces

Place elements directly inside each layout. For `padding`, `gutter` and `gap`, choose `none`, `sm`, `md` or `lg` for 0, 0.5, 1 or 1.5rem respectively.

| Element         | Inputs and content                                                                                                                                                                                      |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `kc-box`        | Wrap a section with optional `padding` and `surface="soft"` or `surface="tint"`. Defaults to transparent with zero padding.                                                                             |
| `kc-paper`      | Group content on a sheet with a 1.25rem inset. Override `padding` or add `raised` for a shadow and double gold edge.                                                                                    |
| `kc-container`  | Centre content with `size` set to `sm`, `md` or `lg` for maximum widths of 40, 68 or 90rem. The default is `md` with a 1rem `gutter`.                                                                   |
| `kc-stack`      | Arrange children in a column or use `direction="row"` with `wrap`. Set `gap` and `align` to control spacing and alignment. Alignment defaults to `stretch` and accepts `start`, `center` or `end`.      |
| `kc-grid`       | Fit equal cells to the available width. Set `columns` from 1 to 12, a positive `min-width` in pixels and a `gap`. The default allows up to three columns with a preferred minimum width of 160px.       |
| `kc-masonry`    | Use the grid settings for tiles of different heights. Reading order runs down each column. Choose a grid when items belong in rows.                                                                     |
| `kc-image-list` | Give the gallery a `label` and each image a text alternative. Grid settings apply. Direct `img` and `svg` children support `ratio` values of `square` (default), `landscape`, `portrait` and `natural`. |

### English and Bahasa Melayu

From 1.2.0, use the [language guide](languages.md) to translate picker actions, dialog and drawer controls, pagination and row selection. The [booking example](https://wafiuddin.github.io/kencana/#examples/booking) keeps the controls mounted while switching languages and demonstrates directional navigation with Jawi.

### Present data

Set `sortable: true` on each sortable column. Selecting the same heading cycles through ascending, descending and original order. Local sorting applies to the supplied rows and places missing values last. For paginated data, sort the full collection before slicing it, or request sorted pages from the server.

From 1.2.0, keep sortable headings and set `table.server = true` or add the `server` attribute to let the server control row order. The table updates `aria-sort` and emits `kc-change` with the same sort object or `null`. It displays incoming rows in the supplied order and ignores local `.filter`. Remove the attribute to resume local sorting and filtering.

The [booking dashboard](https://wafiuddin.github.io/kencana/#examples/dashboard) sends the search query, page and sort together to a [simulated service](https://github.com/wafiuddin/kencana/blob/v1.2.0/stories/ui/ServerBookings.vue). Reset to page one when the query or sort changes. Give each request a sequence number and apply a result or error only if it belongs to the latest request. Keep selected IDs across retries and use the header checkbox to clear only visible rows.

Use `selectable` to reveal a checkbox column. Give every row a stable, unique string or numeric ID. A missing or duplicate ID disables that row’s checkbox. Assign `.selected` an array of string IDs. User actions emit `kc-selection` with all selected IDs, including rows on other pages. The header selects or clears visible rows. Trim the selection in your application when records are deleted.

In local mode, set `.filter` to search the supplied rows by case-insensitive substring across raw column values. Slotted content is presentation only. Add `sticky` to keep headers visible within the scroll area. Set `--kc-table-max-height` on the table to change its default 24rem limit.

```js
const table = document.querySelector('kc-data-table')
table.selectable = true
table.selected = ['bay']
table.filter = 'open'
table.addEventListener('kc-selection', (event) => {
  document.querySelector('output').value = event.detail.length + ' selected'
})
```

## Styles, tokens and server rendering

- `@kaikid/kencana/css` supplies the themes, component styles and embedded fonts. Choose `@kaikid/kencana/css/index.css` if the app provides fonts, or `@kaikid/kencana/css/tokens.css` for CSS variables alone. Use `data-kc-theme="nila" data-kc-mode="purnama"` on one element to theme your own markup without registering anything.
- Import `palettes`, `themeNames`, `collections` and `foundations` from `@kaikid/kencana/tokens`. Read SVG paths from `@kaikid/kencana/icons`. Source JSON is available under `@kaikid/kencana/tokens/*.json`.
- The JavaScript entries support ES modules and CommonJS. In TypeScript, use `KencanaElements['kc-select']` for a reference or `document.createElement('kc-select')` for automatic typing.
- Importing the modules on a Node server is safe. Calling `defineKencana()` there does nothing. A server can emit the host tags and their children. The shadow DOM, native controls and interactions appear when the browser registers the elements. Initialize object properties in the client. Test hydration in your framework before relying on it.
- Use a browser with custom elements, shadow DOM, `ElementInternals` for forms and native modal dialogs and the Popover API for menus and tooltips. These components target browser applications. See the [third-party notices](../THIRD-PARTY-NOTICES.md) for font licenses.
