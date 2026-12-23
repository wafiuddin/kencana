# Maintaining Kencana

Use Node 24 and the committed npm lockfile. Run `npm ci` from the repository root. The root package is `@kaikid/kencana`. Vue powers the development previews and stays out of the consumer build. See the [compatibility matrix](compatibility.md) for framework coverage and the [roadmap](../ROADMAP.md) for planned checks.

## Source map

| Path                                                            | Purpose                                                                                                                |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `design-tokens/`                                                | Scales in `foundations.json`, Zamrud in `themes.json`, overrides in `palettes.json` and groups in `collections.json`   |
| `web/`, `integrations/react.d.ts`                               | Custom elements, shadow styles, public exports in `web/index.ts` and `web/plus.ts` and optional React JSX declarations |
| `package.json`, `vite.config.package.ts`, `tsconfig.build.json` | Public import paths, ES module and CommonJS builds, and declaration output                                             |
| `integrations/angular/`                                         | Optional forms value accessor source for an Angular app to compile                                                     |
| `scripts/consumers/`, `scripts/ssr/`, `scripts/accessibility/`  | Production client, server and browser fixtures for testing the archive                                                 |
| `components/`, `components/widget/`                             | Internal Vue components and widgets for Storybook and the playground                                                   |
| `types/`, `composables/`, `utils/`                              | Shared contracts, theme state and the SVG path registry                                                                |
| `assets/brand/`, `assets/css/`                                  | Original artwork and component styles                                                                                  |
| `stories/`, `.storybook/`                                       | Developer examples, interactive controls, matrices and foundations                                                     |
| `playground/`                                                   | Nuxt app that shares the overview with Storybook                                                                       |
| `design-system-coverage.json`                                   | Component inventory with source, story, test and stylesheet references                                                 |
| `scripts/`, `tests/`                                            | Token generation, package checks, unit tests and browser tests                                                         |

## Maintain the agent skill

The portable [use-kencana skill](../skills/use-kencana/SKILL.md) describes how to consume the package. Keep it usable as a single Markdown file. Update it in the same change as new or revised components, events, theme options, public imports or framework bindings that affect agent guidance. Keep the [agent setup guide](agents.md) and the copyable examples in both demos in sync.

Review the skill before each release. Check its examples against the installed declarations and try an affected task in a clean app. The consumer test checks that the installed guide and skill match the repository. It cannot tell whether the instructions still describe the API correctly.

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

Add a custom element in `web/`. Register its `kc-` tag, add the matching individual registration function and export its public types in `web/index.ts` for core or `web/plus.ts` for opt-in components. Extend the JSX declarations in `integrations/react.d.ts`. Keep reusable types in `types/` and pure behavior in `utils/`. Prefer native controls and test keyboard behavior, focus and accessible names with multiple instances on the page.

Use `kc-` selectors and `--kc-` custom properties. Include core styles in `assets/css/index.css`. Optional families keep their styles in their modules. `assets/css/shared.css` contains title and tone rules used in both the document and shadow roots. For a new family import its CSS with `?inline` and set `static styles` on the Web Components. Use `web/shadow.css` for shared rules. Verify that individual registration can still discard unused families. Themes and font faces belong in the document stylesheet. Confirm that the component inherits the active palette and mode inside its shadow root.

