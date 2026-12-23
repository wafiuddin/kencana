import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Chat/Chat composer',
  tags: ['autodocs'],
  ...sampleMeta('kc-chat-composer'),
} satisfies Meta

export default meta
export const KcChatComposer: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-chat-composer')
