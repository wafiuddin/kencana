import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Charts/Gauge',
  tags: ['autodocs'],
  ...sampleMeta('kc-gauge'),
} satisfies Meta

export default meta
export const KcGauge: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-gauge')
