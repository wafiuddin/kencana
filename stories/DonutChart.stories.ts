import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Charts/Donut chart',
  tags: ['autodocs'],
  ...sampleMeta('kc-donut-chart'),
} satisfies Meta

export default meta
export const KcDonutChart: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-donut-chart')
