# Kencana · AI project guide

Kencana is an independent design system for the web. Its users include people working with forms and tables, designers comparing states, and developers installing `@kaikid/kencana`. A change is ready when it solves the reported problem in the place where the person encountered it.

Start with the [README](../README.md) for setup, [roadmap](../ROADMAP.md) for planned work, [usage guide](usage.md) for custom elements and consumer examples and [maintenance guide](maintenance.md) for routine tasks. This guide connects design decisions to source files and regression checks. It stays in the repository through [the documentation package exclusion](.npmignore).

**Current implementation** · [Identity](#identity) · [Source map](#source-map) · [Foundations](#foundations) · [Components](#components) · [Accessibility](#accessibility) · [Storybook](#storybook) · [Verification](#verification) · [Packaging](#packaging)

**Design reviews and delivery** · [Design audits](#design-audits) · [Visual regression](#visual-regression) · [Delivery](#delivery) · [AI tools and handoff](#handoff)

<a id="identity"></a>

For new Web Component examples use [WebSample](../stories/ui/WebSample.ts) with [copyable code](../stories/ui/webExamples.ts). Keep options as properties. Exercise each registration in the installed consumer and check the demo in its own story and in the component gallery. Review the CSS and font budgets when changing shadow styles or `scripts/build-fonts.mjs`.

## 1. Preserve the Malaysian identity

The wau bulan illustration, its crescent tail, the Bunga Emas logo and the songket-inspired border give Kencana a recognizable silhouette. The default Zamrud theme pairs a deep green ground with ivory, warm gold and terracotta. Cormorant Upright sets the Rumi title through `--kc-title`. Noto Naskh Arabic sets Jawi through `--kc-jawi`. Keep Jawi spacing natural and isolate right-to-left runs. Cormorant Garamond sets smaller headings. DM Sans carries labels, instructions and longer passages.

- Keep decorative detail in brand artwork and generous spaces. Leave room for short labels, focus rings, validation text and touch targets in dense controls.
- Select colors by purpose. Use `--kc-gold-ink` for small accent text on a suitable surface. The decorative gold token has a different job. Check text against the actual background in both modes.
- Preserve the names of Malaysian motifs in search results and code. Give functional controls action names. A user should hear “Save workshop” even if the button shows a flower.
- Keep the public identity consistent across the Nuxt app, Storybook, package and examples. Use `kc-` for element names and CSS classes, `Kc` for class names and `--kc-` for properties. Keep personal work independent of employer assets, package scopes, issue trackers, internal links and registry settings.

### Start from a symptom

1. Record the affected page or story, model value, theme, mode, viewport, input method and expected result. For a consuming app, capture its installed package version and CSS import.
2. Reproduce the smallest failing case. Compare the custom element, Vue component, story, Nuxt example and installed package as needed. Identify the first point where behavior changes.
3. Read shared code and its other callers before editing. Preserve public values, event names, slot data, import paths and defaults unless a change to that contract is intentional.
4. Add a regression case and a nearby case that must continue working. Record which surfaces you exercised and any open questions.

<a id="source-map"></a>

## 2. Find the owner of a change

Paths start at the repository root. `web/index.ts` defines the API of `@kaikid/kencana`. The Vue components in `components/` serve the playground and Storybook. Check the installed custom elements when verifying package behavior.

| Concern                      | Start here                                                                                                                                                                                                               | Check alongside it                                                                                                                          |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Public elements              | [Web entry](../web/index.ts), [DOM helpers](../web/base.ts), [shadow styles](../web/shadow.css)                                                                                                                          | [JSX declarations](../integrations/react.d.ts), [shared types](../types/), [coverage inventory](../design-system-coverage.json)             |
| Vue previews                 | [Demo components](../components/index.ts), [widgets](../components/widget/index.ts)                                                                                                                                      | [Interactive examples](../stories/ui/ComponentLab.vue), [copyable snippets](../stories/ui/webExamples.ts)                                   |
| Form labels, IDs and errors  | [Form elements](../web/forms.ts), [form contracts](../types/forms.ts)                                                                                                                                                    | [Form styles](../assets/css/forms.css), [web tests](../tests/web-forms.spec.ts), [preview fields](../components/KcFieldFrame.vue)           |
| Theme and typography         | [Foundations](../design-tokens/foundations.json), [Zamrud](../design-tokens/themes.json), [palettes](../design-tokens/palettes.json), [collections](../design-tokens/collections.json), [theme element](../web/theme.ts) | [Token generator](../scripts/tokens.mjs), [base styles](../assets/css/base.css), [contrast tests](../tests/core.spec.ts)                    |
| Icons and identity           | [Icon paths](../utils/icons.ts), [icon renderer](../web/actions.ts), [artwork](../assets/brand/)                                                                                                                         | [Gallery](../stories/ui/IconGallery.vue), [icon tests](../tests/icons.spec.ts), [font notices](../THIRD-PARTY-NOTICES.md)                   |
| Interactive examples         | [Showcase](../stories/ui/ShowcasePage.vue), [component examples](../stories/ui/ComponentLab.vue)                                                                                                                         | [Nuxt app](../playground/app/app.vue), [Welcome story](../stories/Welcome.stories.ts), [installation example](../stories/ui/StartGuide.vue) |
| Documentation and navigation | [Stories](../stories/), [preview](../.storybook/preview.ts), [manager](../.storybook/manager.ts)                                                                                                                         | [Framework configuration](../.storybook/main.ts), [browser checks](../tests/browser/stories.spec.ts)                                        |
| Package distribution         | [Package manifest](../package.json), [build config](../vite.config.package.ts), [declaration config](../tsconfig.build.json)                                                                                             | [Package checks](../scripts/check-package.mjs), [consumer harness](../scripts/test-consumer.mjs)                                            |

### Follow one field into a consuming application

If an error beneath `kc-text-field` goes unannounced, inspect the input inside its shadow root. In [the shared field code](../web/forms.ts), check how the field associates `aria-describedby` with the visible hint and error nodes. Inspect `aria-invalid` and the validity state set through `ElementInternals`. Check that an independent field on the same page retains its own associations.

Exercise a switch and a radio group as well as the text field. Confirm the visible label, required state, submitted form data, `kc-change` detail and focus behavior. Then compare [the preview](../stories/TextField.stories.ts) with the installed package. Trace preview-specific issues through the [Vue field frame](../components/KcFieldFrame.vue).

<a id="foundations"></a>

## 3. Work with tokens, type, styles and icons

### Theme boundaries

Zamrud in Suria is the root default. See [the theme guide](themes.md) for all six collections, their color stories and the Suria and Purnama modes. The `theme` attribute names a palette and `mode` takes `suria` or `purnama`. A nested `kc-theme` inherits an omitted setting from its parent. For a document-wide palette, set `data-kc-theme` and `data-kc-mode` together on the root element.

The [preview composable](../composables/useTheme.ts) keeps theme and mode state local to each call. The [playground](../stories/ui/ShowcasePage.vue) reads its query parameters and [Storybook](../stories/ui/storyTheme.ts) uses the globals `collection`, `theme` and `mode`. Test the same combination in both hosts.

### Change a token once

Edit `design-tokens/themes.json` for Zamrud and shared roles, `design-tokens/palettes.json` for per-mode overrides and `design-tokens/foundations.json` for shared scales. Assign each palette to one collection in [collections.json](../design-tokens/collections.json) by the subject that inspired its colors. Keep [gallery descriptions](../stories/ui/themeGuide.ts) and [artwork](../stories/ui/ThemeArt.vue) aligned with the guide. Use details of the craft or landscape and avoid assigning palettes to places or communities. The gallery uses collections for navigation. Keep theme and mode independent. Give every palette the same keys. Choose a role based on the surface and foreground that will use it.

```sh
npm run tokens:generate
npm run tokens:check
npm test -- tests/core.spec.ts
```

Review the generated [CSS](../assets/css/tokens.css) and [TypeScript](../composables/generated/tokens.ts) together. Fix an unexpected difference in the JSON or generator. Keep both generated files with the change. The drift check compares generated output with local inputs. Contrast tests cover selected opaque pairs. Gradients, alpha, images, focus and disabled states still need visual review.

### Size and composition

- Type, space and radii mostly use `rem`. Preserve the browser’s base font preference. Test a larger root size, zoom, long names and a narrow viewport independently.
- `kc-icon` takes a numeric size in CSS pixels and defaults to 24. Avoid changing the meaning of numeric attributes. Read rendered dimensions for positioning because a CSS value can contain relative units or a calculation.
- [The CSS index](../assets/css/index.css) groups styles by family. [The full entry](../assets/styles.css) also loads the four font families shown in the [type samples](../stories/ui/TypeSpecimen.vue). For partial imports include styles used by nested controls. For example, a dismissible alert uses content, action and icon rules alongside the foundations.
- Selectors use the project prefix. There is no separate generated scoped bundle or runtime px/rem switch. If either becomes necessary, specify default behavior, overrides and compatibility first. Check unrelated page elements, nested components, popups outside their parent, keyframes and font faces.
- Respect reduced motion. [Action styles](../assets/css/actions.css) animate the spinner only when motion is allowed. Feedback should still make sense when animation stops.

### Add a glyph or brand asset

Add an original path to `utils/icons.ts` and use the resulting `IconName` type. Draw on the 24-unit grid with the renderer’s rounded stroke and `currentColor`. Keep paths unique and check familiar sizes alongside existing icons. Test search, snippet copying and the manual selection fallback when clipboard access is denied.

The first nine gallery entries are `wau`, `bunga`, `songket`, `ketupat`, `gasing`, `perahu`, `padi`, `pelita` and `anyaman`. The remaining names sort alphabetically. Keep the reserved Bunga Emas logo, the wordmark containing it and demo screenshots out of the npm package. The large illustration and woven border support the showcase. For a new downloadable asset, review ownership, the package file list, export path and installed URL. Keep font licenses current when changing fonts.

<a id="components"></a>

## 4. Choose and extend components

The [inventory](../design-system-coverage.json) links components to their stories, tests and styles. The package check compares the inventory with registered custom element names. Use the [API guide](usage.md#api-guide) for properties, events and slots. Shared preview helpers such as `KcFieldFrame` stay internal.

| User intent                         | Choose                              | Contract to preserve                                                                                                                                          |
| ----------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Run a named action                  | `kc-button`                         | Visible default slot, optional leading and trailing icons, one click event. Defaults to `type="button"`. Loading keeps the label and disables this button.    |
| Run a compact action                | `kc-icon-button`                    | Supply the action in `label`. Use `kc-icon` for a symbol without an action.                                                                                   |
| Enter text                          | `kc-text-field` or `kc-textarea`    | String `.value`. Choose a text field for one line and a textarea for line breaks. Route native input attributes to the control.                               |
| Choose one value                    | `kc-radio-group` or `kc-select`     | String `.value` and unique `KcOption.value` strings. Use radios for a short visible list. Reserve the empty string for a select placeholder.                  |
| Record a choice or change a setting | `kc-checkbox` or `kc-switch`        | Boolean `.checked`. Use a checkbox for a choice in a submission and a switch for a setting that takes effect immediately.                                     |
| Group related information           | `kc-card`                           | Optional media, header and footer slots surround the body. Put actions in native controls inside the card.                                                    |
| Mark a change of subject            | `kc-divider`                        | Add a motif when useful. Hide the separator with `decorative` when it repeats an existing heading.                                                            |
| Identify someone or report a state  | `kc-avatar` and `kc-badge`          | Keep full names available when an image fails. Mark redundant avatars decorative. Include readable status text even with a colored dot.                       |
| Move between related views          | `kc-tabs`                           | Accessible group label and stable item values matching named slots. An unavailable selection displays the first enabled tab.                                  |
| Reveal an answer                    | `kc-accordion`                      | One string value identifies the expanded item. An empty string closes all. Choose the heading level to match the page.                                        |
| Report a change                     | `kc-alert`                          | A polite status is the default. Reserve `urgent` for time-sensitive interruptions. The parent handles `kc-dismiss` and visibility.                            |
| Show ongoing work                   | `kc-progress` or `kc-spinner`       | Use a labeled percentage when known. Progress clamps to 0–100 and rounds only the displayed number. Give an indeterminate spinner a label or adjacent status. |
| Request a focused decision          | `kc-dialog`                         | Use `.open`, a visible title and an optional footer slot. Handle `kc-close`. Check Escape and focus return in a browser.                                      |
| Compare records or change pages     | `kc-data-table` and `kc-pagination` | Supply a caption, column keys and stable row IDs. Keep sort and page state in the parent when coordinating controls. Pages start at one.                      |
| Apply a palette or render a symbol  | `kc-theme` and `kc-icon`            | Theme state remains local. Label meaningful standalone symbols. Hide decorative symbols from assistive technology.                                            |

### Sorting and pagination

[The table](../web/table.ts) sorts a copy of the supplied rows. A sortable heading cycles through ascending, descending and the original order. `.sort` accepts a `KcSort` object or `null`. Missing values stay last. Numbers sort numerically in their own group. Strings and booleans compare as text with an English numeric collator. In ascending order the numbers come first. Check locale expectations before promising language-specific ordering.

Use `row-key` when IDs come from another field. The `cell-<key>-<id>` slot can replace the content of one cell. Check the empty slot, equal values, missing fields and repeated sorts. When the parent supplies one page at a time, the table can only sort that page. For global order, sort before slicing or ask the server for ordered pages. Keep a single owner for sorting.

[Pagination](../web/navigation.ts) bounds the displayed page when results shrink. Reconcile the parent’s page and query too. When a filter resets the results, test the last page, zero matches and a return to the first page.

### Add or change a public component

1. Search the component, shared type, CSS selectors, model events and callers. Review the nearest stories and tests before choosing a new prop or variant.
2. Define defaults, native semantics, value types, slot data and events. Decide how controlled and omitted values behave. Test an external update after a user interaction.
3. Register the custom element, add its individual registration function and export public types in `web/index.ts`. Update `integrations/react.d.ts` and the preview snippets in `stories/ui/webExamples.ts`. Keep demo code out of the public entry.
4. Add family CSS to the index and `web/shadow.css` when needed. Check all callers of a shared class in both modes, including loading, disabled, focused, empty and error states where applicable.
5. Add an interactive story and observable tests. Update the inventory, public README list and relevant examples. Confirm any public entry and asset in an installed tarball.
6. Run the [consumer checks](#packaging) against a fresh build and verify the example against the installed package.

<a id="accessibility"></a>

## 5. Check accessibility, small screens and server rendering

### Check the interaction a person will use

| Scenario                 | Try this                                                                              | Expected behavior                                                                                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Submit a form            | Type, clear, enter an invalid value, correct it and submit using the keyboard         | The field keeps its label. The hint and error are associated with the right control. Guard the form handler against repeat submissions through other paths. |
| Use several radio groups | Render two instances together, change one and inspect submitted form data             | Each group submits its own named value. Selecting an option affects only its group. Disabled choices stay unavailable.                                      |
| Navigate tabs            | Use Left, Right, Home and End with one disabled tab, then try right-to-left direction | Focus and selection move together. Arrows respect direction, skip unavailable choices and wrap. The visible panel matches the selected tab.                 |
| Use a modal              | Open from a button, tab through it, press Escape, reopen and close using the footer   | The dialog has a name, focus stays inside while open and returns to the trigger on dismissal. The `.open` property follows native close.                    |
| Read a table             | Use the keyboard to reach the scroll region and then a sortable heading               | Sorting announces its direction on the active heading. At small widths the table can scroll within its region.                                              |
| Receive feedback         | Try a status, an urgent error and loading with motion reduced                         | The message is understandable without color or animation. A nearby text label avoids repeated announcements.                                                |

Prefer native buttons, inputs, selects and dialogs. Keep a visible keyboard focus indicator. A small glyph can sit inside a larger control. Check the actual hit area, spacing between targets and accidental activation on touch. If a specification produces unreadable text or a hard-to-use target, record the conflict and test the proposed adjustment across palettes.

For an overlay inside [the native dialog](../web/content.ts), verify that every interactive descendant remains reachable. Content moved to the document body can fall outside the modal’s active subtree and lose local theme variables. Check stacking, clipping, scroll position and focus before choosing where to mount a future popover.

### Inspect layout and hydration

- Start at 390 CSS pixels and desktop width. Try an unbroken name, a translated label, a missing image and increased default text size. Keep the page within the viewport while allowing intentional scrolling inside a table or tab strip.
- Inspect the component canvas and the full documentation page separately. A code block or generated argument table can widen the page even when the control fits.
- Keep label and panel IDs unique within each shadow root. In the demos, use Vue’s `useId()`. Storybook gives each Vue root an ID prefix so multiple examples can share one document. Check a second instance for label and panel collisions.
- Keep DOM access behind a mounted element, event or client lifecycle hook. Clean up timers, observers and listeners. Avoid starting recurring work during server rendering. Check server markup, hydration warnings and the first interaction after hydration separately.

<a id="storybook"></a>

## 6. Maintain Storybook and the playground

Run `npm run storybook` for [Storybook](http://localhost:6006) and `npm run dev` for [Nuxt](http://localhost:3000). The overview is shared. Compare both hosts when an issue involves navigation, icons, typography or palette switching.

### Choose a documentation surface

| Purpose                         | Pattern                                                                                                                                                                                              |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Learn the package               | Keep installation instructions consistent across the README, [start guide](../stories/ui/StartGuide.vue) and package exports. Include real imports, state and handlers.                              |
| Choose between related controls | Explain the decision once in a family guide. Compare hierarchy, user intent, accessibility, shared state and combinations. Link individual API examples.                                             |
| Learn a component API           | Explain custom element attributes, properties, events and slots. Distinguish the preview’s own props from the package API. Give the Playground useful starting values and live controls.             |
| Review visual states            | Use [the button matrix](../stories/Button.stories.ts) as a model. Group variants, sizes and disabled or busy states. Keep comparable examples aligned in both modes and let columns stack on mobile. |
| Try a complete flow             | Use a small working example with a parent model, validation and completion. Keep preview-only layout and example data out of the library bundle.                                                     |

### Preserve discoverability and synchronization

1. Preserve story titles and export names when reordering. They contribute to stable story IDs used by links and browser checks. Adjust `options.storySort.order` in [preview configuration](../.storybook/preview.ts). Keep Overview, Design System, Components and Widgets in that order.
2. Inspect [manager configuration](../.storybook/manager.ts) for branding and panel visibility, and [preview styles](../.storybook/preview.css) for the rendered canvas. Manager CSS cannot fix an input in the preview frame.
3. Follow [the select story](../stories/Select.stories.ts). Read `useArgs()` inside the story render function, bind the current args and write changes back through the updater. For named models, update the matching key, such as `sort`. Use the global toolbar for collection, theme and mode. A link with `globals=theme:bendang;mode:purnama` should select both values.
4. Hide controls for fixed comparisons, the gallery and pages that manage their own examples. For a documented prop without a useful editor, disable its control while retaining the API row. Avoid a second local model that drifts away from Controls.
5. Change a value in Controls, change it again in the preview, then use Reset. Check the manager and Docs views. In automation, wait for the rendered state and, where applicable, the manager’s URL args to reflect each edit before the next action.
6. After structural changes, inspect `storybook-static/index.json` from a fresh build. Verify that the manager opens the welcome page, the wordmark loads, and the Controls panel remains available for interactive examples.

<a id="verification"></a>

## 7. Verify changes and investigate regressions

Use the Node version in [the version file](../.nvmrc) and install from the lockfile with `npm ci` in a fresh checkout. Record existing failures before making changes. For focused work, select the tests closest to the behavior.

| Area                                     | First evidence                                                                                    | Additional check                                                                     |
| ---------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Theme, actions, feedback, cards, avatars | [Web tests](../tests/web.spec.ts), [preview tests](../tests/core.spec.ts)                         | Suria and Purnama, reduced motion, keyboard focus and readable status                |
| Fields                                   | [Form tests](../tests/web-forms.spec.ts), [preview tests](../tests/forms.spec.ts)                 | Native submission, browser validation and two independent instances                  |
| Tabs, accordion, dialog, pagination      | [Navigation tests](../tests/web-navigation.spec.ts), [preview tests](../tests/navigation.spec.ts) | Real browser focus, Escape, disabled items and shrinking result sets                 |
| Data tables                              | [Web table tests](../tests/web-navigation.spec.ts), [preview tests](../tests/table.spec.ts)       | Stable ordering, sort reset, correct row after sorting and narrow scroll region      |
| Icons and gallery                        | [Icon tests](../tests/icons.spec.ts)                                                              | Search, accessible names, copy denial, smallest rendered glyphs                      |
| Stories or examples                      | [Browser tests](../tests/browser/stories.spec.ts)                                                 | Rebuild Storybook, review both modes and check copyable snippets in an application   |
| Markdown or package contents             | Formatting, local links, file paths and npm script names                                          | Check the packed file list, then compile changed public examples against the archive |

### Run checks in dependency order

```sh
npm test -- tests/web-forms.spec.ts
npm run check
npm run build
npx --no-install playwright install chromium firefox webkit
archive=$(npm pack --ignore-scripts --silent)
npm run test:archive -- "$archive"
npm run test:storybook:smoke
npm run test:visual
```

The first command illustrates a focused run. Install each browser once per browser revision. [Playwright configuration](../playwright.config.ts) uses port 4182 for the local static preview. Check for a port conflict before starting another run.

- `npm run check` covers formatting, lint, TypeScript, Vitest, the package build and package checks. The library build checks for stale generated tokens. `npm run build` separately builds the Nuxt playground.
- `test:archive` runs the consumer, print studio, template, bundle, SSR and accessibility checks on one tarball. It builds Storybook before comparing the installed controls with the theme gallery.
- The Storybook smoke suite reads that static build. It visits story entries at 390px, runs accessibility checks on the overview and theme gallery in both modes and exercises selected interactions. It does not compare screenshot baselines or audit every Docs page.
- The package checker compares registered element names with the inventory and verifies the [public API baseline](maintenance.md#protect-the-public-api). Check the linked source, story and test files when adding an element. Review the actual assertions and variants before claiming coverage.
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

## 8. Verify the npm package in a consumer

The root package `@kaikid/kencana` has no runtime dependencies or framework peers. Call `defineKencana()` in the browser. React 19 users can opt into JSX declarations via `@kaikid/kencana/react`. Both entry points have the same runtime. The browser attaches the shadow DOM. A successful server import only verifies that module initialization works without a browser. See the [usage guide](usage.md) for integration examples and the [roadmap](../ROADMAP.md) for remaining work.

| Public import                    | Intended use                                            |
| -------------------------------- | ------------------------------------------------------- |
| `@kaikid/kencana`                | Registration, tag names, types, icons and design tokens |
| `@kaikid/kencana/react`          | Same runtime with React JSX declarations                |
| `@kaikid/kencana/css`            | Complete stylesheet with embedded fonts                 |
| `@kaikid/kencana/css/core.css`   | Tokens and base styles for Web Components               |
| `@kaikid/kencana/css/body.css`   | Optional DM Sans font subsets                           |
| `@kaikid/kencana/css/index.css`  | Family styles and tokens with app-managed fonts         |
| `@kaikid/kencana/css/tokens.css` | CSS variables for a custom surface                      |
| `@kaikid/kencana/tokens`         | Foundation, palette and collection data                 |
| `@kaikid/kencana/tokens/*.json`  | Source JSON for tooling                                 |
| `@kaikid/kencana/icons`          | SVG paths and icon names                                |

The [consumer skill](../skills/use-kencana/SKILL.md) ships with the npm package and supports several coding agents. Keep this repository guide out of npm. Follow the [release procedure](maintenance.md#publish-a-stable-release) for trusted publishing from version tags.

Update the skill alongside changes to components, events, themes, styling, installation or framework integration that affect consumers. Review it against the installed package for every release. Write user-facing notes in `docs/releases/vX.Y.Z.md` for the exact version being shipped, including upgrade steps and any changes to agent guidance.

### Inspect the archive

```sh
npm run build:package
npm run package:check
npm pack --ignore-scripts --dry-run
archive=$(npm pack --ignore-scripts --silent)
npm run test:consumer -- "$archive"
```

The dry run uses the outputs just built. Normal `npm pack` invokes `prepack` to rebuild and validate. Inspect the public declarations in `dist/web/index.d.ts`, the JSX entry, styles, license, font notices, token JSON and usage guide. Confirm that the archive excludes the reserved logo, screenshots, Vue implementation files, internal guidance, local configuration, build caches, credentials and test fixtures.

[The consumer harness](../scripts/test-consumer.mjs) installs one archive in clean HTML, React, Angular and Svelte projects. It exercises ES module and CommonJS imports, strict TypeScript and JSX, and the production build. Chromium checks the embedded fonts, system font fallbacks, HTML controls, form submission, dialog dismissal, navigation, sorting, changes to the theme and mode, and framework updates. See the [compatibility matrix](compatibility.md) for the separate server, accessibility and bundle checks.

When validating a specific release, install that exact archive in a clean application outside the checkout. Use no repository aliases or linked dependencies. Exercise the changed API, fonts, icons, CSS, theme nesting and console or network failures. Test server rendering and hydration separately in the relevant application. The local Nuxt playground uses source components.

## Design reviews and delivery

Use the [visual regression guide](visual.md) to reproduce the reference environment. Kencana already has package tests and a tag-driven npm release workflow. A live design audit and MCP server remain future work.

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

## 10. Review every screenshot change

Begin with stable story IDs and an explicit case list. Pick cases that reveal real failures, such as the button matrix, a long validation message, a dialog with focus, a sorted table and an icon gallery with a filtered result. Include Suria and Purnama, desktop and narrow widths, and an increased text size where wrapping matters.

- Pin operating system, browser revision, fonts, viewport, device scale and rendering settings. Match the browser image to the Playwright version if using containers. Record intentional changes of environment.
- Use fixed data, dates, network fixtures and animation preferences. Wait for fonts, images and the intended state. A stable empty frame can pass a pixel comparison, so assert meaningful content first.
- Run comparisons without writing reference images. Keep expected, actual and difference images together with the story ID, accessibility result, console errors and trace.
- Inspect each difference. Look for clipped labels, misplaced overlays, invisible icons, wrong palette inheritance, changed focus treatment and unexpected scrollbars. A disappearing accessibility finding can mean the affected element disappeared too.
- Update only approved cases and record the reason. Review renamed stories, orphaned images and new variants without cases. Re-run the comparison from the accepted baseline and exercise keyboard and pointer behavior separately.

Run `npm run build-storybook` and `npm run test:visual` with Docker available. The compatibility workflow saves the difference images for review on failure.

<a id="delivery"></a>

## 11. If automated delivery is introduced

### Build a trustworthy pipeline

Use the same Node and npm assumptions as the checkout. Install from the lockfile, check generated files and types, run focused tests, build the package and documentation, and pass the actual outputs to downstream checks. A consumer job should install the artifact intended for delivery. A preview should serve the matching Storybook build.

If a pipeline stalls or reports a dependency cycle, inspect its effective configuration, including shared rules, injected stages and artifact dependencies. Confirm which source revision and job produced each artifact. Keep the ability to build and review a change separate from the authority to publish it.

### Review dependencies

Identify whether a dependency is a runtime peer, bundled code, build tool or test tool. For a reported problem, inspect the actual report, resolved version, dependency path and affected artifact. A passing job can still produce a report with findings. A production-only check leaves development dependencies outside its scope.

Prefer a compatible direct update or a targeted upstream fix. Review lockfile changes and repeat the relevant tests. Keep Playwright, `playwright-core`, Chromium and any future container version aligned. If the accessibility checker and the test runner disagree about the Page type, inspect which version of `playwright-core` each resolves. After font or bundled dependency changes, check notices and the archive. Avoid hiding a finding with an unexplained override.

### Version, verify and recover

The [MIT License](../LICENSE) covers original code, documentation and artwork except for the Bunga Emas logo. The bundled fonts retain their own licenses. The release tag triggers public npm publication. Follow the maintained release instructions above.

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
