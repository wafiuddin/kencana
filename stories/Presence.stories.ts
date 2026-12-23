import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Chat/Presence',
  tags: ['autodocs'],
  ...sampleMeta('kc-presence'),
} satisfies Meta

export default meta
export const KcPresence: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-presence')
