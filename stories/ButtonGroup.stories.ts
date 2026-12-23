import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Actions/Button group',
  tags: ['autodocs'],
  ...sampleMeta('kc-button-group'),
} satisfies Meta

export default meta
export const KcButtonGroup: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-button-group')
