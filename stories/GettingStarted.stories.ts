import type { Meta, StoryObj } from '@storybook/vue3-vite'
import StartGuide from './ui/StartGuide.vue'
import { useStoryTheme } from './ui/storyTheme'
const meta = {
  title: 'Overview/Getting started',
  parameters: { controls: { disable: true } },
} satisfies Meta
export default meta
export const Installation: StoryObj<typeof meta> = {
  render: () => {
    const selection = useStoryTheme()
    return {
      components: { StartGuide },
      setup: () => selection,
      template: '<StartGuide :theme="theme" :mode="mode" />',
    }
  },
}
