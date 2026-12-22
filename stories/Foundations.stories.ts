import type { Meta, StoryObj } from '@storybook/vue3-vite'
import FoundationsPanel from './ui/FoundationsPanel.vue'
import { KcTheme, KcButton } from '../index'
const meta = {
  title: 'Design System/Foundations',
  parameters: { controls: { disable: true } },
} satisfies Meta
export default meta
export const Tokens: StoryObj<typeof meta> = {
  render: (_, context) => ({
    components: { FoundationsPanel },
    setup: () => ({ mode: context.globals.theme }),
    template: '<FoundationsPanel :theme="mode"/>',
  }),
}
export const Theme: StoryObj<typeof meta> = {
  render: () => ({
    components: { KcTheme, KcButton },
    template: `<div class="kc-story-stack"><KcTheme v-for="name in ['siang','malam']" :key="name" :theme="name" style="padding:1.5rem"><h2 style="font-family:var(--kc-display)">{{name}}</h2><KcButton icon="bunga">Continue</KcButton></KcTheme></div>`,
  }),
}
