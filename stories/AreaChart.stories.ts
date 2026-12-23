import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Charts/Area chart',
  tags: ['autodocs'],
  ...sampleMeta('kc-area-chart'),
} satisfies Meta

export default meta
export const KcAreaChart: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-area-chart')
