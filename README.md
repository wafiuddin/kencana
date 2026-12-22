# Kencana

Kencana is a Vue 3 design system inspired by Malaysian textiles and the wau bulan. A floral mark, woven borders and hand-drawn line icons give the interface its character. Fraunces sets headings and DM Sans carries body text. Both fonts ship in the full stylesheet.

[![Kencana playground in Siang with a wau bulan illustration, color palette, typography and icons](docs/images/playground-siang.webp)](https://wafiuddin.github.io/kencana/)

## Explore the project

Try the [live playground](https://wafiuddin.github.io/kencana/) or browse
[Storybook](https://wafiuddin.github.io/kencana/storybook/). Both sites update after each successful
[GitHub Pages deployment](https://github.com/wafiuddin/kencana/actions/workflows/pages.yml) from `main`.

Use Node 24 and npm. From the project folder, run the following commands to open the Nuxt playground.

```sh
npm ci
npm run dev
```

Visit [the playground](http://localhost:3000). Use the Siang and Malam switch to compare daytime and nighttime palettes. Select a color to copy its CSS variable, or an icon to copy its Vue markup.

Run `npm run storybook` for [Storybook](http://localhost:6006). It includes live controls, examples and component documentation. The [button matrix](https://wafiuddin.github.io/kencana/storybook/?path=/story/components-actions-button--variant-matrix&globals=theme:malam) compares sizes, disabled states and loading states across four variants.

[![Storybook in Malam showing primary, secondary, ghost and danger buttons](docs/images/storybook-buttons-malam.webp)](https://wafiuddin.github.io/kencana/storybook/?path=/story/components-actions-button--variant-matrix&globals=theme:malam)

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

const { theme, toggle } = useTheme('siang')
</script>

<template>
  <KcTheme :theme="theme">
    <KcIcon name="wau" label="Wau bulan" :size="48" />
    <KcButton :icon="theme === 'siang' ? 'moon' : 'sun'" @click="toggle">
      {{ theme === 'siang' ? 'Switch to Malam' : 'Switch to Siang' }}
    </KcButton>
  </KcTheme>
</template>
```

In Nuxt, set `css: ['kencana-vue/css']` in `nuxt.config.ts` and import the components explicitly. The composable keeps state local to its caller, so each server render and each nested section can have its own theme. For a page-wide palette, set `data-kc-theme="malam"` or `data-kc-theme="siang"` on the root element. Siang is the default.

## Public surface

| Area           | Exports                                                                           |
| -------------- | --------------------------------------------------------------------------------- |
| Actions        | `KcButton`, `KcIconButton`                                                        |
| Forms          | `KcCheckbox`, `KcRadioGroup`, `KcSelect`, `KcSwitch`, `KcTextarea`, `KcTextField` |
| Content        | `KcAvatar`, `KcBadge`, `KcCard`, `KcIcon`                                         |
| Navigation     | `KcAccordion`, `KcTabs`                                                           |
| Feedback       | `KcAlert`, `KcDialog`, `KcProgress`, `KcSpinner`                                  |
| Widgets        | `KcDataTable`, `KcPagination`                                                     |
| Theme and data | `KcTheme`, `useTheme`, `themes`, `foundations`, `icons`                           |

The root entry ships ES modules, CommonJS and TypeScript declarations. Use `kencana-vue/tokens` for values without Vue. `kencana-vue/css` includes the complete styles and fonts. `kencana-vue/css/index.css` includes styles with system font fallbacks. `kencana-vue/css/tokens.css` exposes the custom properties alone. Brand artwork is available at `kencana-vue/brand/mark.svg`.

For a form, widget and accessibility examples, see the [usage guide](docs/usage.md). Maintainers can follow the [project workflow](docs/maintenance.md) to change components or regenerate tokens.

## Ownership

The project is set to `UNLICENSED`. GitHub Pages publishes the playground and Storybook only. The npm package has no automated release workflow. Font licenses appear in [third-party notices](THIRD-PARTY-NOTICES.md).
