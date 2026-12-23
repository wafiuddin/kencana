import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { collectionNames, collections, themeNames } from '../composables/generated/tokens'
import SceneGuide from '../playground/app/scenes/SceneGuide.vue'
import ThemeIllustration from '../playground/app/scenes/ThemeIllustration.vue'
import ThemeArt from '../stories/ui/ThemeArt.vue'
import { themeGuide } from '../stories/ui/themeGuide'

describe('Playground illustrations', () => {
  it('provides a distinct gallery drawing for every theme while the scene loads', () => {
    const drawings = new Set<string>()
    for (const theme of themeNames) {
      const art = mount(ThemeArt, { props: { theme } })
      expect(art.find('path').exists(), theme).toBe(true)
      drawings.add(art.get('svg').element.innerHTML)
      art.unmount()
    }
    expect(drawings.size).toBe(themeNames.length)
  })

  // Zamrud uses the shared wau, covered by the Storybook browser tests.
  for (const theme of themeNames) {
    if (theme === 'zamrud') continue
    it(`loads the ${theme} artwork and relights it for Purnama`, async () => {
      const illustration = mount(ThemeIllustration, { props: { theme, night: false } })
      await vi.dynamicImportSettled()
      await flushPromises()
      const svg = illustration.get('svg')
      expect(svg.attributes('aria-label')).toBeTruthy()
      const day = svg.element.innerHTML
      for (const night of [false, true]) {
        await illustration.setProps({ night })
        expect(svg.find('path').exists()).toBe(true)
        const ids = svg.findAll('[id]').map((node) => node.attributes('id'))
        expect(new Set(ids).size).toBe(ids.length)
        for (const [, id] of svg.element.innerHTML.matchAll(/(?:url\(#|href="#)([^)"]+)/g)) {
          expect(ids).toContain(id)
        }
      }
      expect(svg.element.innerHTML).not.toBe(day)
      illustration.unmount()
    })
  }

  for (const collection of ['all', ...collectionNames] as const) {
    it(`wraps the scene controls within ${collection} in gallery order`, async () => {
      const list =
        collection === 'all'
          ? collectionNames.flatMap((key) => collections[key])
          : collections[collection]
      const first = list[0]
      const last = list[list.length - 1]
      const guide = mount(SceneGuide, { props: { theme: first, collection } })
      expect(guide.text()).toContain(themeGuide[first].inspiration)
      await guide.get('button[aria-label="Previous scene"]').trigger('click')
      await guide.setProps({ theme: last })
      expect(guide.text()).toContain(themeGuide[last].inspiration)
      await guide.get('button[aria-label="Next scene"]').trigger('click')
      expect(guide.emitted('select')).toEqual([[last], [first]])
      guide.unmount()
    })
  }
})
