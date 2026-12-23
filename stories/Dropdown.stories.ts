import type { Meta, StoryObj } from '@storybook/vue3-vite'
import WebSample from './ui/WebSample'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Actions/Dropdown',
  component: WebSample,
  tags: ['autodocs'],
  args: { kind: 'dropdown' },
  argTypes: { kind: { table: { disable: true } } },
  parameters: {
    docs: {
      source: { code: webExamples.dropdown, language: 'html' },
      description: {
        component:
          'Set `label` and assign `.items` with label, value and optional disabled state. Listen for `kc-change` with the action value. Arrow keys, Home, End and Escape navigate the menu.',
      },
    },
  },
} satisfies Meta<typeof WebSample>

export default meta
export const KcDropdown: StoryObj<typeof meta> = { name: 'Playground' }
