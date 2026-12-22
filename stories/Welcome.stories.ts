import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useGlobals } from 'storybook/preview-api'
import ShowcasePage from './ui/ShowcasePage.vue'
import type { Theme } from '../index'
const meta = {
  title: 'Overview/Welcome',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
} satisfies Meta
export default meta
export const Explore: StoryObj<typeof meta> = {
  render: () => {
    const [globals, updateGlobals] = useGlobals()
    return {
      components: { ShowcasePage },
      setup: () => ({ mode: globals.theme, set: (theme: Theme) => updateGlobals({ theme }) }),
      template: '<ShowcasePage :mode="mode" @change="set"/>',
    }
  },
}
