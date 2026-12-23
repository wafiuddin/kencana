import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Actions/Speed dial',
  tags: ['autodocs'],
  ...sampleMeta('kc-speed-dial'),
} satisfies Meta

export default meta
export const KcSpeedDial: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-speed-dial')
