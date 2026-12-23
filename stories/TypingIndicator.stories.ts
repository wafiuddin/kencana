import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Chat/Typing indicator',
  tags: ['autodocs'],
  ...sampleMeta('kc-typing-indicator'),
} satisfies Meta

export default meta
export const KcTypingIndicator: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-typing-indicator')
