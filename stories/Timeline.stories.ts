import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Content/Timeline',
  tags: ['autodocs'],
  ...sampleMeta('kc-timeline'),
} satisfies Meta

export default meta
export const KcTimeline: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-timeline')
