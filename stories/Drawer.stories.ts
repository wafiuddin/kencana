import type { Meta, StoryObj } from '@storybook/vue3-vite'
import WebSample from './ui/WebSample'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Navigation/Drawer',
  component: WebSample,
  tags: ['autodocs'],
  args: { kind: 'drawer' },
  argTypes: { kind: { table: { disable: true } } },
  parameters: {
    docs: {
      source: { code: webExamples.drawer, language: 'html' },
      description: {
        component:
          'A modal side panel. Supply `title`, optional `side="start"` and footer slot. Control `.open` or call `.showModal()` and `.close()`. Synchronize on `kc-close`.',
      },
    },
  },
} satisfies Meta<typeof WebSample>

export default meta
export const KcDrawer: StoryObj<typeof meta> = { name: 'Playground' }
