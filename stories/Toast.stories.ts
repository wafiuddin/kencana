import type { Meta, StoryObj } from '@storybook/vue3-vite'
import WebSample from './ui/WebSample'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Feedback/Toast',
  component: WebSample,
  tags: ['autodocs'],
  args: { kind: 'toast' },
  argTypes: { kind: { table: { disable: true } } },
  parameters: {
    docs: {
      source: { code: webExamples.toast, language: 'html' },
      description: {
        component:
          'Use `.open` for a polite, persistent message. Dismissal closes it and emits `kc-dismiss`. Set `dismiss-label` to localize the button.',
      },
    },
  },
} satisfies Meta<typeof WebSample>

export default meta
export const KcToast: StoryObj<typeof meta> = { name: 'Playground' }
