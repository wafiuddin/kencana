import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Layout/Paper',
  tags: ['autodocs'],
  ...sampleMeta('kc-paper'),
} satisfies Meta

export default meta
export const KcPaper: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-paper')
