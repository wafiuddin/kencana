# Kencana

Kencana is a design system for the web inspired by Malaysian textiles and the wau bulan. Use its 21 components in plain HTML or a frontend framework that supports custom elements. The same 26 themes, typography and icons are also available as CSS and data.

[Get started](#install-in-a-web-application) · [Web Components](web/README.md) · [Vue and Nuxt](#install-in-a-vue-application) · [Roadmap](ROADMAP.md)

In the [Bunga Emas logo](assets/brand/mark.svg), four open petals alternate with four gold leaves around a diamond. The openings echo the cutouts of a carved screen. The title pairs the curved strokes of Cormorant Upright in Rumi with the diamond dots of Noto Naskh Arabic in Jawi.

[![Kencana playground in Suria with a wau bulan flying above a riverside village](docs/images/playground-suria.webp)](https://wafiuddin.github.io/kencana/)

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

Choose **Web Components** or **Vue** in **Get started**. That choice follows you through the theme gallery, icons and component examples. Under **Components**, open **Code** to copy an example. Visit **Foundations** for CSS variables. On smaller screens, use the swatch to change themes and the menu to reach the collection picker.

## Typography

Try your own Rumi and Jawi titles in the [interactive type samples](https://wafiuddin.github.io/kencana/#typography). Cormorant Garamond sets section headings, while DM Sans keeps labels, controls and paragraphs easy to read. The full stylesheet includes all four typefaces. See [titles in Rumi and Jawi](docs/themes.md#titles-in-rumi-and-jawi) for the CSS tokens and markup.

## Six collections, 26 themes, two modes

Kencana starts with **Zamrud** in **Suria** (light). Choose a collection in the [illustrated gallery](https://wafiuddin.github.io/kencana/#themes), pick a theme and switch to **Purnama** (dark) to see it by moonlight. Try searching for `batik`, `straw gold` or a brand color like `#075449`.

| Collection                                                                    | Inspiration                            | Themes                                 |
| ----------------------------------------------------------------------------- | -------------------------------------- | -------------------------------------- |
| [Warisan](https://wafiuddin.github.io/kencana/?collection=warisan#themes)     | Textile traditions                     | Zamrud, Tekat, Pua, Nila               |
| [Nusantara](https://wafiuddin.github.io/kencana/?collection=nusantara#themes) | Port towns and trade                   | Selat, Cengkih, Gambir, Nyonya         |
| [Alam](https://wafiuddin.github.io/kencana/?collection=alam#themes)           | Fields and gardens                     | Bendang, Padi, Delima, Orkid, Kenanga  |
| [Pesisir](https://wafiuddin.github.io/kencana/?collection=pesisir#themes)     | Life by the sea                        | Samudera, Lepa, Mahsuri, Bayu          |
| [Rimba](https://wafiuddin.github.io/kencana/?collection=rimba#themes)         | Mountain forests, timber and mangroves | Gunung, Belian, Cengal, Bakau          |
| [Pusaka](https://wafiuddin.github.io/kencana/?collection=pusaka#themes)       | The family home and its heirlooms      | Serambi, Mutiara, Timah, Tanah, Sayong |

The [theme guide](docs/themes.md) explains the inspiration and brand colors for each palette. Collections help you browse. Use `<kc-theme theme="selat" mode="purnama">` for Web Components or `<KcTheme theme="selat" mode="purnama">` for Vue.

[![Nusantara in Purnama, with Selat, Cengkih, Gambir and Nyonya](docs/images/themes-purnama.webp)](https://wafiuddin.github.io/kencana/?collection=nusantara&theme=selat&mode=purnama#themes)

## Storybook

Run `npm run storybook` for [Storybook](http://localhost:6006). The stories render the Vue components. The overview lets you copy either example format. The [button matrix](https://wafiuddin.github.io/kencana/storybook/?path=/story/components-actions-button--variant-matrix&globals=theme:purnama) compares sizes, disabled states and loading states across four variants.

[![Storybook in Purnama showing primary, secondary, ghost and danger buttons](docs/images/storybook-buttons-purnama.webp)](https://wafiuddin.github.io/kencana/storybook/?path=/story/components-actions-button--variant-matrix&globals=theme:purnama)

## Install in a web application

Choose one package. Both are local builds. Run `npm ci` in this repository before packing.

| Project                                                                                | Package                 | Build an archive   |
| -------------------------------------------------------------------------------------- | ----------------------- | ------------------ |
| Plain HTML, React, Angular, Svelte and other browser apps that support custom elements | `@kencana/web`          | `npm run pack:web` |
| CSS, theme data or icon paths without registering elements                             | `@kencana/web` subpaths | `npm run pack:web` |
| Vue and Nuxt apps using Vue components, slots, SSR and `v-model`                       | `kencana-vue`           | `npm pack`         |

Copy `kencana-web-0.1.0.tgz` to your app and install it there.

```sh
npm install ./kencana-web-0.1.0.tgz
```

In your browser entry file, load the CSS and register the elements before mounting the app.

```js
import '@kencana/web/css'
import { defineKencana } from '@kencana/web'

defineKencana()
```

```html
<kc-theme theme="zamrud" mode="suria">
  <kc-button icon="wau">Launch</kc-button>
</kc-theme>
```

The web package has no runtime dependencies or framework peers. A Node server can import the modules and send the tags as HTML. The browser creates the controls when you register them. See [the web guide](web/README.md) for React JSX types, Angular and Svelte examples, forms, events and slots.

## Install in a Vue application

The package name is `kencana-vue`. To use a local build, run `npm pack` in the project folder. This builds the library, checks its public files and produces `kencana-vue-0.1.0.tgz`. Copy the archive into the consuming app or install from its absolute path.

```sh
npm install ./kencana-vue-0.1.0.tgz
```

Vue 3.5 is the only runtime peer. Import the CSS once in your app entry point. The example below includes it so you can paste the whole example into a Vue single-file component.

```vue
<script setup lang="ts">
import { KcButton, KcIcon, KcTheme, useTheme } from 'kencana-vue'
import 'kencana-vue/css'

const { theme, mode, toggle } = useTheme('zamrud', 'suria')
</script>

<template>
  <KcTheme :theme="theme" :mode="mode">
    <h1 class="kc-title">Kencana <bdi lang="ms-Arab" dir="rtl">کنچان</bdi></h1>
    <KcIcon name="wau" label="Wau bulan" :size="48" />
    <KcButton :icon="mode === 'suria' ? 'moon' : 'sun'" @click="toggle">
      {{ mode === 'suria' ? 'Switch to Purnama' : 'Switch to Suria' }}
    </KcButton>
  </KcTheme>
</template>
```

In Nuxt, set `css: ['kencana-vue/css']` in `nuxt.config.ts` and import the components explicitly. The composable keeps state local to its caller, so each server render and each nested section can have its own theme. For a page-wide palette, set both attributes on the root element, such as `data-kc-theme="samudera" data-kc-mode="purnama"`.

## Vue exports

| Area           | Exports                                                                           |
| -------------- | --------------------------------------------------------------------------------- |
| Actions        | `KcButton`, `KcIconButton`                                                        |
| Forms          | `KcCheckbox`, `KcRadioGroup`, `KcSelect`, `KcSwitch`, `KcTextarea`, `KcTextField` |
| Content        | `KcAvatar`, `KcBadge`, `KcCard`, `KcIcon`                                         |
| Navigation     | `KcAccordion`, `KcTabs`                                                           |
| Feedback       | `KcAlert`, `KcDialog`, `KcProgress`, `KcSpinner`                                  |
| Widgets        | `KcDataTable`, `KcPagination`                                                     |
| Theme and data | `KcTheme`, `useTheme`, `themeNames`, `palettes`, `themes`, `foundations`, `icons` |
| Collections    | `collections`, `collectionNames`, `themeCollections`, `CollectionName` (type)     |

The root entry ships ES modules, CommonJS and TypeScript declarations. Use `kencana-vue/tokens` for values without Vue. `kencana-vue/css` includes the complete styles and fonts. `kencana-vue/css/index.css` includes styles with system font fallbacks. `kencana-vue/css/tokens.css` exposes the custom properties alone. Brand artwork is available at `kencana-vue/brand/mark.svg`.

For a form, widget and accessibility examples, see the [usage guide](docs/usage.md). Maintainers can follow the [project workflow](docs/maintenance.md) to change components or regenerate tokens.

## Ownership

The project is set to `UNLICENSED`. GitHub Pages publishes the playground and Storybook only. Both npm packages are built locally. Font licenses appear in [third-party notices](THIRD-PARTY-NOTICES.md).
