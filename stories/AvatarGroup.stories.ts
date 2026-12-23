import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { sampleMeta, alternateSample } from './ui/collectionStories'

const meta = {
  title: 'Components/Content/Avatar group',
  tags: ['autodocs'],
  ...sampleMeta('kc-avatar-group'),
} satisfies Meta

export default meta
export const KcAvatarGroup: StoryObj<typeof meta> = { name: 'Playground' }
export const Variant: StoryObj<typeof meta> = alternateSample('kc-avatar-group')
