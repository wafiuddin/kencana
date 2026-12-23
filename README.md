# Kencana

Kencana is a design system for the web inspired by Malaysian textiles and the wau bulan. Use its Web Components in plain HTML or a frontend framework that supports custom elements. The system includes 51 core themes, three optional palettes and 180 icons.

[Get started](#install-in-a-web-application) · [AI agent skill](#use-with-an-ai-coding-agent) · [Compatibility matrix](docs/compatibility.md) · [Framework examples](docs/usage.md#framework-examples) · [Component API](docs/usage.md#api-guide) · [Release notes](https://github.com/wafiuddin/kencana/tree/main/docs/releases) · [Roadmap](ROADMAP.md)

In the [Bunga Emas logo](https://github.com/wafiuddin/kencana/blob/main/assets/brand/mark.svg), four open petals alternate with four gold leaves around a diamond. The openings echo the cutouts of a carved screen. The title pairs the curved strokes of Cormorant Upright in Rumi with the diamond dots of Noto Naskh Arabic in Jawi.

[![Kencana playground in Suria with a wau bulan flying above a riverside village](https://raw.githubusercontent.com/wafiuddin/kencana/main/docs/images/playground-suria.webp)](https://wafiuddin.github.io/kencana/)

## New in 1.2

Try the [bilingual booking form](https://wafiuddin.github.io/kencana/#examples/booking), [server-driven dashboard](https://wafiuddin.github.io/kencana/#examples/dashboard), [live chart](https://wafiuddin.github.io/kencana/#examples/chart) and [chat retries](https://wafiuddin.github.io/kencana/#examples/chat). The [workshop examples](https://wafiuddin.github.io/kencana/#examples) include code you can adapt for your own data and services.

Existing 1.1 apps can keep their imports and registration calls. Read the [1.2.0 release notes](docs/releases/v1.2.0.md) for upgrade steps, [migration guide](docs/migration.md) for earlier versions and [accessibility results](docs/accessibility.md) for the combinations tested.

## Install in a web application

Install [`@kaikid/kencana`](https://www.npmjs.com/package/@kaikid/kencana) in your app. It has no runtime dependencies or framework peers.

```sh
npm install @kaikid/kencana
```

In your browser entry file, load the CSS and register the elements before mounting the app.

```js
import '@kaikid/kencana/css'
import { defineKencana } from '@kaikid/kencana'

defineKencana()
```

```html
<kc-theme theme="zamrud" mode="suria">
  <kc-button icon="wau">Launch</kc-button>
</kc-theme>
```

For a smaller JavaScript bundle, [register individual elements](docs/usage.md#register-individual-elements) with functions such as `defineTheme()` and `defineButton()`. See [server rendering](docs/ssr.md) for Next.js, Nuxt and SvelteKit.

A Node server can import the modules and send the tags as HTML. The browser creates the controls when you register them. For React JSX types, Angular templates, Svelte events, forms and slots, see the [usage guide](docs/usage.md).

## Use with an AI coding agent

Install the optional `use-kencana` skill from your app folder. Choose Claude Code, Cursor, GitHub Copilot, Codex or another supported agent.

```sh
npx skills add wafiuddin/kencana --skill use-kencana
```

> Use the Kencana skill to build a workshop form in Selat with Purnama mode. Keep my framework and test submission and keyboard navigation.

See [agent setup and example prompts](https://github.com/wafiuddin/kencana/blob/main/docs/agents.md) for per-tool instructions or copy the single Markdown file from `node_modules/@kaikid/kencana/skills/use-kencana/SKILL.md` (version 0.1.1 and later).

## Explore the project

Try the [live playground](https://wafiuddin.github.io/kencana/) or browse
[Storybook](https://wafiuddin.github.io/kencana/storybook/). Both sites update after each successful
[GitHub Pages deployment](https://github.com/wafiuddin/kencana/actions/workflows/pages.yml) from `main`.

Use Node 24 and npm. From the project folder, run the following commands to open the Nuxt playground.

```sh
npm ci
npm run dev
```

Visit [the local playground](http://localhost:3000). Each theme has its own animated scene. Follow the wau over Zamrud’s riverside village, then use the arrows below the illustration to watch a needle stitch gold thread into Tekat’s violet velvet. The arrows follow the selected collection. Switch between Suria and Purnama to see each scene by day and by night.

Use the button beside the illustration to pause or resume it. Scenes pause offscreen and start still if your device prefers reduced motion. The playground loads new artwork as you browse. Storybook keeps the wau. The animations stay in the demos.

Open **Get started** for installation instructions. The theme gallery and icon browser provide copyable HTML. Under **Components**, open **Code** to copy an example. Visit **Foundations** for CSS variables. On smaller screens, use the swatch to change themes and the menu to reach the collection picker.

## Typography

Try your own Rumi and Jawi titles in the [interactive type samples](https://wafiuddin.github.io/kencana/#typography). Cormorant Garamond sets section headings, while DM Sans keeps labels, controls and paragraphs easy to read. The full stylesheet includes these four typefaces. With core CSS, [load Rumi and Jawi titles separately](docs/themes.md#load-title-fonts-separately). For a handwritten signature, import `@kaikid/kencana/css/cursive.css` separately and use `<span class="kc-cursive">Terima kasih</span>`. The optional `--kc-cursive` family uses Dancing Script. See [titles in Rumi and Jawi](docs/themes.md#titles-in-rumi-and-jawi) for the CSS tokens and markup.

## 51 core themes and three optional palettes

Six collections make up the core theme gallery. Search the [theme gallery](https://wafiuddin.github.io/kencana/#themes) for `silk scarf`, `reef` or `hornbill` to find **Sutera**, **Karang** and **Enggang**.

Kencana starts with **Zamrud** in **Suria** (light). Choose a collection in the [illustrated gallery](https://wafiuddin.github.io/kencana/#themes), pick a theme and switch to **Purnama** (dark) to see it by moonlight. Try searching for `batik`, `straw gold` or a brand color like `#075449`.

| Collection                                                                    | Inspiration                            | Themes                                                                |
| ----------------------------------------------------------------------------- | -------------------------------------- | --------------------------------------------------------------------- |
| [Warisan](https://wafiuddin.github.io/kencana/?collection=warisan#themes)     | Textile traditions                     | Zamrud, Tekat, Pua, Nila, Sutera, Kelarai, Kebaya, Tanjak             |
| [Nusantara](https://wafiuddin.github.io/kencana/?collection=nusantara#themes) | Port towns and trade                   | Selat, Cengkih, Gambir, Nyonya, Manggis, Tanglung, Kopi, Lada, Durian |
| [Alam](https://wafiuddin.github.io/kencana/?collection=alam#themes)           | Fields and gardens                     | Bendang, Padi, Delima, Orkid, Kenanga, Telang, Teratai, Limau, Awan   |
| [Pesisir](https://wafiuddin.github.io/kencana/?collection=pesisir#themes)     | Life by the sea                        | Samudera, Lepa, Mahsuri, Bayu, Senja, Karang, Suar, Penyu, Pasir      |
| [Rimba](https://wafiuddin.github.io/kencana/?collection=rimba#themes)         | Mountain forests, timber and mangroves | Gunung, Belian, Cengal, Bakau, Kelip, Enggang, Embun, Buluh           |
| [Pusaka](https://wafiuddin.github.io/kencana/?collection=pusaka#themes)       | The family home and its heirlooms      | Serambi, Mutiara, Timah, Tanah, Sayong, Ketupat, Congkak, Pelita      |

For three more palettes, try [Ros, Melur and Pudina](https://wafiuddin.github.io/kencana/#examples/kebun). Import the [Kebun stylesheet](docs/themes.md#optional-kebun-collection) after Kencana CSS and apply its theme and mode to a plain wrapper.

The [theme guide](docs/themes.md) explains the inspiration and brand colors for each palette. Collections help you browse. Set the two choices independently, for example `<kc-theme theme="selat" mode="purnama">`.

[![Nine Nusantara palettes in Purnama, including Kopi and Lada](https://raw.githubusercontent.com/wafiuddin/kencana/main/docs/images/themes-purnama.webp)](https://wafiuddin.github.io/kencana/?collection=nusantara&theme=selat&mode=purnama#themes)

## Storybook

Run `npm run storybook` for [Storybook](http://localhost:6006). Use the toolbar to change a collection, theme or mode. The Docs pages include Web Component examples. The [button matrix](https://wafiuddin.github.io/kencana/storybook/?path=/story/components-actions-button--variant-matrix&globals=mode:purnama) compares sizes, disabled states and loading states across four variants.

[![Storybook in Purnama showing primary, secondary, ghost and danger buttons](https://raw.githubusercontent.com/wafiuddin/kencana/main/docs/images/storybook-buttons-purnama.webp)](https://wafiuddin.github.io/kencana/storybook/?path=/story/components-actions-button--variant-matrix&globals=mode:purnama)

## Theme builder

Open [Foundations](https://wafiuddin.github.io/kencana/#foundations) or the [Theme builder story](https://wafiuddin.github.io/kencana/storybook/?path=/story/design-system-foundations--builder). Edit six colors, preview a workshop card, review contrast warnings and download [scoped CSS](docs/themes.md#theme-builder). Save both modes in one [theme project](docs/theme-projects.md) and reopen it later. The base palette stays intact.

## Try a complete React application

[Run Ruang Cetak](https://github.com/wafiuddin/kencana/tree/main/examples/print-studio) from a local archive. The print studio example covers order entry, editing, filtering, keyboard navigation and local persistence in React 19. It lives in the repository and uses the same package a consumer installs.

## Starter templates

[Explore Rumah Seni](https://wafiuddin.github.io/kencana/templates/) or [copy the source](docs/templates.md) from the npm package. Adapt a workshop dashboard, sample sign-in, appearance settings and guided onboarding. The four pages use plain HTML, JavaScript and Kencana, with Vite for the build. Sign-in and reservations are local demonstrations.

## Components

Kencana includes **82 custom elements** across nine families. The core entry registers 64. The [optional entry](docs/plus.md) adds 18 elements for charts, graphs, chat and content, plus 119 icons. Browse all 180 icons or filter the gallery to the 19 Malaysian motifs. [Explore the playground](docs/usage.md#explore-the-playground) to search by name, tag or purpose. Every guide has a working example, registration details and copyable code. Try [assembling a workshop kit](docs/usage.md#assemble-a-workshop-kit) or [planning a visit](docs/usage.md#plan-a-visit).

Find core tags in `tagNames` and optional tags in `plusTagNames` from `@kaikid/kencana/plus`. Import individual registrations in your browser entry to load only the components you use.

```js
import '@kaikid/kencana/css'
import { defineChat, defineGraph, defineLineChart } from '@kaikid/kencana/plus'

defineChat()
defineGraph()
defineLineChart()
```

See [data, events and examples](docs/plus.md) for the input formats, chat delivery and registration of the full set.

| Area       | Custom elements                                                                                                                                                                                                                                                         |
| ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Actions    | `kc-button`, `kc-button-group`, `kc-icon-button`, `kc-toggle-button`, `kc-fab`, `kc-speed-dial`, `kc-dropdown`                                                                                                                                                          |
| Forms      | `kc-checkbox`, `kc-radio-group`, `kc-select`, `kc-multi-select`, `kc-switch`, `kc-textarea`, `kc-text-field`, `kc-number-field`, `kc-date-picker`, `kc-date-range`, `kc-time-picker`, `kc-file-upload`, `kc-autocomplete`, `kc-slider`, `kc-rating`, `kc-transfer-list` |
| Content    | `kc-avatar`, `kc-avatar-group`, `kc-badge`, `kc-card`, `kc-chip`, `kc-divider`, `kc-icon`, `kc-list`, `kc-theme`, `kc-timeline`, `kc-tooltip`, `kc-typography`, `kc-stat`, `kc-code-block`, `kc-highlight`                                                              |
| Navigation | `kc-accordion`, `kc-app-bar`, `kc-bottom-navigation`, `kc-tabs`, `kc-breadcrumb`, `kc-drawer`, `kc-link`, `kc-menubar`, `kc-stepper`                                                                                                                                    |
| Feedback   | `kc-alert`, `kc-backdrop`, `kc-dialog`, `kc-popover`, `kc-progress`, `kc-circular-progress`, `kc-spinner`, `kc-skeleton`, `kc-toast`, `kc-empty-state`                                                                                                                  |
| Widgets    | `kc-data-table`, `kc-pagination`, `kc-tree-view`, `kc-bar-chart`                                                                                                                                                                                                        |
| Charts     | `kc-line-chart`, `kc-area-chart`, `kc-sparkline`, `kc-pie-chart`, `kc-donut-chart`, `kc-scatter-chart`, `kc-gauge`, `kc-graph`                                                                                                                                          |
| Chat       | `kc-chat`, `kc-chat-composer`, `kc-chat-message`, `kc-typing-indicator`, `kc-presence`, `kc-reactions`                                                                                                                                                                  |
| Layout     | `kc-box`, `kc-container`, `kc-grid`, `kc-image-list`, `kc-masonry`, `kc-paper`, `kc-stack`                                                                                                                                                                              |

Import `@kaikid/kencana/tokens` for palette and foundation data and `@kaikid/kencana/icons` for core SVG paths. Use `@kaikid/kencana/css` for core styles and embedded fonts, `@kaikid/kencana/css/index.css` when providing your own fonts, or `@kaikid/kencana/css/tokens.css` for variables alone.

## Development

Vue powers the playground and Storybook previews internally. The [maintenance guide](docs/maintenance.md) explains how to update a component, regenerate tokens and verify the installed package.

## License

Kencana’s original code, documentation and artwork use the [MIT License](LICENSE). You can use them in commercial projects. Keep the copyright and license notice with copies or substantial portions.

The **Bunga Emas logo** is reserved, including where it appears in the wordmark and screenshots. Reusing the logo requires separate permission from wafiuddin. The npm package excludes the logo files. The bundled fonts retain their [own licenses](THIRD-PARTY-NOTICES.md).
