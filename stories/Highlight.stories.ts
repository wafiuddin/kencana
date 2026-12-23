import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Content/Highlight',
  tags: ['autodocs'],
  ...sampleMeta('kc-highlight'),
} satisfies Meta

export default meta
export const KcHighlight: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-highlight')
