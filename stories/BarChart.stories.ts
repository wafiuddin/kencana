import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Widgets/Bar chart',
  tags: ['autodocs'],
  ...sampleMeta('kc-bar-chart'),
} satisfies Meta

export default meta
export const KcBarChart: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-bar-chart')
