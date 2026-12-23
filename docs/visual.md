# Visual regression checks

Run these commands from the repository root with Node 24 and Docker running.

```sh
npm ci
npm run build-storybook
npm run test:visual
```

The first run may download the Playwright image. Chromium runs in a Linux x64 container on both developer machines and CI. An ARM machine needs x64 emulation. The runner serves the local Storybook build on loopback inside the container with external networking disabled. The default run mounts the PNGs read-only and fails if a reference is missing.

## Coverage

The suite compares 76 full-page screenshots. Each story runs in Zamrud with both Suria and Purnama at 390 and 1280 CSS pixels wide. The viewport height is 600 CSS pixels. It uses a scale factor of one, reduced motion, hidden carets and the fonts bundled by Storybook.

| Story         | State captured                                                                                                                               |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Rating        | The third motif selected with ArrowLeft                                                                                                      |
| Transfer list | A brush checked for transfer with a second tool already selected                                                                             |
| Speed dial    | The last command focused after opening with ArrowUp                                                                                          |
| Bar chart     | Positive and negative seat changes on one scale                                                                                              |
| Line chart    | Workshop attendance with all seven readings revealed                                                                                         |
| Graph         | The Market node selected using Space with its connections highlighted                                                                        |
| Chat          | A reply sent with Enter while the typing indicator is visible                                                                                |
| Image list    | Three illustrated textile motifs in a responsive grid                                                                                        |
| Date picker   | June 2027 with the clock fixed on the 8th, the 17th selected and the 18th focused                                                            |
| Year grid     | The end calendar with 2027 selected, 2028 focused and 2029 marked as the current year                                                        |
| Time picker   | The hour focused with 10:30 selected in a 15-minute schedule                                                                                 |
| Plan a visit  | Two selected workshops, a date range, an arrival time and a guest count increased with Space                                                 |
| Weaving kit   | The second item checked with Space, a woven progress bar, an avatar, a motif divider, a badge and an action                                  |
| Button        | The variant matrix with three sizes, loading and disabled examples                                                                           |
| Text field    | An invalid email with a long message at 150% text size                                                                                       |
| Dialog        | A modal opened with Enter, with focus on the close button                                                                                    |
| Data table    | Launch sites sorted by wind speed. At narrow width the test checks that the sorted cell scrolls into view, then returns to the first column. |
| Icons         | A search for the wau motif, with its HTML markup visible                                                                                     |
| Dropdown      | A menu opened with ArrowUp, with the last item focused                                                                                       |

Each case checks the intended state, waits for fonts and images, runs axe on the preview, and checks for page errors and horizontal overflow. The comparison permits up to 20 differing pixels with a per-pixel threshold of 0.1. The [accessibility checks](accessibility.md) separately exercise installed Web Components in three browser engines.

## Review a change

Rebuild Storybook after changing a component or its styles. Filter by story ID, width or mode to investigate a specific difference.

```sh
npm run test:visual -- --grep 'variant-matrix-390-suria'
```

Compare the expected, actual and diff PNGs under `test-results/visual/chromium/`. Check the trace and `checks.json` for rendering, console or accessibility issues. If the intended state fails first, the test can stop before comparing pixels.

To record an intentional visual change, update just the relevant references and run the comparison again.

```sh
npm run test:visual -- --update-snapshots --grep 'variant-matrix-390-suria'
npm run test:visual
```

Review the changed files in `tests/visual/baselines/` and explain the visual change in the commit. When renaming a story, update its case in `tests/visual/stories.visual.ts` and review the corresponding filenames. The suite reports obsolete PNGs. When upgrading Playwright, update the image version and digest in `scripts/test-visual.mjs` and inspect any differences from the new rendering environment.
