import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Feedback/Circular progress',
  tags: ['autodocs'],
  ...sampleMeta('kc-circular-progress'),
} satisfies Meta

export default meta
export const KcCircularProgress: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-circular-progress')
