import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Chat/Reactions',
  tags: ['autodocs'],
  ...sampleMeta('kc-reactions'),
} satisfies Meta

export default meta
export const KcReactions: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-reactions')
