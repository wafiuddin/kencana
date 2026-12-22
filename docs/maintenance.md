# Maintaining Kencana

Use Node 24 and the committed npm lockfile. Run `npm ci` from the repository root. The root package is `@kaikid/kencana`. Vue powers the development previews and stays out of the consumer build. See the [roadmap](../ROADMAP.md) for framework coverage and planned checks.

## Source map

| Path                                                            | Purpose                                                                                                              |
| --------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `design-tokens/`                                                | Scales in `foundations.json`, Zamrud in `themes.json`, overrides in `palettes.json` and groups in `collections.json` |
| `web/`, `integrations/react.d.ts`                               | Custom elements, shadow styles, public exports in `web/index.ts` and optional React JSX declarations                 |
| `package.json`, `vite.config.package.ts`, `tsconfig.build.json` | Public import paths, ES module and CommonJS builds, and declaration output                                           |
| `components/`, `components/widget/`                             | Internal Vue components and widgets for Storybook and the playground                                                 |
| `types/`, `composables/`, `utils/`                              | Shared contracts, theme state and the SVG path registry                                                              |
| `assets/brand/`, `assets/css/`                                  | Original artwork and component styles                                                                                |
| `stories/`, `.storybook/`                                       | Developer examples, interactive controls, matrices and foundations                                                   |
| `playground/`                                                   | Nuxt app that shares the overview with Storybook                                                                     |
| `design-system-coverage.json`                                   | Component inventory with source, story, test and stylesheet references                                               |
| `scripts/`, `tests/`                                            | Token generation, package checks, unit tests and browser tests                                                       |

## Change a token

1. Edit the source JSON. Each palette in `design-tokens/palettes.json` supplies overrides for both Suria and Purnama. The generator fills missing roles from the matching Zamrud mode in `design-tokens/themes.json`. This keeps status colors consistent.
2. For a new theme, add its key to exactly one list in `design-tokens/collections.json`. Use the subject of the illustration and color story to choose the collection. Its first entry is the preview when switching from another group. The generator rejects unknown, repeated or missing theme keys, empty groups and the reserved filter name `all`.
3. Run `npm run tokens:generate` to update `assets/css/tokens.css` and `composables/generated/tokens.ts`. Keep both generated files with their source changes. The playground and Storybook use `collections` for browsing. The flat `themeNames` list retains palette order.
4. Keep the [theme guide](themes.md), README table, `stories/ui/themeGuide.ts` and gallery illustrations in `stories/ui/ThemeArt.vue` in sync. Describe the detail behind each color. Leave geographic and community labels out of the captions.
5. Run `npm run tokens:check` and `npm test`. Review both modes in the playground. Contrast assertions cover selected opaque combinations in every theme. Check the gallery, search, toolbar and shared links after changing membership or order.

## Add a playground scene

Pick one movement from the theme’s inspiration, such as the shuttle passing through Pua’s loom. Draw the scene in `playground/app/scenes/art/` as an SVG group. Keep the main subject inside the 660 × 540 view box and extend the setting beyond it. The cover crops the outer edges. On desktop the foreground runs beneath the introduction, while on phones the illustration sits below the text. Check both layouts for gaps along the bottom and sides.

Reuse scenery from `playground/app/scenes/backdrops/` where it fits the subject. Use the `night` prop for Purnama, `useId()` for paint and clip references, and scoped CSS keyframes. Make the first frame a complete illustration so the scene works with reduced motion.

Add the dynamic import and a short description of the movement in `playground/app/scenes/catalogue.ts`. The gallery drawing appears if the scene is slow to load. The playground supplies the illustration and guide through slots in `ShowcasePage.vue`. Zamrud and the Storybook overview share `WauFlight.vue` and `RiversideVillage.vue`. Keep scene imports in the playground so the other illustrations stay out of Storybook and the component library.

