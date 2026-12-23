import type { Meta, StoryObj } from '@storybook/vue3-vite'
import WebSample from './ui/WebSample'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Navigation/Breadcrumb',
  component: WebSample,
  tags: ['autodocs'],
  args: { kind: 'breadcrumb' },
  argTypes: { kind: { table: { disable: true } } },
  parameters: {
    docs: {
      source: { code: webExamples.breadcrumb, language: 'html' },
      description: {
        component:
          'Assign `.items` with labels and optional HTTP(S) or relative links. The last item marks the current page. Supply a unique `label` for each trail.',
      },
    },
  },
} satisfies Meta<typeof WebSample>

export default meta
export const KcBreadcrumb: StoryObj<typeof meta> = { name: 'Playground' }
