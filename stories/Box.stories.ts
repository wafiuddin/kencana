import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Layout/Box',
  tags: ['autodocs'],
  ...sampleMeta('kc-box'),
} satisfies Meta

export default meta
export const KcBox: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-box')
