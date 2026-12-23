import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Content/Typography',
  tags: ['autodocs'],
  ...sampleMeta('kc-typography'),
} satisfies Meta

export default meta
export const KcTypography: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-typography')
