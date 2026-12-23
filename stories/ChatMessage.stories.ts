import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Chat/Chat message',
  tags: ['autodocs'],
  ...sampleMeta('kc-chat-message'),
} satisfies Meta

export default meta
export const KcChatMessage: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-chat-message')
