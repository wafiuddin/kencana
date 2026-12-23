# Kencana roadmap

**Current update** — The local [component catalogue](docs/usage.md#explore-the-playground) now covers 82 elements. The 64 core controls include the [workshop kit](docs/usage.md#assemble-a-workshop-kit) and [visit form](docs/usage.md#plan-a-visit). The [optional entry](docs/plus.md) adds eight chart and graph controls, six conversation controls and four content and feedback controls. It also brings the icon gallery to 180 glyphs, including 19 Malaysian motifs. Try the optional Dancing Script signature in Typography.

The checkout now includes [51 themes](docs/themes.md). The latest eleven span all six collections. Try searching for `coffee`, `bamboo` or `clouds` in the gallery to explore Kopi, Buluh and Awan in both modes.

## Where we are

- **Published on npm.** [Kencana 1.0.0](docs/releases/v1.0.0.md) ships [32 Web Components](docs/usage.md#api-guide), [27 themes across six collections](docs/themes.md), 61 icons and Rumi and Jawi typography. The browser package has no runtime dependencies. The [compatibility checks](docs/compatibility.md) cover four client applications and [server rendering](docs/ssr.md) in Next.js, Nuxt and SvelteKit.
- **Deployed since 1.0.0.** The [playground](https://wafiuddin.github.io/kencana/) and [Storybook](https://wafiuddin.github.io/kencana/storybook/) now accommodate enlarged text, keep examples within narrow screens and restore keyboard focus when a linked heading appears late. These changes require no application upgrade.
- **Before each Pages deployment.** The [static site checks](docs/maintenance.md#test-the-pages-export) exercise [Typography](https://wafiuddin.github.io/kencana/#typography) links, focus and browser history, expand the Icons code example at 320px and filter the Rumah Seni dashboard in Chromium, Firefox and WebKit.

## Capacity and expansion

Run `npm run build:package` followed by `npm run test:bundle` to repeat these measurements. They cover production builds of the same page against an installed archive, using Node 24 and the locked Vite version. Sizes below are gzip bytes. Each optional row measures the change from registering the 64 core controls. Shared code and compression make the changes nonadditive.

| Registration                                 | JavaScript bytes | Change from core |
| -------------------------------------------- | ---------------: | ---------------: |
| Core                                         |           33,582 |                0 |
| Core and line chart                          |           35,610 |            2,028 |
| Core and relationship graph                  |           35,381 |            1,799 |
| Core and conversation                        |           35,783 |            2,201 |
| Core and all eight charts and graph controls |           37,173 |            3,591 |
| Core and six chat controls                   |           36,452 |            2,870 |
| Core and four content and feedback controls  |           34,580 |              998 |
| Core and the extra icon paths                |           37,602 |            4,020 |
| All 82 controls and 180 icons                |           45,122 |           11,540 |

The 35,000-byte core limit leaves **1,418 bytes**. The original 36 registrations use 24,861 of 25,000 and a single button uses 10,740 of 15,000. Keep future families independently importable. At the measured family averages of about 250–478 bytes per control, another 10 related controls would add roughly 2.5–4.8 kB to a page importing all of them. Another 20 would add 5.0–9.6 kB, bringing the complete build to roughly 50–55 kB. A standalone complex control can cost more, as the graph shows. Measure each proposed family before deciding how to ship it.

**51 bundled themes** is the practical limit for this palette set. Core CSS uses 9,959 of 10,000 bytes. Pasir and Durian fit after grouping repeated declarations and similar canvas colors in the generated CSS. A 52nd two-mode trial, Ros, reached 10,127 bytes. Keep future palettes in a separate optional stylesheet if they exceed the remaining 41 bytes. The full stylesheet uses 236,876 of 240,000 bytes. Core plus the optional body font uses 10,318 of 11,000 CSS bytes.

The optional cursive stylesheet adds 508 compressed CSS bytes to the full build. Its three WOFF2 files total 73,072 bytes on disk. The Latin subset is 42,708 bytes. The browser selects the subsets used on the page.

## Proposed 1.x releases

These targets are in priority order. Scope and version numbers may change as we try the examples. Check the [release notes](https://github.com/wafiuddin/kencana/releases) before using a proposed API.

### 1.1.0 · English and Bahasa Melayu

Start with the labels an application cannot currently translate, including **Close dialog**, **Next page** and **Select row**. Establish how controls accept translated text before adding more fields and table actions.

- [ ] Add optional labels for dialogs, drawers, pagination and row selection. Keep English defaults and support page numbers and row names in the translated text.
- [ ] Switch languages midway through a booking. Verify accessible names change while focus, field values, selected IDs and submitted data stay intact.
- [ ] Add a [Jawi example](docs/themes.md#titles-in-rumi-and-jawi) with right-to-left text alongside Rumi. Check arrow keys, directional icons and mixed-script labels at phone width in Suria and Purnama.

### 1.2.0 · Booking and order forms

The new controls are implemented locally and are awaiting release. Existing forms can adopt them individually.

- [x] Try `kc-multi-select` in Rumah Seni. Select two workshops, remove one by keyboard and reset the form. Verify `FormData.getAll()` returns the selected values and disabled options cannot be added.
- [x] Try `kc-number-field` in [Ruang Cetak](https://github.com/wafiuddin/kencana/tree/main/examples/print-studio). Distinguish an empty field from zero. Test minimum, maximum and step rules against the studio’s 1–9,999 whole-number range.
- [x] Link the start and end dates in `kc-date-range`. Allow day trips and flag end dates that precede the start. Submit each date under its own name.
- [x] Jump to a year in the calendar and choose a local arrival time with `kc-time-picker`. Check that each time respects the interval and that cancelling restores the previous value.
- [x] Check native form submission, strict React types and [Angular bindings](docs/angular.md). Keep the existing `kc-select` and `kc-text-field` contracts intact.

### 1.3.0 · Server-driven tables

Let a booking dashboard sort and filter records across pages while the server owns the result order.

- [ ] Add an opt-in mode that reports sort changes without reordering the returned page. Keep [local sorting and filtering](docs/usage.md#present-data) as the default.
- [ ] Connect `kc-data-table` and `kc-pagination` to a delayed sample service. Show loading, empty and retry states. Return two requests out of order and verify that the latest result wins.
- [ ] Select rows on two pages, retry a failed request and clear the visible selection. Check that selections on other pages survive and keyboard focus stays usable.

### 1.4.0 · Lighter Rumi and Jawi typography

Expand the [optional font strategy](docs/usage.md#choose-a-font-strategy) beyond DM Sans so an application can load only the title fonts it uses.

- [ ] Offer separate Rumi and Jawi title styles alongside the existing full stylesheet. Include the font licenses and document how to serve the files.
- [ ] Compare a Rumi-only booking page with a mixed-script page. Check the rendered fonts and transferred bytes. The Rumi-only page should make no Jawi font request, and the mixed page should render the additional Jawi letters correctly.

## Work that can ship independently

| When                        | Update                                                                                                      | How to verify it                                                                                                                                 |
| --------------------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| Before the next npm release | Automate the clean install performed for 1.0.0                                                              | Install the public version with an empty cache, compare integrity with the tested archive and verify provenance against the release commit.      |
| Alongside 1.1               | Add a standalone Vue 3 and Vite client to the [framework checks](docs/compatibility.md#client-applications) | Run strict `vue-tsc` against the packed library. Replace options, handle `kc-change`, submit and reset without importing the internal Vue demos. |
| After the bilingual example | Save both modes in one [theme builder](docs/themes.md#theme-builder) project                                | Export and reimport a JSON draft, reject invalid data without losing edits and apply both CSS rules without changing a sibling theme.            |

## Releasing an update

Follow the [1.x compatibility policy](docs/migration.md#compatibility-in-1x). Use a patch for a compatible fix and a minor release for an optional API. Reserve breaking changes for a major release. Site-only changes can deploy from `main` independently.

For each npm release, review the public API diff, run all six [archive suites](docs/maintenance.md#validate-changes) on the same build and check the [accessibility findings](docs/accessibility.md#screen-reader-findings). Write release notes with upgrade steps, review the [portable skill](docs/agents.md) and update its examples and setup guide when consumer behavior changes. Follow the [publishing checklist](docs/maintenance.md#publish-a-stable-release) to verify the public download and release notes.

## Release milestones

Versions 0.2.0 through 0.5.0 describe development milestones. Their features first reached npm in 1.0.0.

| Version                          | Scope                                                                                                                 |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| [0.2.0](docs/releases/v0.2.0.md) | Compatibility checks, optional styles, Angular forms, breadcrumbs, dropdowns, drawers, skeletons, toasts and tooltips |
| [0.3.0](docs/releases/v0.3.0.md) | Date and file inputs, autocomplete, stepper and advanced data tables                                                  |
| [0.4.0](docs/releases/v0.4.0.md) | Application templates for a dashboard, sign-in, settings and onboarding                                               |
| [0.5.0](docs/releases/v0.5.0.md) | Theme builder and visual regression tests                                                                             |
| [1.0.0](docs/releases/v1.0.0.md) | Stable public API, migration guide and accessibility validation                                                       |
