---
name: use-kencana
description: Build or debug web application UI with @kaikid/kencana. Use when a user asks for Kencana components, kc-* elements, Malaysian-inspired Kencana themes or integration with HTML, React, Vue, Angular, Svelte or server rendering.
license: MIT
---

# Use Kencana

Work in the consuming app. Follow its existing framework, package manager, styling and state conventions. Before choosing APIs, check the installed version with `npm ls @kaikid/kencana` or the package manager’s equivalent. If Kencana is missing and the task needs it, install `@kaikid/kencana` as an application dependency.

For upgrades, check the target package’s `docs/releases/vX.Y.Z.md` files when available. Apply migration steps for the versions crossed. For an upgrade from 1.1.0 to 1.2.0, read `docs/releases/v1.2.0.md`. If the project copied this skill, compare it with the target package’s `skills/use-kencana/SKILL.md` and preserve local customizations.

For a move to 1.x, read the installed `docs/migration.md` first. Keep existing imports and user data intact. Check exhaustive theme, icon and tag mappings for additions. Load one package version per document and test a full page reload after upgrading. Use the documented slots, properties, events and tokens. Shadow markup and demo components are internal.

## Find the public API

The installed package includes `docs/usage.md` (examples, events and slots), `docs/themes.md` (palette names and tokens) and types in `dist/web/index.d.ts`. Check these when the requested behavior depends on a particular release. From the app root, discover available tags, themes and icon names without a browser.

```sh
node --input-type=module -e "import { tagNames, themeNames, icons } from '@kaikid/kencana'; console.log(tagNames, themeNames, Object.keys(icons))"
```

Version 1.0.0 includes 32 elements and 27 themes. Versions 1.1.0 and 1.2.0 provide 64 core elements, 18 optional elements and 51 core themes. Version 1.2.0 adds three optional CSS palettes. Check the installed package’s exports before using `./plus` or `./css/cursive.css`. Both were introduced in 1.1.0. Use the installed version’s API when a newer feature is unavailable.

```sh
node -p "Object.keys(require('@kaikid/kencana/package.json').exports)"
```

If the package exports `./plus`, also inspect `docs/plus.md`, `dist/web/plus.d.ts` and the additional inventory.

```sh
node --input-type=module -e "import { plusTagNames, extraIcons, extraMotifs } from '@kaikid/kencana/plus'; console.log(plusTagNames, Object.keys(extraIcons), extraMotifs)"
```

Use the public exports. The Vue components seen in the Kencana demos are internal. Use the Web Components in the app.

## Load only what the app needs

For components, import the stylesheet once and register the elements in the browser entry before mounting. Reuse an existing registration.

```js
import '@kaikid/kencana/css'
import { defineKencana } from '@kaikid/kencana'

defineKencana()
```

```html
<kc-theme theme="selat" mode="purnama">
  <kc-button icon="wau">Explore</kc-button>
</kc-theme>
```

