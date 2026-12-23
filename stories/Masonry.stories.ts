import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Layout/Masonry',
  tags: ['autodocs'],
  ...sampleMeta('kc-masonry'),
} satisfies Meta

export default meta
export const KcMasonry: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-masonry')
