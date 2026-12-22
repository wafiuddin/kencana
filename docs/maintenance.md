# Maintaining Kencana

Use Node 24 and the committed npm lockfile. Run `npm ci` from the repository root. Both packages install without consumer hooks. See the [roadmap](../ROADMAP.md) for framework coverage and planned checks.

## Source map

| Path                                | Purpose                                                                                                              |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `design-tokens/`                    | Scales in `foundations.json`, Zamrud in `themes.json`, overrides in `palettes.json` and groups in `collections.json` |
| `web/`, `vite.config.web.ts`        | Custom elements, shadow styles, packaging and optional React JSX declarations                                        |
| `components/`, `components/widget/` | Vue components, widgets and public barrels                                                                           |
| `types/`, `composables/`, `utils/`  | Shared contracts, theme state and the SVG path registry                                                              |
| `assets/brand/`, `assets/css/`      | Original artwork and component styles                                                                                |
| `stories/`, `.storybook/`           | Developer examples, interactive controls, matrices and foundations                                                   |
| `playground/`                       | Nuxt app that shares the overview with Storybook                                                                     |
| `design-system-coverage.json`       | Source, story, test and stylesheet paths for each public component                                                   |
| `scripts/`, `tests/`                | Token generation, package checks, unit tests and browser tests                                                       |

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

Use a `Kc` prefix, `kc-` selectors and `--kc-` custom properties. Add a custom element to `web/` and register its kebab-case tag in `web/index.ts`. Update `web/integrations/react.d.ts`, the [web guide](../web/README.md), `stories/ui/webExamples.ts` and the packed app in `scripts/test-web.mjs`. Share types and pure behavior in `types/` and `utils/`. Include new component styles in `web/shadow.css` and keep the themes and fonts in the document stylesheet.

Add a Vue file and export it from the appropriate component index. Export shared types from `index.ts`. Include styles in `assets/css/index.css` and use native controls where possible. Keep keyboard handling and unique IDs compatible with multiple server-rendered instances.

Add a Storybook story, a test and an entry in the coverage file. The checker compares the inventory with runtime exports and verifies local references. It cannot assess visual fidelity. Check long labels, focus outlines, disabled states, both modes and a narrow viewport. Update the public list in the README.

## Validate changes

```sh
npm run check
npm run build
npm run build-storybook
npx playwright install chromium
npm run test:storybook:smoke
npm run test:web
npm run test:consumer
npm run pack:web
npm pack
```

- `check` runs formatting, lint, TypeScript, unit tests, token checks, both package builds and inventory checks. `build:web` writes `web/dist/` and `build:package` writes `dist/`. The coverage file tracks Vue source, stories and tests. `scripts/check-web.mjs` compares the custom element names to that inventory and checks the standalone exports.
- `build` produces the Nuxt server in `playground/.output/`. For a production preview, run `node playground/.output/server/index.mjs`.
- The browser suite uses the most recent `storybook-static/` build on loopback port 4182. Rebuild it after changing stories. Chromium installation is a one-time step per browser revision.
- `test:web` installs the current `web/dist/` build from a tarball into a temporary Vite application. It checks a Vue-free install, Node imports, strict JSX types, HTML and React rendering, controls, form data, a modal, navigation, sorting and all theme and mode pairs in Chromium. Rebuild before both consumer tests. Both use npm or its cache.
- `test:consumer` installs a tarball of the current `dist/` build in a temporary Vue application. It checks module formats, SSR, strict declarations, production compilation, Rumi and Jawi font loading, every theme and mode, and dialog behavior in Chromium. It needs npm access or a populated cache.
- `npm run pack:web` rebuilds and packs `@kencana/web`. `npm pack` rebuilds and packs `kencana-vue`. Review the file list before sharing. It does not publish anything.

## Change the typography

The [type samples](../stories/ui/TypeSpecimen.vue) show the [font roles and weights](themes.md#titles-in-rumi-and-jawi). The full entry in `assets/styles.css` loads variable DM Sans and the WOFF2 files for Cormorant Upright, Cormorant Garamond and Noto Naskh Arabic. Keep the partial entry in `assets/css/index.css` free of font files.

When changing a face, update the dependencies, CSS sources, `design-tokens/foundations.json` and `THIRD-PARTY-NOTICES.md`. Regenerate the tokens. The Latin extended ranges come from the Fontsource packages’ `unicode.json` files. The Storybook wordmark in `assets/brand/wordmark.svg` uses the outlines of Cormorant Upright SemiBold so it can render outside the preview frame.

Rebuild the package before running `npm run test:consumer`. It checks the fonts Chromium actually draws for the Rumi title, Jawi title, additional Jawi letters, heading and body, then checks that the partial entry works without embedded fonts. Inspect both scripts together at desktop and phone widths.
