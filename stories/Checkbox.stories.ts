import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import KcCheckbox from '../components/KcCheckbox.vue'

const meta = {
  title: 'Components/Forms/Checkbox',
  component: KcCheckbox,
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: {
        code: '<kc-checkbox label="Include route details" checked></kc-checkbox>',
        language: 'html',
      },
      description: {
        component:
          'Use a checkbox for an independent choice submitted with a form. The checked property is a boolean. The entire label toggles the control.',
      },
    },
  },
  args: {
    label: 'Include route details',
    modelValue: true,
    hint: 'Adds distance and elevation to the exported file.',
    disabled: false,
    required: false,
  },

  render: (args) => {
    const [, update] = useArgs()
    return {
      components: { KcCheckbox },
      setup: () => ({ args, change: (modelValue: boolean) => update({ modelValue }) }),
      template: `
        <div style="max-width: 24rem; margin-inline: auto">
          <KcCheckbox v-bind="args" @update:model-value="change" />
        </div>
      `,
    }
  },
} satisfies Meta<typeof KcCheckbox>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Required: Story = {
  args: {
    label: 'I agree to share my location',
    modelValue: false,
    hint: '',
    required: true,
    error: 'Confirm before sharing your route.',
  },
}
