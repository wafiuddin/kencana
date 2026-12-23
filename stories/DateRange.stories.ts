import type { Meta, StoryObj } from '@storybook/vue3-vite'
import WebSample from './ui/WebSample'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Forms/Date Range',
  component: WebSample,
  tags: ['autodocs'],
  args: { kind: 'dateRange' },
  argTypes: { kind: { table: { disable: true } } },
  parameters: {
    docs: {
      source: { code: webExamples.dateRange, language: 'html' },
      description: {
        component:
          'Select the calendar heading to jump to a year on either date. The end calendar disables dates before the start. Both dates can match. If the start changes, an earlier end remains visible for correction.',
      },
    },
  },
} satisfies Meta<typeof WebSample>

export default meta
export const KcDateRange: StoryObj<typeof meta> = { name: 'Playground' }
