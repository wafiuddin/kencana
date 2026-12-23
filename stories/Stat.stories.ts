import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Content/Stat',
  tags: ['autodocs'],
  ...sampleMeta('kc-stat'),
} satisfies Meta

export default meta
export const KcStat: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-stat')
