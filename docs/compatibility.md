# Framework compatibility

The checks install one Kencana npm archive in separate temporary projects. Each project builds for production. Browser tests load the built files or start the framework’s production server on loopback. The tests cover the combinations below. Other versions, adapters and rendering modes need their own checks.

## Client applications

Every row exercises the same workshop. A named header slot displays the title. Switching to Purnama replaces the select’s options array and changes the rendered colors. Selecting a workshop sends `kc-change` to the app. Submitting the form reads the selected value through `FormData`. Reset restores the control and the displayed choice.

| Environment | Production build                           | Additional checks in Chromium                                                                                                                |
| ----------- | ------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| HTML        | Vite 8                                     | Core custom elements, embedded, optional and system fonts, every theme and mode, validation, dialog, tabs, accordion, pagination and sorting |
| React 19    | Vite 8                                     | Strict TypeScript and JSX, property assignment and event handling after re-render                                                            |
| Angular 21  | Angular CLI with ahead-of-time compilation | Strict templates and the optional [forms value accessor](angular.md) for Angular forms                                                       |
| Svelte 5    | Svelte compiler and Vite 7                 | Type checking with `svelte-check` and reactive event updates                                                                                 |
| Vue 3       | Vite 8 and the Vue compiler                | Strict `vue-tsc`, custom element configuration, property binding and native `kc-change` events                                               |

Only the [standalone Vue client](https://github.com/wafiuddin/kencana/tree/main/scripts/consumers/vue) installs Vue. All five clients use the public package. The four [starter pages](templates.md) also run from the installed package at 320 and 1280 CSS pixels in Chromium. The [usage guide](usage.md#framework-examples) shows the corresponding bindings.

## Standalone React application

[Ruang Cetak](https://github.com/wafiuddin/kencana/tree/main/examples/print-studio) is an independent React 19 and TypeScript project built from the same archive. It runs in Chromium, Firefox and WebKit at 1280px in Suria and 320px in Purnama. Each run creates an order, cancels an edit with Escape, immediately reopens the drawer, collects and restores the order, and checks sorting, filters, reload and blocked storage. Axe scans the board, invalid editor and sorted table.

## Server-rendered applications

| Environment | Entry point                                 | Registration                                         |
| ----------- | ------------------------------------------- | ---------------------------------------------------- |
| Next.js 16  | App Router                                  | Client Component effect with a native event listener |
| Nuxt 4      | Vue compiler configured for custom elements | Mounted hook with a template ref                     |
| SvelteKit 3 | Node adapter                                | Mount hook with an element binding                   |

Chromium checks the first response before registration, then verifies hydration, early property writes, edits, submission data, reset and client-side route changes. A delayed response reaches an already editable form via Next.js streaming, a SvelteKit promise or a Nuxt client fetch. The [server-rendering guide](ssr.md) covers the limits of initial HTML and the declarative shadow DOM experiment.

## Browsers and bundle size

The [accessibility suite](accessibility.md) runs a separate HTML workshop in Chromium, Firefox and WebKit. It checks all 82 custom elements and runs axe in fourteen states per mode. It compares package colors and typography with the Storybook gallery for all 51 core themes in both modes. The five workshop clients run in Chromium. The print studio runs in all three engines.

The bundle test builds the same one-button page with `defineKencana()`, a fixed set of 36 individual registrations and `defineButton()`. It reports raw and gzipped JavaScript bytes and gzipped CSS bytes, and loads the smaller build in Chromium. The JavaScript gzip limits are 35,000 bytes for the 64 core elements, 25,000 for the earlier set of 36 and 15,000 for the button. The additional families load their own shadow styles so an individual button can omit them. CSS limits are 240,000 bytes with the full fonts, 10,000 for core and 11,000 for core plus body. The optional DM Sans subsets have a combined limit of 75,000 bytes. Chromium verifies the Latin example requests just one subset. See [individual registration](usage.md#register-individual-elements).

The same test measures [optional registrations](plus.md) over the core build and checks for code from unused families, additional icons or cursive styles in the wrong bundles. See [capacity and expansion](../ROADMAP.md#capacity-and-expansion) for measured costs. The optional cursive stylesheet adds three self-hosted WOFF2 subsets. The clean HTML consumer checks actual rendered glyphs for Dancing Script through Chromium.

The HTML consumer also compares [Rumi and Jawi title fonts](themes.md#load-title-fonts-separately) with the browser cache disabled. It verifies the rendered glyphs and checks that a Rumi-only page skips the Jawi download. It tests the [three Kebun palettes](themes.md#optional-kebun-collection) in both modes, including nested themes and local brand overrides.

The [visual regression suite](visual.md) checks Storybook separately in pinned Linux Chromium with Docker.

## Playground and Storybook

The Storybook smoke suite checks each story at 390px and each component Docs page at 320px before and after opening its code example. The overview checks cover keyboard navigation to Color palette and Typography, enlarged text, spacing samples and editable hex values.

The standalone playground runs at `/kencana/` on loopback. At 320px in Chromium, Firefox and WebKit, the test opens a Typography link in Purnama, tabs into the samples, increases the text size to 150% and changes scenes. Back and Forward must restore the section and selected theme. A delayed load also checks that a late heading receives focus only if the visitor has not already moved it.

The [workshop examples](https://wafiuddin.github.io/kencana/#examples) test opens all five examples, checks Jawi navigation and palette switching, and restores the selected example after a reload.

These checks run against both the Nuxt server and the [assembled Pages export](maintenance.md#test-the-pages-export). Before uploading the static site, the Pages workflow also opens the Icons code example and filters the Rumah Seni dashboard by studio. Uncaught errors and HTTP error responses fail the tests.

## Run the matrix

Use Node 24 in a checkout with npm registry access or a populated cache. The fixture manifests pin direct tool versions. Their transitive dependencies resolve at installation time.

```sh
npm ci
npm run check
npx --no-install playwright install chromium firefox webkit
archive=$(npm pack --ignore-scripts --silent)
npm run test:archive -- "$archive"
npm run test:storybook:smoke
npm run test:visual
npm run build
npm run test:playground
```

Both the [compatibility workflow](https://github.com/wafiuddin/kencana/blob/main/.github/workflows/compatibility.yml) and the [release workflow](https://github.com/wafiuddin/kencana/blob/main/.github/workflows/publish.yml) run `test:archive`. It builds Storybook before the accessibility suite and stops if any step fails or changes the archive. On pull requests and pushes to `main`, the Storybook smoke and visual suites reuse that build. A version tag starts the separate release workflow.

For a focused run, pass the archive to an [individual suite](maintenance.md#validate-changes) or omit the path to pack the current build. Rebuild the package after source changes.
