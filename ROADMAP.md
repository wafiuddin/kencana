# Kencana roadmap

**Current release · [Kencana 1.2.0](docs/releases/v1.2.0.md)**

The [component catalogue](https://wafiuddin.github.io/kencana/#components) includes 64 core elements and [18 optional elements](docs/plus.md). Try the [1.2.0 updates](#completed-in-120) in the [workshop examples](https://wafiuddin.github.io/kencana/#examples).

## Next milestones

These are proposed priorities. The numbers indicate the order of work. We’ll choose release versions when we review the changes for publication.

### 1 · Make room for new components

The [current measurements](#capacity-and-expansion) leave just 13 compressed bytes for the original 36 components and 41 for core CSS. Start here so a small shared change can fit without raising either limit.

- [ ] Compare shared styles and JavaScript across the original controls. Target at most 24,500 gzip bytes for those 36 registrations and 9,800 for core CSS. Retain all 51 core themes.
- [ ] Show the size and remaining allowance for each build in the [bundle checks](https://github.com/wafiuddin/kencana/blob/main/scripts/test-bundle.mjs). Check that a button-only app loads no chart, chat or optional palette code.
- [ ] Compare the installed archive with the existing API and visual baselines. Keep the current public imports and run the [framework checks](docs/compatibility.md#run-the-matrix).

### 2 · Book an available session

Extend the [bilingual booking form](https://github.com/wafiuddin/kencana/blob/main/stories/ui/BilingualBooking.vue) so a visitor can choose a workshop, date and available time in one flow.

- [ ] Add an optional session picker showing local start times, places left and sold-out sessions. Submit a stable session ID. Use labels alongside color to distinguish availability.
- [ ] Simulate a slow lookup and a last seat taken before submission. Ignore results for earlier dates, preserve the visitor’s other answers and offer another session.
- [ ] Complete and reset a booking by keyboard at 320px in English and Bahasa Melayu. Check focus and navigation with the Jawi layout in both modes.

### 3 · Edit bookings across pages

Give staff a way to correct individual bookings and move a group to another session from the [booking dashboard](https://github.com/wafiuddin/kencana/blob/main/stories/ui/ServerBookings.vue).

- [ ] Edit a seat count in a drawer. Cancel without changing the record and return focus to the originating row, or to the table if that row has moved off the page.
- [ ] Preview a bulk change with the number of selected bookings across all pages and the remaining capacity at the destination.
- [ ] Simulate a partial failure. Keep only failed IDs selected, explain each failure and retry without applying successful changes twice.

### 4 · Send attachments in chat

Combine the file picker and progress controls with the [chat delivery example](https://github.com/wafiuddin/kencana/blob/main/stories/ui/LiveConversation.vue) so a visitor can send a design reference to an instructor.

- [ ] Show each file’s name, size, progress and status. Give each attachment its own ID so files with identical names can be cancelled or retried independently.
- [ ] Keep file transfer in the application. Use simulated uploads in the playground and show how to handle a rejected file without losing the message draft.
- [ ] Verify that late completions after cancellation or reset have no effect. Retry one failed attachment and deliver exactly one message.

### 5 · Explore bookings across charts, graphs and tables

Help a coordinator investigate a change in attendance using the [line chart](docs/plus.md#compare-live-readings), [relationship graph](docs/plus.md#explore-connections) and booking table together.

- [ ] Choose a day from a chart or its data table to filter the bookings. Select an instructor in the graph to narrow the results to their workshops.
- [ ] Keep the filters in a shareable URL. Restore them on reload and browser Back, and offer a single action to clear them.
- [ ] Check that the totals, highlighted connections and rows agree after updates. Exercise missing samples, zero bookings and empty results using only the keyboard.

### 6 · Review a theme before exporting it

Let a designer inspect a [two-mode project](docs/theme-projects.md) on real controls before sharing it.

- [ ] Preview the same booking form, chart and conversation side by side in Suria and Purnama. Stack the previews on small screens.
- [ ] Link each contrast warning to the affected control and color pair. Include text, focus indicators and error states in the review.
- [ ] Reopen an existing project and apply its exported CSS in a clean app. Compare both modes with the previews and verify that a neighboring theme stays unchanged.

For each new control, document individual imports, include a keyboard example and measure its cost in an installed app. Keep larger additions optional. The dashboard and reporting examples can reuse existing components.

## Completed in 1.2.0

The four features below shipped together in one minor release. See the [upgrade guide](docs/migration.md#from-110). The sample booking service and chat transport run in memory.

### English and Bahasa Melayu

- [x] Add [translated labels](docs/languages.md) for calendar and time picker actions, dialogs, drawers, pagination, sorting and row selection. Existing controls keep English defaults.
- [x] Switch languages in the [booking form](https://wafiuddin.github.io/kencana/#examples/booking) while keeping focus, edited values, selected workshops and form data.
- [x] Display Jawi alongside Rumi. Check calendar arrow keys, directional icons and mixed-script labels at phone width in Suria and Purnama.

### Server-driven tables

- [x] Let `kc-data-table` report sort changes and preserve the order of an incoming page with `server`. Keep [local sorting and filtering](docs/usage.md#present-data) as the default.
- [x] Connect the [booking dashboard](https://wafiuddin.github.io/kencana/#examples/dashboard) to a delayed sample service. Show loading, empty and retry states and ignore late responses.
- [x] Select rows on two pages, retry a failed request and clear visible rows while preserving other selections and keyboard focus.

### Optional type and theme packs

- [x] Provide [Rumi and Jawi title styles](docs/themes.md#load-title-fonts-separately) with licensed WOFF2 files and deployment guidance.
- [x] Verify actual font use in a packed booking page. The Rumi example requests 34,624 font bytes, with no Jawi file. Adding Jawi brings the two requests to 91,160 bytes.
- [x] Add the optional [Kebun collection](docs/themes.md#optional-kebun-collection). Try [Ros, Melur and Pudina](https://wafiuddin.github.io/kencana/#examples/kebun) in both modes. Check nested themes, brand overrides, contrast and the existing 51-theme core budget.

### Live charts and conversations

- [x] Compare two labelled series in a [live chart](https://wafiuddin.github.io/kencana/#examples/chart) with keyboard-accessible controls and a data table. Exercise missing samples, negative values, changing data and narrow layouts.
- [x] Show [pending, failed and retried messages](https://wafiuddin.github.io/kencana/#examples/chat). Preserve drafts, prevent duplicate replies and keep the reading position stable on delayed arrivals.
- [x] Measure [optional imports](docs/plus.md) and check single-component builds for unrelated code.

### Release checks, integrations and tooling

- [x] **Release verification** — Add a clean public install, lockfile integrity comparison and signed provenance checks to the [release workflow](https://github.com/wafiuddin/kencana/blob/main/.github/workflows/publish.yml).
- [x] **Vue 3 and Vite** — Run strict `vue-tsc` against the [standalone client](https://github.com/wafiuddin/kencana/tree/main/scripts/consumers/vue) and test property changes, events, submission and reset in Chromium.
- [x] **Theme builder** — [Save both modes in one JSON project](docs/theme-projects.md), restore both drafts, reject invalid imports and verify the exported CSS leaves sibling themes unchanged.

## Completed in 1.1.0

- [x] **Forms and booking** — Choose several workshops, enter a quantity, book a date range and pick a local arrival time. The [visit form](docs/usage.md#plan-a-visit) exercises the calendar, year selection, validation, form submission and reset.
- [x] **Controls and layouts** — Add the [workshop kit](docs/usage.md#assemble-a-workshop-kit), navigation, trees, status indicators, responsive grids and layout primitives. Bring wau and songket details to controls and respect reduced motion in skeletons.
- [x] **Charts and conversations** — Ship eight chart and graph components, six chat components and four content and feedback controls through `@kaikid/kencana/plus`. Demonstrate keyboard navigation, data disclosures and sending a local reply.
- [x] **Themes, icons and type** — Offer [51 illustrated themes](docs/themes.md) across six collections, 180 icons including 19 Malaysian motifs, and optional Dancing Script for signatures. Each theme includes Suria and Purnama.
- [x] **Documentation and testing** — Publish a searchable [playground](https://wafiuddin.github.io/kencana/) and [Storybook](https://wafiuddin.github.io/kencana/storybook/) with copyable examples. Verify both the static export and the server build in three browser engines, including enlarged text, keyboard focus and shared links.

## Capacity and expansion

Run `npm run build:package` followed by `npm run test:bundle` to repeat these measurements. They cover production builds of the same page against an installed archive, using Node 24 and the locked Vite version. Sizes below are gzip bytes. Each optional row measures the change from registering the 64 core controls. Shared code and compression make the changes nonadditive.

| Registration                                 | JavaScript bytes | Change from core |
| -------------------------------------------- | ---------------: | ---------------: |
| Core                                         |           33,765 |                0 |
| Core and line chart                          |           36,786 |            3,021 |
| Core and relationship graph                  |           35,502 |            1,737 |
| Core and conversation                        |           36,182 |            2,417 |
| Core and all eight charts and graph controls |           38,339 |            4,574 |
| Core and six chat controls                   |           36,859 |            3,094 |
| Core and four content and feedback controls  |           34,741 |              976 |
| Core and the extra icon paths                |           37,782 |            4,017 |
| All 82 controls and 180 icons                |           46,509 |           12,744 |

With no core registration the line chart uses 12,349 JavaScript bytes, the graph 11,128, the conversation 11,838 and the composer 10,679. Each figure includes the shared code for that page.

The 35,000-byte core limit leaves **1,235 bytes**. The earlier 36 registrations use 24,987 of 25,000 and a single button uses 10,612 of 15,000. Keep future features independently importable and measure changes to shared code. At the measured family averages of about 244–572 bytes per control, another ten related controls could add roughly 2.4–5.7 kB to a page that imports them all. Twenty would add about 4.9–11.4 kB. A standalone complex control can cost more.

The **51 bundled themes** use 9,959 of 10,000 compressed core CSS bytes. Extra palettes ship separately. Kebun adds three for a total of 54 when imported. The full stylesheet uses 236,995 of 240,000 bytes. Core plus the optional body font uses 10,318 of 11,000 CSS bytes.

The optional cursive stylesheet adds 369 compressed CSS bytes to the full build. Its three WOFF2 files total 73,072 bytes on disk. The Latin subset is 42,708 bytes. The browser selects the subsets used on the page.

## Releasing an update

Follow the [1.x compatibility policy](docs/migration.md#compatibility-in-1x). Use a patch for a compatible fix and a minor release for an optional API. Reserve breaking changes for a major release. Site-only changes can deploy from `main` independently.

For each npm release, review the public API diff, run all six [archive suites](docs/maintenance.md#validate-changes) on the same build and check the [accessibility findings](docs/accessibility.md#screen-reader-findings). Write release notes with upgrade steps, review the [portable skill](docs/agents.md) and update its examples and setup guide when consumer behavior changes. Follow the [publishing checklist](docs/maintenance.md#publish-a-stable-release) to verify the public download and release notes.

## Release milestones

Versions 0.2.0 through 0.5.0 describe development milestones. Their features first reached npm in 1.0.0.

| Version                          | Scope                                                                                                                            |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| [0.2.0](docs/releases/v0.2.0.md) | Compatibility checks, optional styles, Angular forms, breadcrumbs, dropdowns, drawers, skeletons, toasts and tooltips            |
| [0.3.0](docs/releases/v0.3.0.md) | Date and file inputs, autocomplete, stepper and advanced data tables                                                             |
| [0.4.0](docs/releases/v0.4.0.md) | Application templates for a dashboard, sign-in, settings and onboarding                                                          |
| [0.5.0](docs/releases/v0.5.0.md) | Theme builder and visual regression tests                                                                                        |
| [1.0.0](docs/releases/v1.0.0.md) | Stable public API, migration guide and accessibility validation                                                                  |
| [1.1.0](docs/releases/v1.1.0.md) | Booking controls, component guides, optional charts and chat, 51 themes, 180 icons and cursive type                              |
| [1.2.0](docs/releases/v1.2.0.md) | Bilingual controls, server-driven tables, live charts and chat, separate title fonts, Kebun palettes and two-mode theme projects |
