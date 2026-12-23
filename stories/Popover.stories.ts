import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Feedback/Popover',
  tags: ['autodocs'],
  ...sampleMeta('kc-popover'),
} satisfies Meta

export default meta
export const KcPopover: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-popover')
