import type { Meta, StoryObj } from '@storybook/vue3-vite'
import WebSample from './ui/WebSample'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Forms/Number Field',
  component: WebSample,
  tags: ['autodocs'],
  args: { kind: 'numberField' },
  argTypes: { kind: { table: { disable: true } } },
  parameters: {
    docs: {
      source: { code: webExamples.numberField, language: 'html' },
      description: {
        component:
          'Set min, max and step on a numeric field. Arrow keys and the two buttons use native stepping. An empty value stays distinct from zero.',
      },
    },
  },
} satisfies Meta<typeof WebSample>

export default meta
export const KcNumberField: StoryObj<typeof meta> = { name: 'Playground' }
