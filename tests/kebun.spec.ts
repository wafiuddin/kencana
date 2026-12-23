import { expect, it } from 'vitest'
import { palettes, themeNames } from '../composables/generated/tokens'
import kebun from '../design-tokens/kebun.json'
import { contrast, controlPairs, textPairs } from '../utils/contrast'

it('keeps the optional garden collection outside the core theme registry', () => {
  expect(themeNames).toHaveLength(51)
  expect(Object.keys(kebun)).toEqual(['ros', 'melur', 'pudina'])
  for (const name of Object.keys(kebun)) expect(themeNames).not.toContain(name)
})

for (const [name, palette] of Object.entries(kebun)) {
  for (const mode of ['suria', 'purnama'] as const) {
    it(`checks all text and control pairs for ${name} in ${mode}`, () => {
      const colors = { ...palettes.zamrud[mode], ...palette[mode] }
      for (const [pairs, threshold] of [
        [textPairs, 4.5],
        [controlPairs, 3],
      ] as const) {
        for (const [foreground, background] of pairs)
          expect(
            contrast(colors[foreground], colors[background]),
            foreground + ' on ' + background,
          ).toBeGreaterThanOrEqual(threshold)
      }
    })
  }
}
