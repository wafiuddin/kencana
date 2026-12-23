import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Charts/Scatter chart',
  tags: ['autodocs'],
  ...sampleMeta('kc-scatter-chart'),
} satisfies Meta

export default meta
export const KcScatterChart: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-scatter-chart')
