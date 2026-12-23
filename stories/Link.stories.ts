import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Navigation/Link',
  tags: ['autodocs'],
  ...sampleMeta('kc-link'),
} satisfies Meta

export default meta
export const KcLink: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-link')
