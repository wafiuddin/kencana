import type { Meta, StoryObj } from '@storybook/vue3-vite'
import WebSample from './ui/WebSample'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Forms/FileUpload',
  component: WebSample,
  tags: ['autodocs'],
  args: { kind: 'fileUpload' },
  argTypes: { kind: { table: { disable: true } } },
  parameters: {
    docs: {
      source: { code: webExamples.fileUpload, language: 'html' },
      description: {
        component:
          'Use `accept` to hint at file types and `multiple` to allow several. Read the File array from `.files` or `kc-change`. Call `.clear()` to reset. Empty controls omit the field. Validate files on your server.',
      },
    },
  },
} satisfies Meta<typeof WebSample>

export default meta
export const KcFileUpload: StoryObj<typeof meta> = { name: 'Playground' }
