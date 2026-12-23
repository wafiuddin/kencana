import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Forms/Rating',
  tags: ['autodocs'],
  ...sampleMeta('kc-rating'),
} satisfies Meta

export default meta
export const KcRating: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-rating')
