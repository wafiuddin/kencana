import type { Preview } from '@storybook/vue3-vite'
import { setup } from '@storybook/vue3'
import { watchEffect } from 'vue'
import { KcTheme, themeNames } from '../index'
import { useStoryTheme } from '../stories/ui/storyTheme'
import { themeGuide } from '../stories/ui/themeGuide'
import '../assets/styles.css'
import './preview.css'
let roots = 0
setup((app) => {
  app.config.idPrefix = 'kc-preview-' + ++roots
})
const preview: Preview = {
  globalTypes: {
    palette: {
      name: 'Theme',
      description: 'Theme',
      toolbar: {
        icon: 'paintbrush',
        items: themeNames.map((value) => ({ value, title: themeGuide[value].name })),
        dynamicTitle: true,
      },
    },
    // Keep the original global key so links with globals=theme:malam still open in Malam.
    theme: {
      name: 'Mode',
      description: 'Mode',
      toolbar: {
        icon: 'contrast',
        items: [
          { value: 'siang', title: 'Siang', icon: 'sun' },
          { value: 'malam', title: 'Malam', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { palette: 'zamrud', theme: 'siang' },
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
      const { theme, mode } = useStoryTheme()
      return {
        components: { story, KcTheme },
        setup() {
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
