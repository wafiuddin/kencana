import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Feedback/Empty state',
  tags: ['autodocs'],
  ...sampleMeta('kc-empty-state'),
} satisfies Meta

export default meta
export const KcEmptyState: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-empty-state')