- **Optional elements** — from 1.1.0, import individual functions such as `defineGraph`, `defineLineChart` and `defineChat` from `@kaikid/kencana/plus`. Call each before mounting. For all 82 elements, call `defineKencanaPlus()` before `defineKencana()`. The core function registers only the core tags.
- **Charts and graphs** — assign `.items` with labelled numeric values in display order. Scatter points also need `x`. Pie and donut charts take nonnegative values. A gauge takes numeric `value`, `min` and `max`. Use unique string values for graph nodes and reference those values in `links`. Handle the selected ID or empty string from `kc-change`. Provide a meaningful label and keep the data disclosure usable.
- **Chat** — bind `.messages` to a history of objects with `author`, `text`, optional `time` and `own`. The application owns delivery and persistence. Handle the trimmed text in `kc-send` and update the history. Call `preventDefault()` synchronously to preserve the draft when needed. Test Enter, Shift+Enter, focus and scrolling.
- **Extra icons and type** — 1.1.0 adds 119 optional paths to the 61 core icons. Call `defineExtraIcons()` from the optional entry before registering controls that use these paths. `defineKencanaPlus()` includes this step. Import the type `KencanaIconName` from `@kaikid/kencana/plus` for all 180 names. For a short Latin-script signature, import `@kaikid/kencana/css/cursive.css` separately and apply `class="kc-cursive"`. Keep body and Jawi typography unchanged.
- **Individual elements** — if the installed version provides named registrations and the app only needs a few tags, import and call functions such as `defineTheme()` and `defineButton()` instead of `defineKencana()`. Include any custom elements in slots.
- **React 19 with TypeScript** — import `defineKencana` or an individual core registration from `@kaikid/kencana/react` to enable JSX types. From 1.1.0 the declarations cover both sets of elements. Import optional registrations from `@kaikid/kencana/plus`. Use `onkc-change={(event) => setChoice(event.detail)}` and pass arrays as props.
- **Vue 3 and Vite** — set `template.compilerOptions.isCustomElement` in the Vue plugin to `name => name.startsWith('kc-')`. Bind arrays with `:options.prop="choices"` and handle `@kc-change` as a native event. Check replacement options, submission and reset with strict `vue-tsc` and a browser.
- **Angular** — add `CUSTOM_ELEMENTS_SCHEMA` to the relevant component or module. Use `[options]="choices"` and `(kc-change)="choose($event)"`. Import the CSS in the global styles file. Native forms work directly. For Angular forms, check the installed `docs/angular.md` for the optional standalone value accessor.
- **Svelte 5** — register before mount and use `onkc-change` with a typed `CustomEvent`. For other renderers, set properties on element refs and clean up listeners on unmount.
- **SSR** — render the host tags and register on the client. A server call to `defineKencana()` does nothing. Set complex properties in the browser and verify hydration with the actual framework. For a hydrated Next.js select, bind a native `kc-change` listener in an effect and remove it on cleanup. Keep Nuxt's value binding in sync with edits. See the installed `docs/ssr.md` when available.
- **Lightweight CSS** — for Web Components in 0.2 or later, import `@kaikid/kencana/css/core.css` for system fonts and optionally add `@kaikid/kencana/css/body.css` for on-demand DM Sans. Keep the default stylesheet for full typography.
- **Styles only** — use `@kaikid/kencana/css/index.css` for app-provided fonts or `@kaikid/kencana/css/tokens.css` for variables alone. Set `data-kc-theme` and `data-kc-mode` on a wrapper. No registration is needed for CSS alone.

Keep the palette and mode independent. Defaults are `zamrud` and `suria` (light). Use `purnama` for dark mode. Compose layouts with tokens such as `--kc-space-4`, `--kc-paper` and `--kc-ink`. Pair `--kc-brand` with `--kc-on-brand`. Use the public tokens and slots for styling across shadow boundaries.

Check `themeNames` from `@kaikid/kencana/tokens` before choosing a newer palette such as `telang` (blue and mint), `senja` (coral and apricot) or `kelip` (teal and yellow-green). Build grouped pickers from the installed `collectionNames` and `collections` so additions appear automatically. Keep the current mode when switching palettes. In themes such as `suar` and `congkak`, the primary hue changes between modes. Test both with the matching `--kc-on-brand` label color.

## Customize colors

The theme builder under Foundations (0.5 and later) exports scoped CSS. Load it after the Kencana stylesheet, add `class="studio"` to the matching `kc-theme` host, and keep the theme and mode explicit. The 1.1.0 builder exports each mode separately. The 1.2.0 builder also supports a two-mode project. Follow `docs/theme-projects.md` to save both drafts in one JSON file, reimport it for the same theme and export both CSS rules. Check a sibling outside the override. Review contrast warnings, keyboard focus and disabled states in the actual layout. Keep generated package tokens intact.

