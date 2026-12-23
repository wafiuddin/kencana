import type { Meta, StoryObj } from '@storybook/vue3-vite'
import WebSample from './ui/WebSample'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Feedback/Skeleton',
  component: WebSample,
  tags: ['autodocs'],
  args: { kind: 'skeleton' },
  argTypes: { kind: { table: { disable: true } } },
  parameters: {
    docs: {
      source: { code: webExamples.skeleton, language: 'html' },
      description: {
        component:
          'Set `lines` from 1 to 12. Supply a loading `label` for a status or omit it for a decorative placeholder. Replace it when content is ready.',
      },
    },
  },
} satisfies Meta<typeof WebSample>

export default meta
export const KcSkeleton: StoryObj<typeof meta> = { name: 'Playground' }
