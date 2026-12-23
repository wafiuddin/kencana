import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Forms/Transfer list',
  tags: ['autodocs'],
  ...sampleMeta('kc-transfer-list'),
} satisfies Meta

export default meta
export const KcTransferList: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-transfer-list')
