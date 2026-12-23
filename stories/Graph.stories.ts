import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Charts/Graph',
  tags: ['autodocs'],
  ...sampleMeta('kc-graph'),
} satisfies Meta

export default meta
export const KcGraph: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-graph')
