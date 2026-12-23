import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Actions/Floating action button',
  tags: ['autodocs'],
  ...sampleMeta('kc-fab'),
} satisfies Meta

export default meta
export const KcFab: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-fab')
