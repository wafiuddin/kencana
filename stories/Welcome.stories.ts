import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ShowcasePage from './ui/ShowcasePage.vue'
import { useStoryTheme } from './ui/storyTheme'
const meta = {
  title: 'Overview/Welcome',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
} satisfies Meta
export default meta
export const Explore: StoryObj<typeof meta> = {
  render: () => {
    const selection = useStoryTheme()
    return {
      components: { ShowcasePage },
      setup: () => selection,
      template: `
        <ShowcasePage :collection="collection" @collection-change="setCollection" :theme="theme" :mode="mode" @change="setMode" @theme-change="setTheme" />
      `,
    }
  },
}
