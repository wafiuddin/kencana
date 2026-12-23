import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Navigation/Menubar',
  tags: ['autodocs'],
  ...sampleMeta('kc-menubar'),
} satisfies Meta

export default meta
export const KcMenubar: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-menubar')
