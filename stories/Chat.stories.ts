import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Chat/Chat',
  tags: ['autodocs'],
  ...sampleMeta('kc-chat'),
} satisfies Meta

export default meta
export const KcChat: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-chat')
