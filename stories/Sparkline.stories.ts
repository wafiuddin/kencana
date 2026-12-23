import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Charts/Sparkline',
  tags: ['autodocs'],
  ...sampleMeta('kc-sparkline'),
} satisfies Meta

export default meta
export const KcSparkline: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-sparkline')
