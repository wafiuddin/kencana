import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Navigation/App bar',
  tags: ['autodocs'],
  ...sampleMeta('kc-app-bar'),
} satisfies Meta

export default meta
export const KcAppBar: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-app-bar')
