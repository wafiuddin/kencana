import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Content/List',
  tags: ['autodocs'],
  ...sampleMeta('kc-list'),
} satisfies Meta

export default meta
export const KcList: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-list')
