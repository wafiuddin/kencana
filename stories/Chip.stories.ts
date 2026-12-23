import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Content/Chip',
  tags: ['autodocs'],
  ...sampleMeta('kc-chip'),
} satisfies Meta

export default meta
export const KcChip: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-chip')
