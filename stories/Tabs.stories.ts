import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import KcTabs from '../components/KcTabs.vue'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Navigation/Tabs',
  component: KcTabs,
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: { code: webExamples.tabs, language: 'html' },
      description: {
        component:
          'Use tabs for related views of the same content. Give each item a unique value and supply a matching named slot. Left and Right move between available tabs. Home and End jump to the first and last.',
      },
    },
  },
  args: {
    label: 'Flight log',
    modelValue: 'route',
    items: [
      { label: 'Route', value: 'route' },
      { label: 'Weather', value: 'weather' },
      { label: 'Notes', value: 'notes' },
    ],
  },
  argTypes: {
    modelValue: { control: 'select', options: ['route', 'weather', 'notes'] },
  },
  render: (args) => {
    const [, update] = useArgs()
    return {
      components: { KcTabs },
      setup: () => ({ args, select: (modelValue: string) => update({ modelValue }) }),
      template: `
        <div style="max-width: 32rem; margin-inline: auto">
          <KcTabs v-bind="args" @update:model-value="select">
            <template #route>Start on the eastern ridge and follow the coast to Teluk Bahang.</template>
            <template #weather>Light cloud with a steady breeze from the west.</template>
            <template #notes>Bring an extra reel of line for the afternoon flight.</template>
          </KcTabs>
        </div>
      `,
    }
  },
} satisfies Meta<typeof KcTabs>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const UnavailableView: Story = {
  args: {
    items: meta.args.items.map((item) => ({ ...item, disabled: item.value === 'weather' })),
  },
}
