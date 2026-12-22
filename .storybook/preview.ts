import type { Preview } from '@storybook/vue3-vite'
import { setup } from '@storybook/vue3'
import { watchEffect } from 'vue'
import { KcTheme, collectionNames, collections } from '../index'
import { useStoryTheme } from '../stories/ui/storyTheme'
import { collectionGuide, themeGuide } from '../stories/ui/themeGuide'
import '../assets/styles.css'
import './preview.css'
let roots = 0
setup((app) => {
  app.config.idPrefix = 'kc-preview-' + ++roots
})
const preview: Preview = {
  globalTypes: {
    collection: {
      name: 'Collection',
      description: 'Collection',
      toolbar: {
        icon: 'stacked',
        items: [
          { value: 'all', title: 'All collections' },
          ...collectionNames.map((value) => ({ value, title: collectionGuide[value].name })),
        ],
        dynamicTitle: true,
      },
    },
    palette: {
      name: 'Theme',
      description: 'Theme',
      toolbar: {
        icon: 'paintbrush',
        items: collectionNames.flatMap((key) =>
          collections[key].map((value) => ({
            value,
            title: themeGuide[value].name,
            right: collectionGuide[key].name,
          })),
        ),
        dynamicTitle: true,
      },
    },
    // Keep the original global key so links with globals=theme:malam still open in Purnama.
    theme: {
      name: 'Mode',
      description: 'Mode',
      toolbar: {
        icon: 'contrast',
        items: [
          { value: 'suria', title: 'Suria', icon: 'sun' },
          { value: 'purnama', title: 'Purnama', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { collection: 'all', palette: 'zamrud', theme: 'suria' },
  parameters: {
    backgrounds: { disable: true },
    options: {
      storySort: {
        order: [
          'Overview',
          ['Welcome', 'Getting started'],
          'Design System',
          ['Foundations', 'Icons'],
          'Components',
          ['Guides', 'Actions', 'Forms', 'Content', 'Navigation', 'Feedback'],
          'Widgets',
        ],
      },
    },
  },
  decorators: [
    (story, context) => {
      const { theme, mode, syncToolbar } = useStoryTheme()
      return {
        components: { story, KcTheme },
        setup() {
          syncToolbar()
          // Cover the area around centered stories without recoloring the surrounding Docs page.
          if (context.viewMode === 'story') {
            const { dataset } = document.body
            watchEffect((onCleanup) => {
              dataset.kcTheme = theme.value
              dataset.kcMode = mode.value
              onCleanup(() => {
                delete dataset.kcTheme
                delete dataset.kcMode
              })
            })
          }
          return { theme, mode, fullscreen: context.parameters.layout === 'fullscreen' }
        },
        template: `
          <KcTheme class="kc-story" :class="{ full: fullscreen }" :theme="theme" :mode="mode">
            <story />
          </KcTheme>
        `,
      }
    },
  ],
}
export default preview
