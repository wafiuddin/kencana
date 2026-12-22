import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import KcSwitch from '../components/KcSwitch.vue'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Forms/Switch',
  component: KcSwitch,
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: { code: webExamples.controls, language: 'html' },
      description: {
        component:
          'Use a switch for a setting that takes effect immediately. Keep its label stable, and let the checked state communicate whether the setting is on.',
      },
    },
  },
  args: {
    label: 'Wind alerts',
    modelValue: true,
    hint: 'Notify me when the forecast changes.',
    disabled: false,
  },

  render: (args) => {
    const [, update] = useArgs()
    return {
      components: { KcSwitch },
      setup: () => ({ args, change: (modelValue: boolean) => update({ modelValue }) }),
      template: `
        <div style="max-width: 24rem; margin-inline: auto">
          <KcSwitch v-bind="args" @update:model-value="change" />
        </div>
      `,
    }
  },
} satisfies Meta<typeof KcSwitch>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Disabled: Story = {
  args: {
    modelValue: false,
    disabled: true,
    hint: 'Enable notifications in the browser first.',
  },
}
