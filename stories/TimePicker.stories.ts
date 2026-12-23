import type { Meta, StoryObj } from '@storybook/vue3-vite'
import WebSample from './ui/WebSample'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Forms/TimePicker',
  component: WebSample,
  tags: ['autodocs'],
  args: { kind: 'timePicker' },
  argTypes: { kind: { table: { disable: true } } },
  parameters: {
    docs: {
      source: { code: webExamples.timePicker, language: 'html' },
      description: {
        component:
          'Type a time or use the clock button to choose one. This studio accepts arrivals every 15 minutes from 09:00 to 17:00. Use 24-hour HH:mm strings for value, min and max. The minute-step attribute sets the interval.',
      },
    },
  },
} satisfies Meta<typeof WebSample>

export default meta
export const KcTimePicker: StoryObj<typeof meta> = { name: 'Playground' }
