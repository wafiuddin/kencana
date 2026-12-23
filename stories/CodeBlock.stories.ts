import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Content/Code block',
  tags: ['autodocs'],
  ...sampleMeta('kc-code-block'),
} satisfies Meta

export default meta
export const KcCodeBlock: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-code-block')
