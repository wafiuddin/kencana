import type { Meta, StoryObj } from '@storybook/vue3-vite'
import WebSample from './ui/WebSample'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Content/Tooltip',
  component: WebSample,
  tags: ['autodocs'],
  args: { kind: 'tooltip' },
  argTypes: { kind: { table: { disable: true } } },
  parameters: {
    docs: {
      source: { code: webExamples.tooltip, language: 'html' },
      description: {
        component:
          'Put plain text inside the trigger and supplementary help in `label`. Hover, focus or activate to read the hint. Escape hides it. Keep essential instructions visible.',
      },
    },
  },
} satisfies Meta<typeof WebSample>

export default meta
export const KcTooltip: StoryObj<typeof meta> = { name: 'Playground' }