Run `npm test` to check both modes, SVG references and collection navigation. In the playground, check the scene at phone and desktop widths, switch themes while paused and scroll the illustration out of view. `ScenePlayer.vue` handles playback and the device’s motion preference.

## Add a component

Add a custom element in `web/`. Register its `kc-` tag and export its public types in `web/index.ts`. Extend the JSX declarations in `integrations/react.d.ts`. Keep reusable types in `types/` and pure behavior in `utils/`. Prefer native controls and test keyboard behavior, focus and accessible names with multiple instances on the page.

Use `kc-` selectors and `--kc-` custom properties. Include new component styles in `assets/css/index.css` and `web/shadow.css`. Themes and font faces belong in the document stylesheet. Confirm that the component inherits the active palette and mode inside its shadow root.

Update the [usage guide](usage.md#api-guide), `stories/ui/webExamples.ts`, the relevant Storybook story and the component inventory. Keep the Vue previews consistent with the packaged behavior. Add unit tests for the custom element and exercise it in the packed app in `scripts/test-consumer.mjs`. Verify long labels, focus outlines, disabled states, both modes and a narrow viewport.

## Validate changes

```sh
npm run check
npm run build
npm run build-storybook
npx playwright install chromium
npm run test:storybook:smoke
npm run test:consumer
npm pack
```

- `check` runs formatting, lint, TypeScript, unit tests, the package build and package checks. To repeat the distribution checks alone, run `npm run build:package` and then `npm run package:check`. The build checks generated tokens and writes `dist/`. The checker compares registered tags with the inventory and validates its paths, styles, stories and test references.
- `build` produces the Nuxt server in `playground/.output/`. For a production preview, run `node playground/.output/server/index.mjs`.
- The browser suite uses the most recent `storybook-static/` build on loopback port 4182. Rebuild it after changing stories. Chromium installation is a one-time step per browser revision.
- `test:consumer` packs the current build and installs it in a temporary Vite application. It checks module formats, server imports, strict TypeScript and JSX, and browser behavior in HTML and React. Coverage includes fonts, theme and mode pairs, form submission, a dialog, navigation and sorting. The installation needs npm access or a populated cache.
- `npm pack` runs the build and package checks through `prepack`, then writes a local archive. Review the file list and verify the archive in a clean app before sharing.

## Check a release candidate

Run these commands from the repository root. Use the filename printed by `npm pack` if the version has changed.

```sh
npm pack
npm run test:consumer -- ./kaikid-kencana-0.1.0.tgz
npm publish ./kaikid-kencana-0.1.0.tgz --access public --dry-run
```

The consumer test installs the specified archive in a temporary app. It verifies the [MIT License](../LICENSE) and font notices and fails if the archive contains brand files or demo screenshots. Keep the Bunga Emas logo and the wordmark that includes it in the demos.

The dry run previews the registry submission. Neither command publishes the package or establishes permission to publish under the npm scope.

## Change the typography

The interactive samples in `stories/ui/TypeSpecimen.vue` show the [font roles and weights](themes.md#titles-in-rumi-and-jawi). The full entry in `assets/styles.css` loads variable DM Sans and the WOFF2 files for Cormorant Upright, Cormorant Garamond and Noto Naskh Arabic. Keep the partial entry in `assets/css/index.css` free of font files.

When changing a face, update the dependencies, CSS sources, `design-tokens/foundations.json` and `THIRD-PARTY-NOTICES.md`. Regenerate the tokens. The Latin extended ranges come from the Fontsource packages’ `unicode.json` files. The Storybook wordmark in `assets/brand/wordmark.svg` uses the outlines of Cormorant Upright SemiBold so it can render outside the preview frame.

After rebuilding, run `npm run test:consumer` to check the fonts Chromium renders for Rumi and Jawi titles, additional Jawi letters, headings and body text. Use `@kaikid/kencana/css` for the embedded fonts, then verify that `@kaikid/kencana/css/index.css` also works when your app provides its own fonts. Inspect both scripts together at desktop and phone widths.
