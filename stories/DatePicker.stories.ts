import type { Meta, StoryObj } from '@storybook/vue3-vite'
import WebSample from './ui/WebSample'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Forms/DatePicker',
  component: WebSample,
  tags: ['autodocs'],
  args: { kind: 'datePicker' },
  argTypes: { kind: { table: { disable: true } } },
  parameters: {
    docs: {
      source: { code: webExamples.datePicker, language: 'html' },
      description: {
        component:
          'Type a date or open the Kencana calendar with the calendar button or Alt+Down. Use arrow keys to explore, Page Up and Page Down to change month, Enter to select and Escape to cancel. Set value, min and max using ISO dates such as 2027-02-18.',
      },
    },
  },
} satisfies Meta<typeof WebSample>

export default meta
export const KcDatePicker: StoryObj<typeof meta> = { name: 'Playground' }
