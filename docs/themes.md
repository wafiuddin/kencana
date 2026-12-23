# Kencana themes

A **theme** sets the colors. A **mode** sets the balance between light and dark. The two names come from the sky. [Suria](https://prpm.dbp.gov.my/Cari1?d=72508&keyword=suria) means sun and [Purnama](https://prpm.dbp.gov.my/Cari1?d=73980&keyword=bulan+purnama) evokes the full moon.

Start with **Zamrud** in **Suria** (light), the original Kencana look. Switch to **Purnama** (dark) and the emerald brightens against a deep green canvas. Switch to **Samudera** and the same controls take on the blues of the coast.

## Shape and pattern

The curves of the petals on Kencana’s wau appear on opposite corners of buttons, avatars and selection controls. A small diamond marks the active tab. The spinner uses eight petals, and fine crossing threads show how much of a progress bar is filled.

Keep the surrounding layout simple. A short gold detail already sits beneath card, dialog and table headings. Save a larger motif for a break between sections. In Storybook, open **Components → Guides → Workshop → Weaving Kit** and try packing the supplies in both modes. The basket divider separates the summary from the checklist, and the labels stay readable when the pattern disappears in forced colors.

## Browse the collections

Each collection groups palettes by what inspired their colors. In the [playground gallery](https://wafiuddin.github.io/kencana/#themes), choose a **Collection**, then a **Theme**. Switching collections keeps your current mode. If the current theme belongs to another collection, the first card in the new collection becomes the preview. Choose **All** to see every theme without changing your selection.

Search within the selected collection by theme name, inspiration or the current mode’s brand hex. Try `velvet`, `mangrove` or `#132F61` in Suria. Copy the HTML example beside the heading or open **Foundations** to copy a CSS variable. Share the address to reopen the same collection, theme, mode and page.

Select **Bendang** and choose **View Bendang scene** to see its inspiration in motion on the [playground overview](https://wafiuddin.github.io/kencana/?collection=alam&theme=bendang). The sky ripples in flooded fields. Use the right arrow to move to **Padi**, where a breeze bends the heads of grain. The arrows wrap within your collection. Choose **All collections** to step through all 51 scenes.

Pause or play the illustration with the round button beside it. A pause carries over when you change themes. With reduced motion enabled, each scene opens as a still illustration.

[![Selat in Purnama with all nine illustrated Nusantara palettes](https://raw.githubusercontent.com/wafiuddin/kencana/main/docs/images/themes-purnama.webp)](https://wafiuddin.github.io/kencana/?collection=nusantara&theme=selat&mode=purnama#themes)

In Storybook, use **Collection**, **Theme** and **Mode** on any story. The **Theme** menu lists every palette with its collection so you can jump between groups. Open [Foundations → Themes](https://wafiuddin.github.io/kencana/storybook/?path=/story/design-system-foundations--theme) to browse, or [Compare modes](https://wafiuddin.github.io/kencana/storybook/?path=/story/design-system-foundations--modes&globals=theme:bendang) to see one theme in both modes.

## Where the colors come from

The theme links open each palette in Suria. Both columns show the value of `--kc-brand`. Kencana 1.1 includes 51 palettes, with 24 new choices since 1.0. Use `themeNames` from `@kaikid/kencana/tokens` to check which palettes your installed version includes.

### Warisan · Textile traditions

The heritage here is a skill passed from hand to hand. The green of Zamrud comes from songket, the violet of Tekat from the fabric under raised stitches. Follow the sheen on a fold of silk in Sutera or trace a dyed strip of pandan across a Kelarai mat.

| Theme                                                                                              | Inspiration                                                                                                                              | Suria     | Purnama   |
| -------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| [Zamrud](https://wafiuddin.github.io/kencana/?collection=warisan&theme=zamrud&mode=suria#themes)   | Emerald songket woven with gold thread inspired Kencana’s original green and gold. Ivory lines echo the fine detail on a wau bulan kite. | `#075449` | `#9CE3C7` |
| [Tekat](https://wafiuddin.github.io/kencana/?collection=warisan&theme=tekat&mode=suria#themes)     | A raised flower in gold thread casts a small shadow on violet velvet. Pale rose accents pick out the edges of the petals.                | `#642183` | `#DFA3FF` |
| [Pua](https://wafiuddin.github.io/kencana/?collection=warisan&theme=pua&mode=suria#themes)         | The shuttle crosses the loom, leaving a band of brick red in a length of pua kumbu. Ivory and indigo hold the edges of the weave.        | `#A22421` | `#FF8A77` |
| [Nila](https://wafiuddin.github.io/kencana/?collection=warisan&theme=nila&mode=suria#themes)       | In a piece of indigo batik, dark dye meets fine lines drawn in wax. Lavender and silver carry those lighter details into the interface.  | `#4334A0` | `#B9B0FF` |
| [Sutera](https://wafiuddin.github.io/kencana/?collection=warisan&theme=sutera&mode=suria#themes)   | A rose silk scarf falls into soft folds. Light along the creases gives the mauve fabric a pearly peach edge.                             | `#864366` | `#F1B5D5` |
| [Kelarai](https://wafiuddin.github.io/kencana/?collection=warisan&theme=kelarai&mode=suria#themes) | Interlaced pandan strips make a pattern of diamonds. A band of plum crosses a field of dark green and pale straw.                        | `#285B37` | `#F3D586` |
| [Kebaya](https://wafiuddin.github.io/kencana/?collection=warisan&theme=kebaya&mode=suria#themes)   | A row of golden brooches joins the scalloped edges of an ivory blouse. Pink petals stand out against turquoise.                          | `#006669` | `#77E6E2` |
| [Tanjak](https://wafiuddin.github.io/kencana/?collection=warisan&theme=tanjak&mode=suria#themes)   | Gold threads run up the pointed folds of a maroon headcloth. In the creases the fabric darkens to the color of wine.                     | `#771532` | `#F3C56D` |

### Nusantara · Port to port

Picture a port where ships, goods and ideas meet. Selat follows a trading vessel into the harbor. Cengkih and Gambir take their colors from the cargo. Nyonya finds a painted flower among the dishes on a stall. Nearby, the fruit seller lights a lantern as evening falls.

| Theme                                                                                                  | Inspiration                                                                                                                                                                        | Suria     | Purnama   |
| ------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| [Selat](https://wafiuddin.github.io/kencana/?collection=nusantara&theme=selat&mode=suria#themes)       | A deep blue [strait](https://prpm.dbp.gov.my/Cari1?d=246792&keyword=selat) leads a trading vessel toward the harbor. Polished brass on the deck brings warmth to the blue.         | `#132F61` | `#AAC4FF` |
| [Cengkih](https://wafiuddin.github.io/kencana/?collection=nusantara&theme=cengkih&mode=suria#themes)   | A bowl of [cloves](https://prpm.dbp.gov.my/Cari1?d=243192&keyword=cengkih) sits in the shade of a spice stall. Deep brown buds and muted red shutters lend the palette its warmth. | `#632D38` | `#F5A0A4` |
| [Gambir](https://wafiuddin.github.io/kencana/?collection=nusantara&theme=gambir&mode=suria#themes)     | A riverside plot of gambir supplies the forest green. Downstream, amber light falls across bundles waiting at the wharf.                                                           | `#204F20` | `#A2D48B` |
| [Nyonya](https://wafiuddin.github.io/kencana/?collection=nusantara&theme=nyonya&mode=suria#themes)     | A rose-pink peony on a porcelain plate catches the eye at a market stall. Jade leaves curl around a rim of milky white glaze.                                                      | `#007048` | `#65E6A9` |
| [Manggis](https://wafiuddin.github.io/kencana/?collection=nusantara&theme=manggis&mode=suria#themes)   | A fruit seller sets out a bowl of mangosteens. The deep purple rind frames milky white segments under a bright green cap.                                                          | `#552477` | `#D292FE` |
| [Tanglung](https://wafiuddin.github.io/kencana/?collection=nusantara&theme=tanglung&mode=suria#themes) | As daylight fades, red lanterns light the quay. The folds of paper glow gold against the midnight blue of the harbor.                                                              | `#B2182C` | `#FF827E` |
| [Kopi](https://wafiuddin.github.io/kencana/?collection=nusantara&theme=kopi&mode=suria#themes)         | The first pour of coffee turns a porcelain cup dark brown. A little cream brings out the caramel tones along the rim.                                                              | `#4B2B1D` | `#F0CD91` |
| [Lada](https://wafiuddin.github.io/kencana/?collection=nusantara&theme=lada&mode=suria#themes)         | Glossy leaves frame a cluster of ripening peppercorns. Their red skin adds a bright accent against the deep green.                                                                 | `#213E2A` | `#B3DFAB` |
| [Durian](https://wafiuddin.github.io/kencana/?collection=nusantara&theme=durian&mode=suria#themes)     | Inside a spiked green husk, the ripe flesh glows butter yellow. Deeper gold follows the folds of each lobe.                                                                        | `#715000` | `#FFDC52` |

### Alam · Fields and gardens

Start with a whole field, then look at the plants themselves. [Bendang](https://prpm.dbp.gov.my/Cari1?d=244840&keyword=bendang) takes its name from the flooded rice field. Padi takes its colors from a single stalk. Delima, Orkid, Kenanga and Telang bring the garden into view. Teratai takes us to the pond.

| Theme                                                                                           | Inspiration                                                                                                                                                                  | Suria     | Purnama   |
| ----------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| [Bendang](https://wafiuddin.github.io/kencana/?collection=alam&theme=bendang&mode=suria#themes) | Strips of fresh green and straw gold meet a pale blue horizon. Here and there the water between the seedlings reflects the sky.                                              | `#327216` | `#9AEB69` |
| [Padi](https://wafiuddin.github.io/kencana/?collection=alam&theme=padi&mode=suria#themes)       | Olive stems, golden grain and the cream of husked rice sit together in this palette. The deeper green recalls the stalk as it bends under the weight of the grain.           | `#526315` | `#C5DF78` |
| [Delima](https://wafiuddin.github.io/kencana/?collection=alam&theme=delima&mode=suria#themes)   | A split pomegranate reveals bright ruby seeds inside a burgundy rind. Champagne accents catch the light like the edges of the seeds.                                         | `#951240` | `#FF91B2` |
| [Orkid](https://wafiuddin.github.io/kencana/?collection=alam&theme=orkid&mode=suria#themes)     | The eye travels from the soft pink edges of an orchid through magenta petals to a deep plum center. That shift in intensity separates quiet surfaces from prominent actions. | `#9A196F` | `#FF9CDE` |
| [Kenanga](https://wafiuddin.github.io/kencana/?collection=alam&theme=kenanga&mode=suria#themes) | The curling yellow petals of a kenanga blossom suggest honey and saffron. A leaf-green accent breaks up the warm yellows.                                                    | `#865300` | `#FFCE52` |
| [Telang](https://wafiuddin.github.io/kencana/?collection=alam&theme=telang&mode=suria#themes)   | A butterfly pea blossom opens on a mint-green vine. Fine veins carry the pale center out into the folds of its blue petals.                                                  | `#3542C8` | `#A5B5FF` |
| [Teratai](https://wafiuddin.github.io/kencana/?collection=alam&theme=teratai&mode=suria#themes) | The first petals of a lotus open over a jade pond. Pale blush softens the bright raspberry edges.                                                                            | `#B01460` | `#FF8FC5` |
| [Limau](https://wafiuddin.github.io/kencana/?collection=alam&theme=limau&mode=suria#themes)     | A cut lime reveals a wheel of pale green segments. Light catches the white pith and the glossy green peel.                                                                   | `#456908` | `#C3F650` |
| [Awan](https://wafiuddin.github.io/kencana/?collection=alam&theme=awan&mode=suria#themes)       | A line of peach at the edge of a cloud warms the clear blue of the sky. Hilltops fade to lavender in the distance.                                                           | `#415D9A` | `#B5C8FF` |

### Pesisir · Life by the sea

These colors come from a day spent at the water’s edge. Look below the surface at a reef, then follow the beam of a lighthouse out to sea.

| Theme                                                                                                | Inspiration                                                                                                                                                                                                       | Suria     | Purnama   |
| ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| [Samudera](https://wafiuddin.github.io/kencana/?collection=pesisir&theme=samudera&mode=suria#themes) | The water shifts from turquoise at the shore to deep blue beyond the boats. A sandy accent brings the warmth of the beach into the palette.                                                                       | `#005E9C` | `#82CFFF` |
| [Lepa](https://wafiuddin.github.io/kencana/?collection=pesisir&theme=lepa&mode=suria#themes)         | At a regatta, bright pennants fly above the hull of a lepa. Cobalt water makes their red and yellow stand out from a distance.                                                                                    | `#1543C2` | `#85A0FF` |
| [Mahsuri](https://wafiuddin.github.io/kencana/?collection=pesisir&theme=mahsuri&mode=suria#themes)   | An [island legend](https://www.lada.gov.my/ybhg-dato-kpe-lada-mendekati-budaya-dan-kisah-legenda-di-kota-mahsuri/) suggests a still night on the water. A pearl-white reflection shimmers across a turquoise bay. | `#007164` | `#4CEFD6` |
| [Bayu](https://wafiuddin.github.io/kencana/?collection=pesisir&theme=bayu&mode=suria#themes)         | A breeze stretches white clouds into long curves. Clear sky blue and a burst of sunlit yellow keep the mood bright.                                                                                               | `#006B8B` | `#52E4FF` |
| [Senja](https://wafiuddin.github.io/kencana/?collection=pesisir&theme=senja&mode=suria#themes)       | The last strip of sunlight on the sea turns apricot and coral. At dusk the hills deepen to plum behind it.                                                                                                        | `#AC3628` | `#FF9C82` |
| [Karang](https://wafiuddin.github.io/kencana/?collection=pesisir&theme=karang&mode=suria#themes)     | Sunlight through turquoise water catches orange branches of coral. A flash of blue marks a passing reef fish.                                                                                                     | `#B13809` | `#FF9968` |
| [Suar](https://wafiuddin.github.io/kencana/?collection=pesisir&theme=suar&mode=suria#themes)         | A white tower stands against the deep blue sea. In Purnama the warm yellow beam lights up buttons and links.                                                                                                      | `#17377D` | `#FFDA59` |
| [Penyu](https://wafiuddin.github.io/kencana/?collection=pesisir&theme=penyu&mode=suria#themes)       | Blue water washes over an olive shell. Golden lines trace the plates on a sea turtle’s back.                                                                                                                      | `#0A517D` | `#67D9FF` |
| [Pasir](https://wafiuddin.github.io/kencana/?collection=pesisir&theme=pasir&mode=suria#themes)       | A conch lies in the sand just beyond the tide. Its warm brown spiral contrasts with a green curl of foam.                                                                                                         | `#7A501D` | `#FBC47E` |

### Rimba · Forests from ridge to root

Mist hides the higher slopes. Further down, a tree’s color runs from the canopy to the grain of its timber. Even where the sea reaches the forest, the tangled roots of Bakau draw the eye.

| Theme                                                                                            | Inspiration                                                                                                                                   | Suria     | Purnama   |
| ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- | --------- | --------- |
| [Gunung](https://wafiuddin.github.io/kencana/?collection=rimba&theme=gunung&mode=suria#themes)   | The nearest ridge emerges from the dawn mist in deep pine green. Cool gray softens each successive peak until the mountains meet the sky.     | `#395348` | `#B1CBB7` |
| [Belian](https://wafiuddin.github.io/kencana/?collection=rimba&theme=belian&mode=suria#themes)   | Light breaks through the canopy and falls on the posts of a raised house. Copper traces the edges of the ironwood, nearly black in the shade. | `#321F2D` | `#D3B7BE` |
| [Cengal](https://wafiuddin.github.io/kencana/?collection=rimba&theme=cengal&mode=suria#themes)   | Sunlight cuts through a carved timber screen. Deep brown and honey follow the curling leaves in the grain of the wood.                        | `#57310F` | `#DCA964` |
| [Bakau](https://wafiuddin.github.io/kencana/?collection=rimba&theme=bakau&mode=suria#themes)     | At low tide, copper-colored mangrove roots rise out of a dark teal channel. Glints of sea green on the water inspire the lighter accents.     | `#006771` | `#67DEDF` |
| [Kelip](https://wafiuddin.github.io/kencana/?collection=rimba&theme=kelip&mode=suria#themes)     | A forest stream catches the glow of fireflies. Deep teal gives way to bright yellow-green on buttons and links in Purnama.                    | `#074950` | `#D8F96B` |
| [Enggang](https://wafiuddin.github.io/kencana/?collection=rimba&theme=enggang&mode=suria#themes) | The hornbill’s orange bill catches the sun. A single ivory stripe breaks up the dark flight feathers.                                         | `#202429` | `#FFB034` |
| [Embun](https://wafiuddin.github.io/kencana/?collection=rimba&theme=embun&mode=suria#themes)     | Pale blue light collects in beads of dew, each one a tiny window onto the green leaf underneath.                                              | `#00623C` | `#78EFAB` |
| [Buluh](https://wafiuddin.github.io/kencana/?collection=rimba&theme=buluh&mode=suria#themes)     | Jade and gold follow the bands of light and shade that cross the jointed stems of a bamboo grove.                                             | `#246638` | `#97E799` |

### Pusaka · The family home

A family can pass down a house, a string of pearls, a favorite pot or a board game. Here the marks left by daily use matter as much as the shine of an ornament.

| Theme                                                                                             | Inspiration                                                                                                                                | Suria     | Purnama   |
| ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------- | --------- |
| [Serambi](https://wafiuddin.github.io/kencana/?collection=pusaka&theme=serambi&mode=suria#themes) | The teak of the front steps has worn smooth over many years. Under the eaves, cream light spills onto the boards of the verandah.          | `#80472C` | `#F4BA86` |
| [Mutiara](https://wafiuddin.github.io/kencana/?collection=pusaka&theme=mutiara&mode=suria#themes) | A pearl turns on a fine strand of beads. Its lilac shadow and seafoam glint echo the changing light inside a shell.                        | `#65507D` | `#E3CCFF` |
| [Timah](https://wafiuddin.github.io/kencana/?collection=pusaka&theme=timah&mode=suria#themes)     | A pewter cup catches a band of silver on its rim. The grooves stay graphite gray, giving this palette a quieter range of cool tones.       | `#384858` | `#C2D2E2` |
| [Tanah](https://wafiuddin.github.io/kencana/?collection=pusaka&theme=tanah&mode=suria#themes)     | A well-used cooking pot brings terracotta and copper to the table. The pale beige surfaces recall the dusting of clay on a potter’s wheel. | `#984419` | `#FFA974` |
| [Sayong](https://wafiuddin.github.io/kencana/?collection=pusaka&theme=sayong&mode=suria#themes)   | A labu sayong water jar has a distinctive gourd silhouette. Warm black and smoky gray trace its curves, with copper as a small highlight.  | `#242220` | `#ECE7DC` |
| [Ketupat](https://wafiuddin.github.io/kencana/?collection=pusaka&theme=ketupat&mode=suria#themes) | Young coconut leaves fold over one another around a pouch of rice. Fresh green and yellow strips frame a soft ivory center.                | `#35601D` | `#B6E582` |
| [Congkak](https://wafiuddin.github.io/kencana/?collection=pusaka&theme=congkak&mode=suria#themes) | Light catches the blue glass marbles in a congkak board. The polished wood around each hollow shines a deep red-brown.                     | `#752E22` | `#70E0EF` |
| [Pelita](https://wafiuddin.github.io/kencana/?collection=pusaka&theme=pelita&mode=suria#themes)   | A pool of amber light gathers around a brass oil lamp. The violet shadows behind it deepen as evening falls.                               | `#5D2C61` | `#FFBC51` |

## Compare themes and modes

Every theme keeps the same type, scale, spacing and component shapes. Try **Suar** in both modes. Its primary buttons change from deep blue to beacon yellow. The label switches from ivory to navy with them. Success, warning and danger colors stay consistent across palettes in each mode. Use semantic roles for custom content. For example, pair `--kc-on-brand` text with a `--kc-brand` background. The `--kc-gold` role is decorative and varies by theme. In Samudera it is turquoise. Use `--kc-gold-ink` for accent text on the canvas or paper.

## Titles in Rumi and Jawi

The title pairs **Kencana** with **کنچان**, the [Jawi spelling recorded by Dewan Bahasa dan Pustaka](https://prpm.dbp.gov.my/Cari1?d=243192&keyword=kencana). In Rumi, the fine strokes and curved ends of the lowercase letters echo the wings of the wau bulan. In Jawi, the dots beneath چ repeat the diamond shape in the woven border.

[![Editable Rumi and Jawi title samples with the heading, body and code styles](https://raw.githubusercontent.com/wafiuddin/kencana/main/docs/images/typography-purnama.webp)](https://wafiuddin.github.io/kencana/?mode=purnama#typography)

The [interactive samples](https://wafiuddin.github.io/kencana/#typography) let you type in each script independently. Switch themes or modes to check the contrast. Choose **Reset samples** to return both fields to Kencana.

| Use                               | Typeface           | Weight  | CSS family     |
| --------------------------------- | ------------------ | ------- | -------------- |
| Short Rumi titles and wordmark    | Cormorant Upright  | 600     | `--kc-title`   |
| Jawi titles                       | Noto Naskh Arabic  | 500     | `--kc-jawi`    |
| Section, card and dialog headings | Cormorant Garamond | 700     | `--kc-display` |
| Body text, forms and controls     | DM Sans            | 400–700 | `--kc-font`    |
| Code and token names              | System monospace   | 400     | `--kc-mono`    |

Use `.kc-title` for a short title. In mixed text, isolate Jawi with `<bdi>` and set its language and direction. The class uses `--kc-jawi` for `lang="ms-Arab"`, with normal letter spacing so the strokes join naturally.

```html
<h1 class="kc-title">Kencana <bdi lang="ms-Arab" dir="rtl">کنچان</bdi></h1>
```

For a short Rumi dedication, try the editable **Signature** field in Typography. Import `@kaikid/kencana/css/cursive.css` and set `class="kc-cursive"` to use Dancing Script. The optional stylesheet also provides `--kc-cursive` for custom styles. Keep longer passages and labels in the body typeface.

The full CSS entry `@kaikid/kencana/css` embeds the four core typefaces. Import `@kaikid/kencana/css/index.css` if your app supplies its own fonts or `@kaikid/kencana/css/tokens.css` for custom properties alone.

### Load title fonts separately

[Kencana 1.2.0](releases/v1.2.0.md) adds separate stylesheets for Rumi and Jawi titles. The full CSS entry continues to include both fonts.

For a booking page with system body text and a Rumi title, load the core styles and the Latin title faces. Add the Jawi import for a bilingual title.

```js
import '@kaikid/kencana/css/core.css'
import '@kaikid/kencana/css/rumi.css'
import '@kaikid/kencana/css/jawi.css' // Omit for Rumi only.
```

Use the same `.kc-title` markup shown above. Each title import works independently. Add `@kaikid/kencana/css/body.css` for DM Sans. If you already use the full stylesheet, it includes these fonts.

The optional stylesheets link to WOFF2 files through relative URLs. Deploy your bundler’s emitted assets together. When copying files from the package’s `dist` directory, keep each CSS file beside its referenced WOFF2 files and serve the fonts as `font/woff2`. Include [the font licenses](../THIRD-PARTY-NOTICES.md) with your deployment.

| Cold booking page in Chromium | Requested title fonts                                 | WOFF2 payload |
| ----------------------------- | ----------------------------------------------------- | ------------: |
| Rumi                          | Cormorant Upright 600 Latin                           |  34,624 bytes |
| Rumi and Jawi                 | Cormorant Upright 600 Latin and Noto Naskh Arabic 500 |  91,160 bytes |

The packed consumer checks the rendered glyphs for `کنچان` and `چ ڠ ڤ ڽ ݢ ۏ`. The Rumi page makes one font request. Text that uses Latin Extended characters can also request a 27,132-byte subset. These figures exclude CSS and HTTP headers.

## Optional Kebun collection

From Kencana 1.2.0, import `@kaikid/kencana/css/kebun.css` after the core or full stylesheet to add three garden palettes. Try the [Kebun invitation](https://wafiuddin.github.io/kencana/#examples/kebun) in Suria and Purnama. Both modes supply a complete set of colour roles.

| Theme    | Inspiration                      | Suria brand | Purnama brand |
| -------- | -------------------------------- | ----------- | ------------- |
| `ros`    | Rose petals and dark berry stems | `#a01954`   | `#ff9fc1`     |
| `melur`  | Jasmine flowers in golden light  | `#82550a`   | `#f5d473`     |
| `pudina` | Fresh mint and cool green shade  | `#056664`   | `#6be6c7`     |

Kebun is a CSS collection. Set `data-kc-theme` and `data-kc-mode` together on a plain wrapper. The `kc-theme` element, `themeNames` and `ThemeName` continue to recognise the 51 core palettes. Omit the mode on a Kebun wrapper to start in Suria, even inside Purnama.

```html
<main class="kc-theme" data-kc-theme="ros" data-kc-mode="suria">
  <kc-button>Book a place</kc-button>
  <aside class="kc-theme studio" data-kc-theme="pudina" data-kc-mode="purnama">
    <kc-button>Preview</kc-button>
    <section class="kc-theme" data-kc-theme="melur" data-kc-mode="suria">
      <kc-button>Details</kc-button>
    </section>
  </aside>
</main>
```

Load your overrides after the palette styles. This rule changes the preview button. The nested Melur section supplies its own brand colour.

```css
.studio[data-kc-theme='pudina'][data-kc-mode='purnama'] {
  --kc-brand: #563472;
  --kc-brand-hover: #43265d;
  --kc-on-brand: #ffffff;
}
```

## Use a theme in HTML

Load `@kaikid/kencana/css` and call `defineKencana()` in your [browser entry file](usage.md#start-with-html). Set `theme` to a palette such as `nila` and `mode` to `suria` or `purnama`.

```html
<kc-theme id="workshop" theme="nila" mode="purnama">
  <kc-button id="toggle">Switch to Suria</kc-button>
</kc-theme>
```

In the browser entry file, set the `.mode` property when the button is pressed. Change `.theme` to switch the palette independently.

```js
const scope = document.querySelector('#workshop')
const toggle = document.querySelector('#toggle')
toggle.addEventListener('click', () => {
  scope.mode = scope.mode === 'suria' ? 'purnama' : 'suria'
  toggle.textContent = scope.mode === 'suria' ? 'Switch to Purnama' : 'Switch to Suria'
})
```

For CSS alone, put both attributes on the same element, for example `<html data-kc-theme="bakau" data-kc-mode="purnama">`.

### Group a theme picker

Collections organize the choices in your interface. Pass `theme` and `mode` to `kc-theme`. Use `collectionNames` for display order and `themeCollections` to find the group for a saved selection.

```ts
import {
  collections,
  collectionNames,
  themeCollections,
  type CollectionName,
} from '@kaikid/kencana/tokens'

const groups = collectionNames.map((name) => ({ name, themes: collections[name] }))
const current: CollectionName = themeCollections.mahsuri // 'pesisir'
const choices = collections[current] // ['samudera', 'lepa', 'mahsuri', 'bayu', 'senja', 'karang', 'suar', 'penyu', 'pasir']
```

The flat `themeNames` array begins with `zamrud`. Changing collection order leaves that default in place.

### Nest sections

A nested `kc-theme` inherits whichever choice you omit. Here the navigation uses Nila in Purnama, the button uses Padi in Purnama, and the card uses Nila in Suria.

```html
<kc-theme theme="nila" mode="purnama">
  <nav>Workshop</nav>
  <kc-theme theme="padi"><kc-button>Join</kc-button></kc-theme>
  <kc-theme mode="suria"><kc-card>Next session</kc-card></kc-theme>
</kc-theme>
```

## Read tokens in any framework

```ts
import { palettes, type ThemeName, type Mode } from '@kaikid/kencana/tokens'

function brandColor(theme: ThemeName, mode: Mode) {
  return palettes[theme][mode].brand
}
```

## Theme builder

The theme builder lets you [save and resume a project](theme-projects.md) for both Suria and Purnama, or export both modes as scoped CSS.

In [Foundations](https://wafiuddin.github.io/kencana/#foundations), choose a palette and mode. Edit a color with the swatch picker or enter a six-digit hex value. Preview focus, hover and button text. The builder tests 27 text pairs against a minimum contrast ratio of 4.5 to 1 and 10 control pairs against 3 to 1. The checks use full precision. Review any warnings and test your own layouts, imagery, states and text sizes.

Use **Download CSS** or copy the rule. Import it after Kencana’s stylesheet, then mark the matching theme boundary with the class `studio`. For example, a rule exported for Nila in Purnama applies here.

```html
<kc-theme class="studio" theme="nila" mode="purnama">
  <kc-button>Save workshop</kc-button>
</kc-theme>
```

The selector uses the rendered `data-kc-theme` and `data-kc-mode` attributes. The same class works on a plain wrapper carrying those attributes. Choose **Download both modes as CSS** to save both rules in one file. Drafts stay in memory while the builder is mounted. Reset colors affects only the active palette and mode.
