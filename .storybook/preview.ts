import type { Preview } from '@storybook/vue3-vite'
import { setup } from '@storybook/vue3'
import '../assets/styles.css'
import './preview.css'
let roots = 0
setup((app) => {
  app.config.idPrefix = 'kc-preview-' + ++roots
})
const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Kencana palette',
      toolbar: {
        icon: 'paintbrush',
        items: [
          { value: 'siang', title: 'Siang' },
          { value: 'malam', title: 'Malam' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'siang' },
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
    (story, context) => ({
      components: { story },
      setup: () => ({
        mode: context.globals.theme,
        fullscreen: context.parameters.layout === 'fullscreen',
      }),
      template:
        '<div class="kc-theme kc-story" :class="{full:fullscreen}" :data-kc-theme="mode"><story /></div>',
    }),
  ],
}
export default preview
