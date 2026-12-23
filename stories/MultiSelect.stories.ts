import type { Meta, StoryObj } from '@storybook/vue3-vite'
import WebSample from './ui/WebSample'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Forms/Multi Select',
  component: WebSample,
  tags: ['autodocs'],
  args: { kind: 'multiSelect' },
  argTypes: { kind: { table: { disable: true } } },
  parameters: {
    docs: {
      source: { code: webExamples.multiSelect, language: 'html' },
      description: {
        component:
          'Filter workshops by typing. Arrow keys move the highlight. Enter toggles the highlighted option. Escape closes the list. Read every selected ID with FormData.getAll().',
      },
    },
  },
} satisfies Meta<typeof WebSample>

export default meta
export const KcMultiSelect: StoryObj<typeof meta> = { name: 'Playground' }
