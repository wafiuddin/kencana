import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Charts/Pie chart',
  tags: ['autodocs'],
  ...sampleMeta('kc-pie-chart'),
} satisfies Meta

export default meta
export const KcPieChart: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-pie-chart')
