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
          'Provide a label and an ISO date such as `2027-02-18` for `value`, `min` or `max`. The browser supplies a localized calendar. The submitted value and `kc-change` detail are date strings without a time zone.',
      },
    },
  },
} satisfies Meta<typeof WebSample>

export default meta
export const KcDatePicker: StoryObj<typeof meta> = { name: 'Playground' }
