import type { Meta, StoryObj } from '@storybook/vue3-vite'
import StartGuide from './ui/StartGuide.vue'
const meta = {
  title: 'Overview/Getting started',
  component: StartGuide,
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof StartGuide>
export default meta
export const Installation: StoryObj<typeof meta> = {}
