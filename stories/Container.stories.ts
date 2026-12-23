import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Layout/Container',
  tags: ['autodocs'],
  ...sampleMeta('kc-container'),
} satisfies Meta

export default meta
export const KcContainer: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-container')
