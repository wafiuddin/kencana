import type { Meta, StoryObj } from '@storybook/vue3-vite'
import WebSample from './ui/WebSample'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Navigation/Stepper',
  component: WebSample,
  tags: ['autodocs'],
  args: { kind: 'stepper' },
  argTypes: { kind: { table: { disable: true } } },
  parameters: {
    docs: {
      source: { code: webExamples.stepper, language: 'html' },
      description: {
        component:
          'Assign `.items` with unique values and matching panel slots. Label the sequence. Set `.value` to the active step and listen for `kc-change`. Disable steps until their prerequisites are met. The parent owns validation.',
      },
    },
  },
} satisfies Meta<typeof WebSample>

export default meta
export const KcStepper: StoryObj<typeof meta> = { name: 'Playground' }
