import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Layout/Image list',
  tags: ['autodocs'],
  ...sampleMeta('kc-image-list'),
} satisfies Meta

export default meta
export const KcImageList: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-image-list')
