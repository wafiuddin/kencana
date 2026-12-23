import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Feedback/Backdrop',
  tags: ['autodocs'],
  ...sampleMeta('kc-backdrop'),
} satisfies Meta

export default meta
export const KcBackdrop: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-backdrop')
