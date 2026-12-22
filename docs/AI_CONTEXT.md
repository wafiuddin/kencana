# Kencana · AI project guide

Kencana is an independent design system for the web. Its users include people working with forms and tables, designers comparing states, and developers installing `@kencana/web` or `kencana-vue`. A change is ready when it solves the reported problem in the place where the person encountered it.

Start with the [README](../README.md) for setup, [roadmap](../ROADMAP.md) for planned work, [web guide](../web/README.md) for custom elements, [usage guide](usage.md) for consumer examples and [maintenance guide](maintenance.md) for routine tasks. This guide connects design decisions to source files and regression checks. It stays in the repository through [the documentation package exclusion](.npmignore).

**Current implementation** · [Identity](#identity) · [Source map](#source-map) · [Foundations](#foundations) · [Components](#components) · [Accessibility](#accessibility) · [Storybook](#storybook) · [Verification](#verification) · [Packaging](#packaging)

**Future practices** · [Design audits](#design-audits) · [Visual regression](#visual-regression) · [Delivery](#delivery) · [AI tools and handoff](#handoff)

<a id="identity"></a>

## 1. Preserve the Malaysian identity

The wau bulan illustration, its crescent tail, the Bunga Emas logo and the songket-inspired border give Kencana a recognizable silhouette. The default Zamrud theme pairs a deep green ground with ivory, warm gold and terracotta. Cormorant Upright sets the Rumi title through `--kc-title`. Noto Naskh Arabic sets Jawi through `--kc-jawi`. Keep Jawi spacing natural and isolate right-to-left runs. Cormorant Garamond sets smaller headings. DM Sans carries labels, instructions and longer passages.

- Keep decorative detail in brand artwork and generous spaces. Leave room for short labels, focus rings, validation text and touch targets in dense controls.
- Select colors by purpose. Use `--kc-gold-ink` for small accent text on a suitable surface. The decorative gold token has a different job. Check text against the actual background in both modes.
- Preserve the names of Malaysian motifs in search results and code. Give functional controls action names. A user should hear “Save workshop” even if the button shows a flower.
- Keep the public identity consistent across the Nuxt app, Storybook, package and examples. Use `Kc` for components, `kc-` for CSS classes and `--kc-` for properties. Keep personal work independent of employer assets, package scopes, issue trackers, internal links and registry settings.

### Start from a symptom

1. Record the affected page or story, model value, theme, mode, viewport, input method and expected result. For a consuming app, capture its installed package version and CSS import.
2. Reproduce the smallest failing case. Compare the custom element, Vue component, story, Nuxt example and installed package as needed. Identify the first point where behavior changes.
3. Read shared code and its other callers before editing. Preserve public values, event names, slot data, import paths and defaults unless a change to that contract is intentional.
4. Add a regression case and a nearby case that must continue working. Record which surfaces you exercised and any open questions.

<a id="source-map"></a>

## 2. Find the owner of a change

Paths start at the repository root. Follow the source links when an example and the current checkout disagree.

| Concern                      | Start here                                                                                                                                                                                                                        | Check alongside it                                                                                                                                           |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Public component or widget   | [Components](../components/index.ts), [widgets](../components/widget/index.ts)                                                                                                                                                    | [Root exports](../index.ts), [public types](../types/), [coverage inventory](../design-system-coverage.json)                                                 |
| Form labels, IDs and errors  | [Shared field frame](../components/KcFieldFrame.vue), [form contracts](../types/forms.ts)                                                                                                                                         | [Form styles](../assets/css/forms.css), [form tests](../tests/forms.spec.ts), native form submission                                                         |
| Theme and typography         | [Foundations](../design-tokens/foundations.json), [Zamrud](../design-tokens/themes.json), [palettes](../design-tokens/palettes.json), [collections](../design-tokens/collections.json), [theme state](../composables/useTheme.ts) | [Token generator](../scripts/tokens.mjs), [base styles](../assets/css/base.css), [contrast tests](../tests/core.spec.ts)                                     |
| Icons and identity           | [Icon paths](../utils/icons.ts), [icon renderer](../components/KcIcon.vue), [artwork](../assets/brand/)                                                                                                                           | [Gallery](../stories/ui/IconGallery.vue), [icon tests](../tests/icons.spec.ts), [font notices](../THIRD-PARTY-NOTICES.md)                                    |
| Interactive examples         | [Showcase](../stories/ui/ShowcasePage.vue), [component examples](../stories/ui/ComponentLab.vue)                                                                                                                                  | [Nuxt app](../playground/app/app.vue), [Welcome story](../stories/Welcome.stories.ts), [installation example](../stories/ui/StartGuide.vue)                  |
| Documentation and navigation | [Stories](../stories/), [preview](../.storybook/preview.ts), [manager](../.storybook/manager.ts)                                                                                                                                  | [Framework configuration](../.storybook/main.ts), [browser checks](../tests/browser/stories.spec.ts)                                                         |
| Custom elements              | [Web entry](../web/index.ts), [DOM helpers](../web/base.ts), [shadow styles](../web/shadow.css), [JSX declarations](../web/integrations/react.d.ts)                                                                               | [Package manifest](../web/package.json), [web build](../vite.config.web.ts), [web checks](../scripts/check-web.mjs), [web consumer](../scripts/test-web.mjs) |
| Vue distribution             | [Package manifest](../package.json), [Vite entry](../scripts/bundle.ts), [build config](../vite.config.package.ts)                                                                                                                | [Declaration config](../tsconfig.build.json), [package checks](../scripts/check-package.mjs), [consumer harness](../scripts/test-consumer.mjs)               |

### Follow one field into a consuming application

A person sees an error beneath `KcTextField` but a screen reader misses the message. Begin in [the input](../components/KcTextField.vue) and inspect the actual input element. Follow the `control` slot data back to `KcFieldFrame`. Its description combines the caller’s IDs with the hint and error IDs. Correct the shared association there if it is lost across fields.

Exercise a switch and a radio group as well as the text field. The switch uses a single native checkbox. The radio group uses a fieldset and legend. Confirm the visible label, required state, native name, emitted value and both descriptions. Then compare [the controlled story](../stories/TextField.stories.ts) and the installed package. If the published behavior differs, inspect the package entry, declarations and stylesheet before editing a second component.

<a id="foundations"></a>

## 3. Work with tokens, type, styles and icons

### Theme boundaries

Zamrud in Suria is the root default. See [the theme guide](themes.md) for all six collections, their color stories and the Suria and Purnama modes. A nested `KcTheme` inherits any omitted choice from its nearest Vue parent. A bare wrapper inherits the surrounding CSS. Set both `data-kc-theme` and `data-kc-mode` together on a document root. Keep legacy `theme="siang"` and `theme="malam"` working as Zamrud modes.

Each `useTheme('zamrud', 'suria')` call owns separate theme and mode refs, a computed token set and a mode toggle. It performs no automatic storage or document writes. Share one instance deliberately when two controls should stay synchronized. If an app persists a choice, keep the first client render consistent with the server and isolate state per request.

### Change a token once

Edit `design-tokens/themes.json` for Zamrud and shared roles, `design-tokens/palettes.json` for per-mode overrides and `design-tokens/foundations.json` for shared scales. Assign each palette to one collection in [collections.json](../design-tokens/collections.json) by the subject that inspired its colors. Keep [gallery descriptions](../stories/ui/themeGuide.ts) and [artwork](../stories/ui/ThemeArt.vue) aligned with the guide. Use details of the craft or landscape and avoid assigning palettes to places or communities. The gallery uses collections for navigation. Keep the Vue theme and mode independent. Give every palette the same keys. Choose a role based on the surface and foreground that will use it.

```sh
npm run tokens:generate
npm run tokens:check
npm test -- tests/core.spec.ts
```

Review the generated [CSS](../assets/css/tokens.css) and [TypeScript](../composables/generated/tokens.ts) together. Fix an unexpected difference in the JSON or generator. Keep both generated files with the change. The drift check compares generated output with local inputs. Contrast tests cover selected opaque pairs. Gradients, alpha, images, focus and disabled states still need visual review.

### Size and composition

- Type, space and radii mostly use `rem`. Preserve the browser’s base font preference. Test a larger root size, zoom, long names and a narrow viewport independently.
- `KcIcon` takes a numeric size in CSS pixels and defaults to 24. Avoid changing the meaning of existing numeric props. Read rendered dimensions for positioning because a CSS value can contain relative units or a calculation.
- [The CSS index](../assets/css/index.css) groups styles by family. [The full entry](../assets/styles.css) also loads the four font families shown in the [type samples](../stories/ui/TypeSpecimen.vue). For partial imports include styles used by nested controls. For example, a dismissible alert uses content, action and icon rules alongside the foundations.
- Selectors use the project prefix. There is no separate generated scoped bundle or runtime px/rem switch. If either becomes necessary, specify default behavior, overrides and compatibility first. Check unrelated page elements, nested components, popups outside their parent, keyframes and font faces.
- Respect reduced motion. [Action styles](../assets/css/actions.css) animate the spinner only when motion is allowed. Feedback should still make sense when animation stops.

### Add a glyph or brand asset

Add an original path to `utils/icons.ts` and use the resulting `IconName` type. Draw on the 24-unit grid with the renderer’s rounded stroke and `currentColor`. Keep paths unique and check familiar sizes alongside existing icons. Test search, snippet copying and the manual selection fallback when clipboard access is denied.

The first eight gallery entries are `wau`, `bunga`, `songket`, `ketupat`, `gasing`, `perahu`, `padi` and `pelita`. The remaining names sort alphabetically. The npm brand entry exposes `kencana-vue/brand/mark.svg`. The wordmark, large illustration and woven border support the showcase. For a new downloadable asset, review ownership, the package file list, export path and installed URL. Keep font licenses current when changing fonts.

<a id="components"></a>

## 4. Choose and extend components

The [inventory](../design-system-coverage.json) connects each public Vue component to a file, story, test and stylesheet. The web build checks each matching `kc-` tag. Use the [usage examples](usage.md) for composition and the [custom element API](../web/README.md#api-guide) for properties, events and slots. The Vue examples below use Vue model and slot conventions. Shared helpers such as `KcFieldFrame` remain internal.

| User intent                         | Choose                           | Contract to preserve                                                                                                                                          |
| ----------------------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Run a named action                  | `KcButton`                       | Visible default slot, optional leading and trailing icons, one click event. Defaults to `type="button"`. Loading keeps the label and disables this button.    |
| Run a compact action                | `KcIconButton`                   | Supply the action in `label`. Use `KcIcon` for a symbol without an action.                                                                                    |
| Enter text                          | `KcTextField` or `KcTextarea`    | String model. Choose a text field for one line and a textarea for line breaks. Route native input attributes to the control.                                  |
| Choose one value                    | `KcRadioGroup` or `KcSelect`     | String model and unique `KcOption.value` strings. Use radios for a short visible list. Reserve the empty string for a select placeholder.                     |
| Record a choice or change a setting | `KcCheckbox` or `KcSwitch`       | Boolean model. Use a checkbox for a choice in a submission and a switch for a setting that takes effect immediately.                                          |
| Group related information           | `KcCard`                         | Optional media, header and footer slots surround the body. Put actions in native controls inside the card.                                                    |
| Identify someone or report a state  | `KcAvatar` and `KcBadge`         | Keep full names available when an image fails. Mark redundant avatars decorative. Include readable status text even with a colored dot.                       |
| Move between related views          | `KcTabs`                         | Accessible group label and stable item values matching named slots. An unavailable selection displays the first enabled tab.                                  |
| Reveal an answer                    | `KcAccordion`                    | One string value identifies the expanded item. An empty string closes all. Choose the heading level to match the page.                                        |
| Report a change                     | `KcAlert`                        | A polite status is the default. Reserve `urgent` for time-sensitive interruptions. The parent handles `dismiss` and visibility.                               |
| Show ongoing work                   | `KcProgress` or `KcSpinner`      | Use a labeled percentage when known. Progress clamps to 0–100 and rounds only the displayed number. Give an indeterminate spinner a label or adjacent status. |
| Request a focused decision          | `KcDialog`                       | Boolean model, visible title and default or footer slots with a `close` callback. Check Escape and focus return in a browser.                                 |
| Compare records or change pages     | `KcDataTable` and `KcPagination` | Supply a caption, column keys and stable row IDs. Keep sort and page state in the parent when coordinating controls. Pages start at one.                      |
| Apply a palette or render a symbol  | `KcTheme` and `KcIcon`           | Theme state remains local. Label meaningful standalone symbols. Hide decorative symbols from assistive technology.                                            |

### Sorting and pagination

[The table](../components/widget/KcDataTable.vue) sorts a copy of the supplied rows. A sortable heading cycles through ascending, descending and the original order. `v-model:sort` accepts a `KcSort` object or `null`. Missing values stay last. Numbers sort numerically in their own group. Strings and booleans compare as text with an English numeric collator. In ascending order the numbers come first. Check locale expectations before promising language-specific ordering.

Use `rowKey` when IDs come from another field. A `cell-<key>` slot receives the row, column and value. Check the empty slot, equal values, missing fields and repeated sorts. When the parent supplies one page at a time, the table can only sort that page. For global order, sort before slicing or ask the server for ordered pages. Keep a single owner for sorting.

[Pagination](../components/widget/KcPagination.vue) bounds the displayed page when results shrink. Reconcile the parent’s page and query too. When a filter resets the results, test the last page, zero matches and a return to the first page.

### Add or change a public component

1. Search the component, shared type, CSS selectors, model events and callers. Review the nearest stories and tests before choosing a new prop or variant.
2. Define defaults, native semantics, value types, slot data and events. Decide how controlled and omitted values behave. Test an external update after a user interaction.
3. Register the custom element in `web/index.ts` and update `web/integrations/react.d.ts`. Put the Vue implementation in `components/` or `components/widget/`. Export through the matching index. Expose consumer-facing types through `index.ts`. Keep implementation helpers private.
4. Add family CSS to the index and `web/shadow.css` when needed. Check all callers of a shared class in both modes, including loading, disabled, focused, empty and error states where applicable.
5. Add an interactive story and observable tests. Update the inventory, public README list and relevant examples. Confirm any public entry and asset in an installed tarball.
6. For a breaking change, record the previous behavior, migration and replacement example before release.

<a id="accessibility"></a>

## 5. Check accessibility, small screens and server rendering

### Check the interaction a person will use

| Scenario                 | Try this                                                                              | Expected behavior                                                                                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Submit a form            | Type, clear, enter an invalid value, correct it and submit using the keyboard         | The field keeps its label. The hint and error are associated with the right control. Guard the form handler against repeat submissions through other paths. |
| Use several radio groups | Render two instances together, change one and inspect submitted form data             | Different groups have distinct names. Selecting an option affects only its group. Disabled choices stay unavailable.                                        |
| Navigate tabs            | Use Left, Right, Home and End with one disabled tab, then try right-to-left direction | Focus and selection move together. Arrows respect direction, skip unavailable choices and wrap. The visible panel matches the selected tab.                 |
| Use a modal              | Open from a button, tab through it, press Escape, reopen and close using the footer   | The dialog has a name, focus stays inside while open and returns to the trigger on dismissal. The bound value follows native close.                         |
| Read a table             | Use the keyboard to reach the scroll region and then a sortable heading               | Sorting announces its direction on the active heading. At small widths the table can scroll within its region.                                              |
| Receive feedback         | Try a status, an urgent error and loading with motion reduced                         | The message is understandable without color or animation. A nearby text label avoids repeated announcements.                                                |

Prefer native buttons, inputs, selects and dialogs. Keep a visible keyboard focus indicator. A small glyph can sit inside a larger control. Check the actual hit area, spacing between targets and accidental activation on touch. If a specification produces unreadable text or a hard-to-use target, record the conflict and test the proposed adjustment across palettes.

For an overlay inside [the native dialog](../components/KcDialog.vue), verify that every interactive descendant remains reachable. Content moved to the document body can fall outside the modal’s active subtree and lose local theme variables. Check stacking, clipping, scroll position and focus before choosing where to mount a future popover.

### Inspect layout and hydration

- Start at 390 CSS pixels and desktop width. Try an unbroken name, a translated label, a missing image and increased default text size. Keep the page within the viewport while allowing intentional scrolling inside a table or tab strip.
- Inspect the component canvas and the full documentation page separately. A code block or generated argument table can widen the page even when the control fits.
- Keep IDs deterministic with Vue’s `useId()`. Storybook gives each Vue root an ID prefix so multiple examples can share one document. Check a second instance for label and panel collisions.
- Keep DOM access behind a mounted element, event or client lifecycle hook. Clean up timers, observers and listeners. Avoid starting recurring work during server rendering. Check server markup, hydration warnings and the first interaction after hydration separately.

<a id="storybook"></a>

## 6. Maintain Storybook and the playground

Run `npm run storybook` for [Storybook](http://localhost:6006) and `npm run dev` for [Nuxt](http://localhost:3000). The overview is shared. Compare both hosts when an issue involves navigation, icons, typography or palette switching.

### Choose a documentation surface

| Purpose                         | Pattern                                                                                                                                                                                              |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Learn the package               | Keep installation instructions consistent across the README, [start guide](../stories/ui/StartGuide.vue) and package exports. Include real imports, state and handlers.                              |
| Choose between related controls | Explain the decision once in a family guide. Compare hierarchy, user intent, accessibility, shared state and combinations. Link individual API examples.                                             |
| Learn a component API           | Describe props, defaults, events, slots, value types and limitations in Docs. Give the Playground useful starting values and live controls.                                                          |
| Review visual states            | Use [the button matrix](../stories/Button.stories.ts) as a model. Group variants, sizes and disabled or busy states. Keep comparable examples aligned in both modes and let columns stack on mobile. |
| Try a complete flow             | Use a small working example with a parent model, validation and completion. Keep preview-only layout and example data out of the library bundle.                                                     |

### Preserve discoverability and synchronization

1. Preserve story titles and export names when reordering. They contribute to stable story IDs used by links and browser checks. Adjust `options.storySort.order` in [preview configuration](../.storybook/preview.ts). Keep Overview, Design System, Components and Widgets in that order.
2. Inspect [manager configuration](../.storybook/manager.ts) for branding and panel visibility, and [preview styles](../.storybook/preview.css) for the rendered canvas. Manager CSS cannot fix an input in the preview frame.
3. Follow [the select story](../stories/Select.stories.ts). Read `useArgs()` inside the story render function, bind the current args and write changes back through the updater. For named models, update the matching key, such as `sort`. Keep palette changes in the global toolbar.
4. Hide controls for fixed comparisons, the gallery and pages that manage their own examples. For a documented prop without a useful editor, disable its control while retaining the API row. Avoid a second local model that drifts away from Controls.
5. Change a value in Controls, change it again in the preview, then use Reset. Check the manager and Docs views. In automation, wait for the rendered state and, where applicable, the manager’s URL args to reflect each edit before the next action.
6. After structural changes, inspect `storybook-static/index.json` from a fresh build. Verify that the manager opens the welcome page, the wordmark loads, and the Controls panel remains available for interactive examples.

<a id="verification"></a>

## 7. Verify changes and investigate regressions

Use the Node version in [the version file](../.nvmrc) and install from the lockfile with `npm ci` in a fresh checkout. Record existing failures before making changes. For focused work, select the tests closest to the behavior.

| Area                                     | First evidence                                           | Additional check                                                                     |
| ---------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Theme, actions, feedback, cards, avatars | [Core tests](../tests/core.spec.ts)                      | Suria and Purnama, reduced motion, keyboard focus and readable status                |
| Fields                                   | [Form tests](../tests/forms.spec.ts)                     | Native submission, browser validation and two independent instances                  |
| Tabs, accordion, dialog, pagination      | [Navigation tests](../tests/navigation.spec.ts)          | Real browser focus, Escape, disabled items and shrinking result sets                 |
| Data tables                              | [Table tests](../tests/table.spec.ts)                    | Stable ordering, sort reset, correct row after sorting and narrow scroll region      |
| Icons and gallery                        | [Icon tests](../tests/icons.spec.ts)                     | Search, accessible names, copy denial, smallest rendered glyphs                      |
| Stories or examples                      | [Browser tests](../tests/browser/stories.spec.ts)        | Rebuild Storybook, review both modes and check copyable snippets in an application   |
| Markdown or package contents             | Formatting, local links, file paths and npm script names | Check the packed file list, then compile changed public examples against the archive |

### Run checks in dependency order

```sh
npm test -- tests/forms.spec.ts
npm run check
npm run build
npm run build-storybook
npx playwright install chromium
npm run test:storybook:smoke
npm run test:web
npm run test:consumer
```

The first command illustrates a focused run. Install Chromium once per browser revision. [Playwright configuration](../playwright.config.ts) uses port 4182 for the local static preview. Check for a port conflict before starting another run.

- `npm run check` covers formatting, lint, TypeScript, Vitest, both library builds and package checks. The library build checks for stale generated tokens. `npm run build` separately builds the Nuxt playground.
- The Storybook smoke suite reads the existing static build. Rebuild before testing. It visits story entries at 390px, runs accessibility checks on the overview and theme gallery in both modes and exercises selected interactions. It does not compare screenshot baselines or audit every Docs page.
- The local coverage checker compares public `Kc` export names with the inventory, verifies file references and checks that stories and tests mention the component. Review the actual assertions and variants before claiming coverage.
- Test production behavior when development and production differ. A browser running against the source checkout cannot establish what a clean installation receives.

### Recognize recurring failures

| Symptom                                                 | Investigation                                                                                                                                                                 |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A field appears correctly but the test cannot find it   | Inspect the accessibility tree. A decorative required marker can change label text. Locate the textbox by role and accessible name, then check the description IDs.           |
| A sorting test reads unrelated rows                     | Scope assertions to the table with the expected accessible caption. Storybook can mount other tables in the same document. Check both row order and `aria-sort`.              |
| The dialog stays open or focus disappears               | Compare the bound model, native `open` property and close event timing. Exercise a rapid close and reopen. jsdom stubs cannot establish real modal behavior.                  |
| A story works until Reset                               | Trace the model event through the story updater. Check for an independent ref and wait for the manager to acknowledge the previous change.                                    |
| The static preview reports a Vue file as unexpected JSX | Inspect the Vue plugin in the Storybook Vite configuration. The package and Nuxt builds use separate configuration paths.                                                     |
| A control is unstyled in an installed app               | Check the explicit stylesheet import, child component styles, inherited variables, loaded fonts and network responses. Compare computed CSS with the working story.           |
| Local TypeScript passes but consumers fail              | Inspect the emitted declaration paths, missing event types and any references to unshipped source or JSON. Run the strict consumer check before changing type-check settings. |

<a id="packaging"></a>

## 8. Verify the npm packages in consumers

### Framework-independent web package

Run `npm run build:web` to build `web/dist/`. The [web consumer](../scripts/test-web.mjs) runs with `npm run test:web`. It packs that build and installs it in a clean Vite project without Vue. It exercises both module formats, server imports, strict JSX declarations, all tags, all palette and mode pairs, form submission, a dialog, navigation, sorting and React updates. Run `npm run pack:web` to rebuild and create the local archive.

The web package has no runtime dependencies. Call `defineKencana()` from `@kencana/web` in the browser. React 19 users can select `@kencana/web/react` for JSX types. Both entries have the same runtime. The CSS, icons and tokens subpaths work independently. The browser attaches the shadow DOM. A successful Node import alone establishes no rendering or hydration support. See the [web guide](../web/README.md) for integration examples and [roadmap](../ROADMAP.md) for remaining work.

### Vue package

The runtime peer is Vue `^3.5.0`. The root export contains components, public types, icons, foundation values, themes and `useTheme`. Vue stays external to the library build. Vite emits ES modules and CommonJS. `vue-tsc` emits declarations separately.

| Public import                                           | Intended use                                                          |
| ------------------------------------------------------- | --------------------------------------------------------------------- |
| `kencana-vue`                                           | Compiled Vue API, named exports and type imports                      |
| `kencana-vue/css`                                       | Complete stylesheet with embedded fonts                               |
| `kencana-vue/css/index.css`                             | Family styles with fallback fonts when the app supplies no font faces |
| `kencana-vue/css/tokens.css`                            | CSS variables for a custom surface                                    |
| `kencana-vue/tokens`                                    | Resolved foundation and palette values without a Vue import           |
| `kencana-vue/tokens/{themes,palettes,foundations}.json` | Source JSON for tooling                                               |
| `kencana-vue/brand/mark.svg`                            | Bunga Emas logo                                                       |

Import styles once in the app entry or put `'kencana-vue/css'` in the Nuxt `css` array. Use explicit component imports. A minimal Vue consumer can keep the selected palette and dialog state together.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { KcButton, KcDialog, KcTheme, useTheme } from 'kencana-vue'
import 'kencana-vue/css'

const { theme, mode, toggle } = useTheme('zamrud', 'suria')
const open = ref(false)
</script>

<template>
  <KcTheme :theme="theme" :mode="mode">
    <KcButton variant="secondary" @click="toggle">
      {{ mode === 'suria' ? 'Switch to Purnama' : 'Switch to Suria' }}
    </KcButton>
    <KcButton icon="wau" @click="open = true">View workshop</KcButton>
    <KcDialog v-model="open" title="Wau making">
      Meet at the craft studio.
      <template #footer>
        <KcButton @click="open = false">Close</KcButton>
      </template>
    </KcDialog>
  </KcTheme>
</template>
```

### Inspect the Vue archive

```sh
npm run build:package
npm run package:check
npm pack --ignore-scripts --dry-run
npm run test:consumer
npm pack
```

The dry run uses the outputs just built. Normal `npm pack` invokes `prepack` to rebuild and validate. Inspect the file list for declarations, styles, font notices, token JSON, the mark, README and both public guides. Confirm `docs/AI_CONTEXT.md` stays excluded. Do not include local configuration, build caches, credentials, private screenshots or test fixtures in the archive.

[The consumer harness](../scripts/test-consumer.mjs) packages the existing build, installs it in a temporary Vue/Vite app and checks ES module and CommonJS exports, server rendering, strict Vue templates with `skipLibCheck: false`, the production build and a 390px Chromium session. It checks the brand token and color scheme across every theme and mode, button styling, dialog dismissal, focus return and errors.

When validating a specific release, install that exact archive in a clean application outside the checkout. Use no repository aliases or linked dependencies. Exercise the changed API and fonts, icons, CSS, theme nesting and console or network failures. Test Nuxt separately when relevant. The local Nuxt playground imports source, and the automated tarball harness covers Vue/Vite. Neither establishes installed Nuxt hydration across versions.

## Future practices

The following four sections describe options for future work. Kencana currently has local source coverage, tests and packaging. No live design audit, approved screenshot baseline suite, remote release pipeline or MCP server is configured by this guide.

<a id="design-audits"></a>

## 9. If Kencana adopts Figma, track design parity

Use a Kencana-owned design source. Verify access with a read-only operation in the current session. Confirm the exact page, component set, variant, theme and feedback being discussed. When access is unavailable, record what could not be checked. Do not infer approval from a previous screenshot, saved identifier or local inventory.

### Compare like with like

1. Capture one coherent revision. Inventory pages, components, variants, properties, variables, aliases and modes. Check for partial or paginated results. If the file changes mid-capture, repeat the affected comparison.
2. Map design names to Kencana props and semantic roles. Compare primitive values, resolved aliases, spacing, radius, typography, assets and each palette. Pay attention to line height, letter spacing, icon size, parent padding and text wrapping.
3. Compare the rendered component at the same content, size and state. Separate the component from its surrounding layout. Check hover, keyboard focus, disabled, loading, error, empty, long-content and narrow-screen states where they apply.
4. Record intentional differences, especially for text contrast, focus visibility, hit targets, reduced motion and ambiguous responsive behavior. Include the reason, proposed resolution, evidence and review status.
5. Keep raw exports and access details outside the repository. If maintaining a review baseline, generate a separate candidate and inspect additions, removals, reparenting, renamed variants, token changes and unresolved references before accepting it.

### Track status without overstating it

Maintain separate fields for design readiness and implementation coverage. A draft can be implemented experimentally. A ready design can still have missing states. A package-only helper can have excellent test coverage without a corresponding design page.

An expanded record could include the Kencana design reference, last comparison date, relevant modes, variant matrix, implementation links, reviewed exceptions and remaining gaps. Require evidence for every applicable state and an empty gap list before declaring parity. A fingerprint records a reviewed snapshot. A matching fingerprint only establishes agreement with that snapshot. Keep structural checks available even when live design access is unavailable.

<a id="visual-regression"></a>

## 10. If screenshot baselines are added, review every change

Begin with stable story IDs and an explicit case list. Pick cases that reveal real failures, such as the button matrix, a long validation message, a dialog with focus, a sorted table and an icon gallery with a filtered result. Include Suria and Purnama, desktop and narrow widths, and an increased text size where wrapping matters.

- Pin operating system, browser revision, fonts, viewport, device scale and rendering settings. Match the browser image to the Playwright version if using containers. Record intentional changes of environment.
- Use fixed data, dates, network fixtures and animation preferences. Wait for fonts, images and the intended state. A stable empty frame can pass a pixel comparison, so assert meaningful content first.
- Run comparisons without writing reference images. Keep expected, actual and difference images together with the story ID, accessibility result, console errors and trace.
- Inspect each difference. Look for clipped labels, misplaced overlays, invisible icons, wrong palette inheritance, changed focus treatment and unexpected scrollbars. A disappearing accessibility finding can mean the affected element disappeared too.
- Update only approved cases and record the reason. Review renamed stories, orphaned images and new variants without cases. Re-run the comparison from the accepted baseline and exercise keyboard and pointer behavior separately.

Keep this optional until maintainers agree on a reproducible environment, ownership of baseline reviews and the treatment of existing differences.

<a id="delivery"></a>

## 11. If automated delivery is introduced

### Build a trustworthy pipeline

Use the same Node and npm assumptions as the checkout. Install from the lockfile, check generated files and types, run focused tests, build the package and documentation, and pass the actual outputs to downstream checks. A consumer job should install the artifact intended for delivery. A preview should serve the matching Storybook build.

If a pipeline stalls or reports a dependency cycle, inspect its effective configuration, including shared rules, injected stages and artifact dependencies. Confirm which source revision and job produced each artifact. Keep the ability to build and review a change separate from the authority to publish it.

### Review dependencies

Identify whether a dependency is a runtime peer, bundled code, build tool or test tool. For a reported problem, inspect the actual report, resolved version, dependency path and affected artifact. A passing job can still produce a report with findings. A production-only check leaves development dependencies outside its scope.

Prefer a compatible direct update or a targeted upstream fix. Review lockfile changes and repeat the relevant tests. Keep Playwright, `playwright-core`, Chromium and any future container version aligned. If the accessibility checker and the test runner disagree about the Page type, inspect which version of `playwright-core` each resolves. After font or bundled dependency changes, check notices and the archive. Avoid hiding a finding with an unexplained override.

### Version, verify and recover

Both packages currently use `UNLICENSED`. Confirm ownership, license, intended audience, access level, registry and permission before a first publication. Local packaging reserves no npm name.

1. Define how fixes, features, deprecations and breaking changes affect versions, including the policy while the library is below 1.0. Review changes to CSS roles, slots, event timing, imports and peer requirements alongside TypeScript signatures.
2. If versions are derived from commits, exercise the analyzer and release-note generator against the final merged or squashed message. Cover scopes, breaking markers and entries that should produce no release. Check the commits since the last accepted tag.
3. Validate the candidate archive and migration examples. Confirm that package and lockfile versions agree. After an authorized release, verify the remote source revision, tag, registry version, intended distribution tag and release notes independently.
4. Download the exact published archive using the intended access level. Compare integrity and contents, install into clean consumers, and verify that published documentation describes the installed version. Test public access without inherited credentials when public access is intended.
5. If a release is skipped, inspect the selected revision, message parsing and previous tag. Use the pipeline containing the correction. If delivery stopped partway, check what was already published before retrying. Correct a broken published artifact in a new version and document the migration.

<a id="handoff"></a>

## 12. AI tooling, optional MCP integration and handoff

### Use this guide during maintenance

Begin with the user’s observable problem. Check the current branch, uncommitted work, affected exports and installed version. Preserve unrelated edits. Search for an existing component and its callers before inventing another variant. Prefer public imports in consumer examples, native browser semantics and the smallest fix supported by a regression test.

Keep this guide aligned with the code. When a new lesson matters, record the symptom, decision, source path, regression case and verification method. Update public instructions in [usage](usage.md) or [maintenance](maintenance.md) when consumers or maintainers need them. Keep secrets, personal machine paths, private designs and account history out of examples and logs.

### If a Model Context Protocol server is useful later

Start with read-only questions, such as which component fits a task, what values a prop accepts or which token supplies a surface. Build answers from current exports, types, reviewed stories and token data. Include the installed version and distinguish documented support from a suggestion. A separate public integration guide can expose the intended API without bundling this repository-only file.

Resolve resources relative to the installed executable. Supply runtime dependencies and required notices through a reproducible build. In a fresh directory, launch the installed entry with no access to the source tree. Verify initialization and version, list available tools, call one real component lookup, read a token resource and exercise an unknown name. Check that diagnostic output does not corrupt the protocol stream.

### Leave a useful handoff

A short handoff should let the next person reproduce the result without the original chat.

| Record            | Include                                                                                                                        |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Problem and scope | Affected user, route or story, inputs, previous result and expected result                                                     |
| Decision          | Chosen behavior, affected themes and variants, compatibility implications and any unresolved design question                   |
| Change            | Source files, generated outputs, documentation, tests and any unrelated work deliberately preserved                            |
| Evidence          | Commands actually run, results, browser and viewport, installed archive version and remaining gaps                             |
| Delivery          | Distinguish local edits, commits, remote state, package publication and hosted documentation. Report only verified milestones. |

Before any requested commit, review the exact staged files for unrelated changes, credentials and generated noise. Keep publishing and external communication subject to the owner’s instructions. Leave an actionable next check for each unresolved issue.