## Adapt a starter page

From 0.4, the installed `templates/` directory supplies dashboard, sign-in, settings and onboarding examples. Follow `docs/templates.md` to copy into a new project. For an existing app, adapt only the needed markup and interactions to its router, state and build. The sample sign-in checks public demonstration values in the browser. Connect the app’s own identity service for real sign-in. Onboarding creates no booking.

## Wire behavior

- Use explicit closing tags in HTML. Remove false boolean attributes. Set arrays and objects as properties and replace them when state changes.
- For a change of subject, use `<kc-divider motif="anyaman"></kc-divider>` if the installed package includes it. Use `decorative` when the break is already clear from a heading. The Ketupat theme pairs green and ivory with woven palm motifs.
- For focus-driven validation, set `error-live="polite"` before submission. In 1.0, follow the example in `docs/accessibility.md`. Focus the first invalid field before adding its error, skip stale messages after edits and give immediate feedback when focus stays in place. Verify both paths with the target screen reader. The default is an alert.
- Give fields visible labels and submitted controls a `name`. Use a native form with `<kc-button type="submit">`. Read `FormData` on submit. The `value` and `checked` attributes are reset defaults. Their properties are live state.
- Supply `.options` on `kc-select` and `kc-radio-group` as objects with a unique string `value` and a `label`. Read `kc-change` from the host via `event.detail`. File upload sends an array of files, text and choice fields send strings, switches and checkboxes send booleans, pagination sends a one-based page number.
- From 0.3, use ISO calendar dates for `kc-date-picker`, and read `.files` or call `.clear()` on `kc-file-upload`. Never set a nonempty file value. Autocomplete accepts free text and submits a chosen option’s value. For `kc-stepper`, pair items with named slots and disable steps until prerequisites are met.
- The booking fields below are core components from 1.1.0. For `kc-multi-select`, supply `.options`, set `.value` and `.defaultValue` to arrays of IDs, and read the selected IDs from `kc-change` or `FormData.getAll(name)`. Keep `kc-number-field` values as strings until you distinguish `''` from `'0'`. Bind `.start` and `.end` on `kc-date-range`, provide distinct `start-name` and `end-name` attributes and handle `{ start, end }` together.
- Pair `kc-time-picker` with a date field when needed. Use local `HH:mm` strings for `value`, `min` and `max`. Set `minute-step` in minutes. Preserve midnight as `00:00` and an empty field as an empty string.
- Give `kc-data-table` a caption, `.columns` and `.rows` with stable IDs. Use `row-key` for an alternate ID. Sort events carry `{ key, direction }` or `null`. When paginating, sort the entire dataset before slicing. From 0.3, `selectable` enables multi-selection. Track string IDs via `.selected` and `kc-selection`, including off-page IDs. Use `.filter` for local substring search and `sticky` for fixed headers.
- From 0.2, use breadcrumb links for location, a dropdown for actions, and a titled drawer for a modal side panel. Keep tooltip text supplementary. Replace skeletons with loaded content. Set `.open` on a toast and synchronize on `kc-dismiss`.
- On `kc-tabs` and `kc-accordion`, match each item's unique `value` to a child’s `slot`. Give `kc-icon-button` a `label`. For dialogs and drawers, set `title`, call `.showModal()` on the element and synchronize on `kc-close`. Test Escape followed by immediate reopening of the same item. Discard unsaved edits and check focus restoration, especially when the opener disappears.

## Compose larger views

