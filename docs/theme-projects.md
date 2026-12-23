# Save a theme project

A project keeps the six editable colors for Suria and Purnama together. Open [Foundations](https://wafiuddin.github.io/kencana/#foundations) in the playground or the [theme builder in Storybook](https://wafiuddin.github.io/kencana/storybook/?path=/story/design-system-foundations--builder). Save a JSON file to keep editing or export CSS to use the colors in your app.

## Edit and save

1. Choose a theme such as Zamrud. In the builder, choose **Suria** and enter a six-digit hex value such as `#123456` for Brand.
2. Switch the builder to **Purnama** and set Brand to `#fedcba`. The switch changes the sample while the rest of the page keeps its mode. **Reset colors** restores only the mode you are editing.
3. Review the contrast results in both modes. Correct any incomplete hex values before saving. The builder allows you to save work with contrast warnings so you can refine it later.
4. Choose **Download project JSON**. Keep `kencana-zamrud.json` for the next editing session. Drafts stay in memory until you leave the panel.

## Resume editing

Select the same theme and choose **Import project JSON**. A successful import replaces both drafts for that theme. Save your current project first if you want to keep another copy. The file is read in your browser.

Version 1 projects contain a numeric `version`, a `theme` name, and two color maps named `suria` and `purnama`. Each map must contain exactly `brand`, `on-brand`, `brand-hover`, `ink`, `paper` and `focus` as six-digit hex strings. Files over 16 KiB, mismatched themes, unexpected keys and invalid values leave your drafts unchanged. A later edit or import takes priority over a pending file read.

## Apply the colors

Choose **Download both modes as CSS** to save two rules in `kencana-zamrud.css`. **Download CSS** still saves the single mode visible in the preview. Load the desired file after Kencana’s stylesheet.

```js
import '@kaikid/kencana/css'
import './kencana-zamrud.css'
import { defineButton, defineTheme } from '@kaikid/kencana'

defineTheme()
defineButton()
```

Put the `studio` class on each theme boundary that should use the project. Here the first two sections pick up the saved colors and the third keeps its original Zamrud colors.

```html
<kc-theme class="studio" theme="zamrud" mode="suria">
  <kc-button>Book a place</kc-button>
</kc-theme>
<kc-theme class="studio" theme="zamrud" mode="purnama">
  <kc-button>Join the evening class</kc-button>
</kc-theme>
<kc-theme theme="zamrud" mode="suria">
  <kc-button>Browse workshops</kc-button>
</kc-theme>
```

The rules also match ordinary wrappers carrying `class="studio"`, `data-kc-theme="zamrud"` and the appropriate `data-kc-mode`. See [Kencana themes](themes.md) for more on nesting and color roles.
