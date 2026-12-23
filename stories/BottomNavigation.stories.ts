import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Navigation/Bottom navigation',
  tags: ['autodocs'],
  ...sampleMeta('kc-bottom-navigation'),
} satisfies Meta

export default meta
export const KcBottomNavigation: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-bottom-navigation')
