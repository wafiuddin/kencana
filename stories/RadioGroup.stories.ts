import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import KcRadioGroup from '../components/KcRadioGroup.vue'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Forms/Radio group',
  component: KcRadioGroup,
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: { code: webExamples.choice, language: 'html' },
      description: {
        component:
          'Use radio buttons when people need to compare a few mutually exclusive choices at a glance. Set a name for form submission. Arrow keys change the active choice.',
      },
    },
  },
  args: {
    label: 'Forecast interval',
    options: [
      {
        label: 'Every hour',
        value: 'hourly',
      },
      {
        label: 'Every morning',
        value: 'daily',
      },
      {
        label: 'Once a week',
        value: 'weekly',
      },
    ],
    modelValue: 'daily',
    required: false,
    disabled: false,
  },
  argTypes: {
    modelValue: {
      options: ['hourly', 'daily', 'weekly'],
      control: 'select',
    },
  },
  render: (args) => {
    const [, update] = useArgs()
    return {
      components: { KcRadioGroup },
      setup: () => ({ args, change: (modelValue: string) => update({ modelValue }) }),
      template: `
        <div style="max-width: 24rem; margin-inline: auto">
          <KcRadioGroup v-bind="args" @update:model-value="change" />
        </div>
      `,
    }
  },
} satisfies Meta<typeof KcRadioGroup>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const UnavailableOption: Story = {
  args: {
    options: [
      {
        label: 'Every hour (unavailable)',
        value: 'hourly',
        disabled: true,
      },
      {
        label: 'Every morning',
        value: 'daily',
      },
      {
        label: 'Once a week',
        value: 'weekly',
      },
    ],
  },
}
