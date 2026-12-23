import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Layout/Stack',
  tags: ['autodocs'],
  ...sampleMeta('kc-stack'),
} satisfies Meta

export default meta
export const KcStack: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-stack')