Update the [usage guide](usage.md#api-guide), the relevant Storybook story and the component inventory. The playground indexes every tag in `stories/ui/catalogue.ts`. Add new examples in `stories/ui/collectionExamples.ts` and test both variants in `tests/collection.spec.ts`. Only use trusted, locally authored HTML for these previews. Keep `stories/ui/webExamples.ts` in sync for the original controls. Keep the Vue previews consistent with the packaged behavior. Add unit tests for the custom element and exercise it in the packed catalogue in `scripts/accessibility/` and check its types in `scripts/consumers/web/contracts.tsx`. Verify long labels, focus outlines, disabled states, both modes and a narrow viewport.

## Protect the public API

Run `npm run build:package` and `npm run api:check` on Node 24. The check compares [the public baseline](https://github.com/wafiuddin/kencana/blob/main/tests/api.json) with the compiled entry points, declarations, registration metadata and opt-in React bindings. It runs as part of `npm run package:check`, including before packing. Review differences against the [1.x compatibility policy](migration.md#compatibility-in-1x). Test slot, event and styling behavior in the browser as well. The snapshot checks names and types, with separate tests for runtime behavior and color values.

For a deliberate API change, rebuild, run `node scripts/check-api.mjs --update`, inspect the diff and rerun `npm run check`. Include any consumer changes in release notes, guides and the portable skill. An unexpected change should be resolved in the source.

## Visual checks

Follow the [visual regression guide](visual.md) to run the same browser and font rasterizer on Linux and macOS via Docker. After intentional changes, review the screenshots, changed pixel counts and axe output before committing updated references. The compatibility workflow collects failure artifacts.

## Application templates

The package ships the editable [Rumah Seni examples](templates.md) from `templates/`. Check an installed archive with `npm run test:templates`. To preview the Pages build, run `npm run build:package`, `npx --offline nuxt generate playground` and then `npm run build:templates`. Serve `playground/.output/public` and open `templates/index.html`. Vite resolves the package’s own built exports in this checkout.

## Test the Pages export

Run the same checks as the Pages workflow with the three Playwright browsers installed. The export replaces the Nuxt server output, so run `npm run build` again before switching back to `test:playground`.

```sh
npm run build:package
NUXT_APP_BASE_URL=/kencana/ npx --offline nuxt generate playground
npm run build:templates
npm run build-storybook -- --output-dir playground/.output/public/storybook
cp THIRD-PARTY-NOTICES.md playground/.output/public/THIRD-PARTY-NOTICES.txt
npm run test:pages
```

The suite serves `playground/.output/public` under `/kencana/` on loopback port 4184. It reuses the navigation tests and checks both the Storybook preview and the dashboard in the generated directory.

## Validate changes

```sh
npm run check
npm run build
npx --no-install playwright install chromium firefox webkit
npm run test:playground
archive=$(npm pack --ignore-scripts --silent)
npm run test:archive -- "$archive"
npm run test:storybook:smoke
npm run test:visual
```

- `check` runs formatting, lint, TypeScript, unit tests, the package build and package checks. To repeat the distribution checks alone, run `npm run build:package` and then `npm run package:check`. The build checks generated tokens and writes `dist/`. The checker compares registered tags with the inventory and validates its paths, styles, stories and test references.
- `build` produces the Nuxt server in `playground/.output/`. For a production preview, run `node playground/.output/server/index.mjs`.
- `test:playground` starts the production Nuxt server on loopback port 4183 under `/kencana/`. Run `npm run build` first. A static export from `nuxt generate` replaces the server output, so rebuild after generating the site.
- `test:storybook:smoke` uses the most recent `storybook-static/` build on loopback port 4182. Rebuild it after changing stories. Install the browsers once per Playwright browser revision.
- `test:consumer` builds HTML, React, Angular, Svelte and Vue 3 examples in clean projects and checks them in Chromium. It also checks module formats, server imports, strict TypeScript and JSX, fonts, themes, form submission, a dialog, navigation and sorting.
- `test:studio` builds [Ruang Cetak](https://github.com/wafiuddin/kencana/tree/main/examples/print-studio) in isolation. It exercises order entry, filtering, focus and local persistence across all three browser engines.
- `test:templates` builds all four starter pages from the archive and verifies keyboard interaction, layout and axe results at two widths.
- `test:visual` uses Docker and the production Storybook build to compare the [reference screenshots](visual.md).
- `test:bundle` measures JavaScript, CSS and optional font files in a Vite production app and compares full registration with `defineButton()`.
- `test:accessibility` checks the installed package in three browser engines and compares it with the current Storybook gallery. Follow the [screen reader procedure](accessibility.md#hands-on-checks) for spoken feedback.
- `test:ssr` builds and serves Next.js, Nuxt and SvelteKit apps and tests their [hydration behavior](ssr.md) in Chromium.
- `test:archive` requires one tarball and runs all six installed-package suites against it. It builds Storybook before the accessibility checks and compares the archive’s SHA-512 after each step. Both the compatibility and release workflows use this command. Each individual suite can also pack the existing build if you omit the path. Clean installations need npm access or a populated cache.
- `npm pack` runs the build and package checks through `prepack`, then writes a local archive. Review the file list and verify the archive in a clean app before sharing.

## Check a release candidate

Write `docs/releases/vX.Y.Z.md` for the version in `package.json`. Use [0.1.1](releases/v0.1.1.md) as an example. Explain what users can do now, relevant fixes, breaking changes and any migration steps. Include changes to the agent skill and how to refresh a copied skill when relevant. Use absolute links so the notes also work on GitHub Releases.

Run these commands from the repository root using Node 24.

```sh
npx --no-install playwright install chromium firefox webkit
npm run check
version=$(node -p "require('./package.json').version")
archive=$(npm pack --ignore-scripts --silent)
tar -xOzf "$archive" "package/docs/releases/v$version.md"
npm run test:archive -- "$archive"
npm publish "./$archive" --ignore-scripts --access public --dry-run
```

The consumer test installs the specified archive in a temporary app. It verifies the [MIT License](../LICENSE) and font notices and fails if the archive contains brand files or demo screenshots. Keep the Bunga Emas logo and the wordmark that includes it in the demos.

The dry run previews the registry submission. It leaves the registry unchanged and does not confirm publishing permissions.

## Publish a stable release

The [npm workflow](https://github.com/wafiuddin/kencana/blob/main/.github/workflows/publish.yml) runs on newly pushed version tags. A push to `main` runs compatibility checks and updates the documentation sites. Before 1.0, use a patch for compatible fixes and documentation, and a minor version for new components or breaking changes. Document any migration before releasing a breaking change.

1. If the manifest and lockfile already specify the intended release, keep that version. Otherwise choose the next version using the [compatibility policy](migration.md#compatibility-in-1x) and run `npm version <version> --no-git-tag-version`. Review the manifest, lockfile and [agent skill](#maintain-the-agent-skill). [Prepare the notes and check the archive](#check-a-release-candidate), commit the intended changes and land them on `main`.
2. On a clean checkout of the approved release commit, confirm its version is newer than the public `latest`. Push the matching tag only when ready to publish publicly.

```sh
version=$(node -p "require('./package.json').version")
git tag "v$version"
git push origin "refs/tags/v$version"
```

3. Follow the [publish run](https://github.com/wafiuddin/kencana/actions/workflows/publish.yml). The tag must match `vX.Y.Z`, the package version and the lockfile, and point to a commit on `main`. The check job runs all six installed-package suites on one archive, including the three-browser accessibility and print studio checks. Only the publish job in the tag-restricted `npm` environment receives OIDC permission. It verifies the checksum and publishes that archive with provenance. The verify job waits for the public download, compares its SHA-512 checksum and checks `latest`. It also runs `scripts/verify-public.mjs` to install the exact public version with an empty npm cache and lifecycle scripts disabled. The lockfile integrity must match the tested archive. The verified npm attestation must identify that archive, this repository, the release workflow, tag and commit.
4. If verification fails after upload, inspect the registry version and run logs first. [Registry scanning](https://blog.github.com/changelog/2026-07-28-npm-publish-time-malware-scanning-and-dual-use-metadata/) can delay downloads. Rerun only failed jobs after confirming the version exists. Correct published contents with a new version and tag.
5. Check the [GitHub Release](https://github.com/wafiuddin/kencana/releases) for the tag. The workflow checks for nonempty notes in the archive before publishing to npm and posts those notes after the download passes verification. If only the release job fails, rerun that job. It preserves existing releases and leaves any draft for manual review.

The [npm trusted publisher](https://docs.npmjs.com/trusted-publishers/) for `@kaikid/kencana` must match GitHub repository `wafiuddin/kencana`, workflow filename `publish.yml` and environment `npm` with direct publishing enabled. No npm token secret is needed. If these names change, update the trust relationship as part of the migration.

## Change the typography

The interactive samples in `stories/ui/TypeSpecimen.vue` show the [font roles and weights](themes.md#titles-in-rumi-and-jawi). The full entry in `assets/styles.css` loads variable DM Sans and the WOFF2 files for Cormorant Upright, Cormorant Garamond and Noto Naskh Arabic. Keep the partial entry in `assets/css/index.css` free of font files.

The optional body and cursive entries come from `scripts/build-fonts.mjs`. It emits the Fontsource styles and WOFF2 subsets for DM Sans and Dancing Script, and appends `assets/css/signature.css` for the cursive class and variable. The browser checks cover the signature and the title on a shared theme boundary.

When changing a face, update the dependencies, CSS sources, `design-tokens/foundations.json` and `THIRD-PARTY-NOTICES.md`. Regenerate the tokens. The Latin extended ranges come from the Fontsource packages’ `unicode.json` files. The Storybook wordmark in `assets/brand/wordmark.svg` uses the outlines of Cormorant Upright SemiBold so it can render outside the preview frame.

After rebuilding, run `npm run test:consumer` to check the fonts Chromium renders for Rumi and Jawi titles, additional Jawi letters, headings and body text. Use `@kaikid/kencana/css` for the embedded fonts, then verify that `@kaikid/kencana/css/index.css` also works when your app provides its own fonts. Inspect both scripts together at desktop and phone widths.
