import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Widgets/Tree view',
  tags: ['autodocs'],
  ...sampleMeta('kc-tree-view'),
} satisfies Meta

export default meta
export const KcTreeView: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-tree-view')
