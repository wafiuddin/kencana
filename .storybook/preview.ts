import type { Preview } from '@storybook/vue3-vite'
import { setup } from '@storybook/vue3'
import { watchEffect } from 'vue'
import { KcTheme } from '../components'
import { collectionNames, collections } from '../composables/generated/tokens'
import { useStoryTheme } from '../stories/ui/storyTheme'
import { collectionGuide, themeGuide } from '../stories/ui/themeGuide'
import '../assets/styles.css'
import './preview.css'
let roots = 0
setup((app) => {
  app.config.idPrefix = 'kc-preview-' + ++roots
})
const preview: Preview = {
  // The interactive demos use Vue internally. Label the controls with the public DOM API.
  argTypesEnhancers: [
    ({ argTypes, title }) => {
      const names: Record<string, string> = {
        modelValue: /\/(Checkbox|Switch)$/.test(title)
          ? 'checked'
          : title.endsWith('/Dialog')
            ? 'open'
            : 'value',
        trailingIcon: 'trailing-icon',
        dismissLabel: 'dismiss-label',
        hideValue: 'hide-value',
        headingLevel: 'heading-level',
        rowKey: 'row-key',
        emptyText: 'empty-text',
      }
      return Object.fromEntries(
        Object.entries(argTypes).map(([key, item]) => {
          // Only editable text slots belong in Controls. Scoped slot callbacks
          // and model update handlers are internal to the demo renderer.
          const control = typeof item.control === 'object' ? item.control.type : item.control
          const internalSlot = item.table?.category === 'slots' && control !== 'text'
          if (key.startsWith('update:') || key === 'dismiss' || internalSlot)
            return [key, { ...item, table: { ...item.table, disable: true } }]
          return [key, names[key] ? { ...item, name: names[key] } : item]
        }),
      )
    },
  ],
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
    theme: {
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
    mode: {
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
  initialGlobals: { collection: 'all', theme: 'zamrud', mode: 'suria' },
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
          [
            'Guides',
            'Actions',
            'Forms',
            'Content',
            'Navigation',
            'Feedback',
            'Layout',
            'Charts',
            'Chat',
          ],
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
