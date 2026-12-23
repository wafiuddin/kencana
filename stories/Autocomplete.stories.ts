import type { Meta, StoryObj } from '@storybook/vue3-vite'
import WebSample from './ui/WebSample'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Forms/Autocomplete',
  component: WebSample,
  tags: ['autodocs'],
  args: { kind: 'autocomplete' },
  argTypes: { kind: { table: { disable: true } } },
  parameters: {
    docs: {
      source: { code: webExamples.autocomplete, language: 'html' },
      description: {
        component:
          'Assign `.options` like a select. Users can type free text, or choose a suggestion with the arrow keys and Enter. Escape closes suggestions. A choice shows the label and submits the option value. Listen for `kc-change`.',
      },
    },
  },
} satisfies Meta<typeof WebSample>

export default meta
export const KcAutocomplete: StoryObj<typeof meta> = { name: 'Playground' }