The following controls joined the core in 1.1.0. Check `tagNames` before using them. Open the corresponding guide under [Components](https://wafiuddin.github.io/kencana/#components), or read `docs/usage.md` from the installed package. Use the installed types for version-specific attributes, properties and events.

- Compose a page with `kc-app-bar`, `kc-container`, `kc-paper`, `kc-stack` and `kc-grid`. Grid `columns` caps the count and `min-width` is a number of pixels. Use `kc-masonry` for top-to-bottom column order, `kc-image-list` for image crops and `kc-box` for a simple inset. Keep heading levels meaningful in `kc-typography`.
- Group actions in `kc-button-group`. Give `kc-fab` an accessible label. Bind `kc-toggle-button` to a boolean via `.checked`. For `kc-slider` and `kc-rating` use string values. For `kc-transfer-list`, set `.options` and `.defaultValue`, then read committed IDs from `kc-change` or `FormData.getAll(name)`.
- Use `kc-link` for a destination. Assign `.items` to `kc-menubar`, `kc-speed-dial` and `kc-bottom-navigation` and handle their `kc-change` values. Change the current view in the application. Keep short details in `kc-popover`. Use `kc-backdrop` for a busy region and place cancel controls outside it. Label `kc-circular-progress`.
- Update application filters when a removable `kc-chip` sends `kc-remove`. Slot named avatars into `kc-avatar-group`. Provide labelled `.items` for `kc-list`, `kc-timeline` and `kc-bar-chart`. Chart values are numbers. Use stable unique IDs throughout `kc-tree-view`. Handle `kc-expand` for open branches and `kc-change` for the selected ID.

## Use the additions in 1.2.0

Check the installed version before using the [workshop examples](https://wafiuddin.github.io/kencana/#examples). On 1.1.0, keep the existing field labels, local table behavior, single-line `.items` API and app-managed chat delivery. On 1.2.0, opt into the features the app needs.

- **Languages** — use `docs/languages.md` for picker actions, `close-label`, `page-label="Halaman {page}"` and `select-row-label="Pilih {row}"` with `row-label-key`. Set `lang="ms"` on date controls and supply translated labels separately. Keep controls mounted and preserve drafts, focus and IDs. Isolate Jawi with `<bdi lang="ms-Arab" dir="rtl">` and test mirrored navigation.
- **Server tables** — set `table.server = true` to keep incoming order and skip local filtering. Send the sort from `kc-change`, query and page together. Reset to page one on a query or sort change. Apply only the latest response or error. Keep off-page IDs in `.selected` across retries.
- **Title fonts** — after `@kaikid/kencana/css/core.css`, import `@kaikid/kencana/css/rumi.css`, `@kaikid/kencana/css/jawi.css` or both as needed. Serve the referenced WOFF2 files. The full stylesheet already includes these fonts.
- **Kebun palettes** — load `@kaikid/kencana/css/kebun.css` after core or full CSS for `ros`, `melur` and `pudina`. Use a plain wrapper with `data-kc-theme` and `data-kc-mode`. The `kc-theme` element and `themeNames` still use the 51 core names.
- **Live charts** — set `.series` on `kc-line-chart` to an array of `{ label, items }` entries with distinct labels. Match readings by label, use `null` for gaps and replace the array on updates. In React pass either `items` or `series`. Verify the keyboard legend and units in **View data**.
- **Delivery** — call `event.preventDefault()` in `kc-send` to retain the draft and set `chat.pending` during a send. Use a stable message `id`, `own: true` and `delivery` of `pending`, `failed` or `sent`. Retry the same ID from `kc-retry` in your transport. Update the existing message and clear only an unchanged draft after success. See `docs/plus.md`.

## Check the result

From 1.1.0, verify both typed dates and calendar selection. Use Alt+Down to open, the heading to browse years, arrows to move, Enter to select and Escape to cancel. Check that Escape leaves a surrounding drawer open. Keep skeletons static when testing reduced motion.

Run the app’s relevant build or type checks. Exercise the actual interaction in a browser, including keyboard use, the requested palette and narrow screens. For forms verify validation, submitted values and reset. Wait for the resulting state after submit or reset. Test Enter inside a text field separately from activating the submit button. If tags render as plain text or inert hosts, check the client registration, stylesheet import and `customElements.get('kc-button')` first. Report what you could verify.
