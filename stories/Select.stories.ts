import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import KcSelect from '../components/KcSelect.vue'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Forms/Select',
  component: KcSelect,
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: { code: webExamples.choice, language: 'html' },
      description: {
        component:
          'Use a native select for a longer list of known options. Give each option a distinct string value. A placeholder reserves the empty string and lets people clear optional fields.',
      },
    },
  },
  args: {
    label: 'Launch site',
    options: [
      {
        label: 'Teluk Bahang',
        value: 'fern',
      },
      {
        label: 'East Ridge',
        value: 'ridge',
      },
      {
        label: 'North Pier (closed)',
        value: 'pier',
        disabled: true,
      },
    ],
    placeholder: 'Choose a location',
    modelValue: '',
    required: false,
    disabled: false,
  },
  argTypes: {
    modelValue: {
      options: ['', 'fern', 'ridge'],
      control: 'select',
    },
  },
  render: (args) => {
    const [, update] = useArgs()
    return {
      components: { KcSelect },
      setup: () => ({ args, change: (modelValue: string) => update({ modelValue }) }),
      template: `
        <div style="max-width: 24rem; margin-inline: auto">
          <KcSelect v-bind="args" @update:model-value="change" />
        </div>
      `,
    }
  },
} satisfies Meta<typeof KcSelect>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Required: Story = {
  args: {
    required: true,
    modelValue: 'ridge',
    hint: 'Only open locations can be selected.',
  },
}
