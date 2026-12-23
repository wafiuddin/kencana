import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Actions/Toggle button',
  tags: ['autodocs'],
  ...sampleMeta('kc-toggle-button'),
} satisfies Meta

export default meta
export const KcToggleButton: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-toggle-button')
