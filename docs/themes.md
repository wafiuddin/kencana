# Kencana themes

A **theme** sets the colors. A **mode** sets the balance between light and dark. Start with **Zamrud** in **Siang** (light), the original Kencana look. Switch to **Malam** (dark) and the emerald brightens against a deep green canvas. Switch to **Samudera** and the same controls take on the blues of the coast.

## Where the colors come from

The illustrations in the [playground gallery](https://wafiuddin.github.io/kencana/#themes) show the starting point for each palette. Choose a card to apply its colors, then open **Foundations** to copy a CSS variable. The links below open each theme in Siang.

| Theme                                                                             | Inspiration                                                                                                                                                                     | Brand in Siang | Brand in Malam |
| --------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------- | -------------- |
| [Zamrud](https://wafiuddin.github.io/kencana/?theme=zamrud&mode=siang#themes)     | Emerald songket woven with gold thread inspired Kencana’s original green and gold. Ivory lines echo the fine detail on a wau bulan kite.                                        | `#075449`      | `#9CE3C7`      |
| [Samudera](https://wafiuddin.github.io/kencana/?theme=samudera&mode=siang#themes) | Looking out from a Malaysian beach, the water shifts from turquoise at the shore to deep blue beyond the boats. A sandy accent brings the warmth of the beach into the palette. | `#005E9C`      | `#82CFFF`      |
| [Delima](https://wafiuddin.github.io/kencana/?theme=delima&mode=siang#themes)     | A split pomegranate reveals bright ruby seeds inside a burgundy rind. Champagne accents catch the light like the edges of the seeds.                                            | `#951240`      | `#FF91B2`      |
| [Nila](https://wafiuddin.github.io/kencana/?theme=nila&mode=siang#themes)         | In a piece of indigo batik, dark dye meets fine lines drawn in wax. Lavender and silver carry those lighter details into the interface.                                         | `#4334A0`      | `#B9B0FF`      |
| [Padi](https://wafiuddin.github.io/kencana/?theme=padi&mode=siang#themes)         | A rice field changes color as it ripens. Olive stems, golden grain and the cream of husked rice sit together in this palette.                                                   | `#526315`      | `#C5DF78`      |
| [Tanah](https://wafiuddin.github.io/kencana/?theme=tanah&mode=siang#themes)       | The potter’s wheel leaves a dusting of pale clay. Beside it, a fired pot shows the richer terracotta and copper tones used for actions and accents.                             | `#984419`      | `#FFA974`      |
| [Orkid](https://wafiuddin.github.io/kencana/?theme=orkid&mode=siang#themes)       | The eye travels from the soft pink edges of an orchid through magenta petals to a deep plum center. That shift in intensity separates quiet surfaces from prominent actions.    | `#9A196F`      | `#FF9CDE`      |
| [Kenanga](https://wafiuddin.github.io/kencana/?theme=kenanga&mode=siang#themes)   | The curling yellow petals of a kenanga blossom suggest honey and saffron. A leaf-green accent breaks up the warm yellows.                                                       | `#865300`      | `#FFCE52`      |
| [Timah](https://wafiuddin.github.io/kencana/?theme=timah&mode=siang#themes)       | A pewter cup catches a band of silver on its rim. The grooves stay graphite gray, giving this palette a quieter range of cool tones.                                            | `#384858`      | `#C2D2E2`      |
| [Bakau](https://wafiuddin.github.io/kencana/?theme=bakau&mode=siang#themes)       | At low tide, copper-colored mangrove roots rise out of a dark teal channel. Glints of sea green on the water inspire the lighter accents.                                       | `#006771`      | `#67DEDF`      |

[![The ten illustrated theme cards in Malam with Samudera selected](images/themes-malam.webp)](https://wafiuddin.github.io/kencana/?theme=samudera&mode=malam#themes)

## Compare themes and modes

- In the playground, the header selector changes the palette on every page. The Siang and Malam switch changes the mode. Copy the address to share the current combination, such as [Nila in Malam on the components page](https://wafiuddin.github.io/kencana/?theme=nila&mode=malam#components).
- In Storybook, use **Theme** and **Mode** on any story. Open [Foundations → Themes](https://wafiuddin.github.io/kencana/storybook/?path=/story/design-system-foundations--theme) to see all ten palettes in one mode. Open [Compare modes](https://wafiuddin.github.io/kencana/storybook/?path=/story/design-system-foundations--modes&globals=palette:delima) to see one theme in both modes.

Every theme keeps the same type, scale, spacing and component shapes. Success, warning and danger colors stay consistent across palettes in each mode. Use semantic roles for custom content. For example, pair `--kc-on-brand` text with a `--kc-brand` background. The `--kc-gold` role is decorative and varies by theme. In Samudera it is turquoise. Use `--kc-gold-ink` for accent text on the canvas or paper.

## Use a theme in Vue

Import the full CSS once. To choose a fixed appearance, wrap a page or section in `<KcTheme theme="samudera" mode="malam">`. For interactive controls, bind both refs returned by `useTheme`.

```vue
<script setup lang="ts">
import { KcButton, KcTheme, themeNames, useTheme } from 'kencana-vue'
import 'kencana-vue/css'

const { theme, mode, tokens, toggle } = useTheme('samudera', 'malam')
</script>

<template>
  <KcTheme :theme="theme" :mode="mode">
    <label>
      Theme
      <select v-model="theme">
        <option v-for="name in themeNames" :key="name" :value="name">{{ name }}</option>
      </select>
    </label>
    <KcButton @click="toggle">
      {{ mode === 'siang' ? 'Switch to Malam' : 'Switch to Siang' }}
    </KcButton>
    <p>Current brand color · {{ tokens.brand }}</p>
  </KcTheme>
</template>
```

Each call owns its state. Assigning `theme.value` changes the palette. Calling `toggle()` changes only the mode. The composable leaves the URL, document and storage to the application.

### Nest sections

Within another `KcTheme`, an omitted choice follows its parent. Here the navigation uses Nila in Malam, the button uses Padi in Malam, and the card uses Nila in Siang.

```vue
<template>
  <KcTheme theme="nila" mode="malam">
    <nav>Workshop</nav>
    <KcTheme theme="padi"><KcButton>Join</KcButton></KcTheme>
    <KcTheme mode="siang"><KcCard>Next session</KcCard></KcTheme>
  </KcTheme>
</template>
```

A bare `<KcTheme>` inherits the surrounding CSS variables. For plain HTML, put both attributes on the same element, for example `<html data-kc-theme="bakau" data-kc-mode="malam">`. Without a Vue parent, a named theme defaults to Siang and a mode alone defaults to Zamrud.

### Read tokens without Vue

```ts
import { palettes, type ThemeName, type Mode } from 'kencana-vue/tokens'

function brandColor(theme: ThemeName, mode: Mode) {
  return palettes[theme][mode].brand
}
```

### Existing Siang and Malam projects

The original `<KcTheme theme="malam">` and `data-kc-theme="malam"` still select Zamrud in Malam. The same applies to Siang. The `Theme` type and `themes.siang` and `themes.malam` lookups remain available. With `useTheme()` or `useTheme('malam')`, the original `theme` ref still holds the mode. Pass a palette name, such as `useTheme('zamrud')`, to get independent `theme` and `mode` refs.
