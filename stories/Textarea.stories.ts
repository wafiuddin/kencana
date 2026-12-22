import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import KcTextarea from '../components/KcTextarea.vue'

const meta = {
  title: 'Components/Forms/Textarea',
  component: KcTextarea,
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: { code: '<kc-textarea label="Notes" rows="4"></kc-textarea>', language: 'html' },
      description: {
        component:
          'Use a resizable field for longer answers. Set rows for the initial height and pair native maxlength with a visible hint for limits.',
      },
    },
  },
  args: {
    label: 'Field notes',
    placeholder: 'Describe the terrain and wind conditions…',
    rows: 4,
    hint: 'Include any changes in visibility.',
    modelValue: '',
    disabled: false,
    required: false,
  },
  argTypes: {
    rows: {
      control: {
        type: 'range',
        min: 2,
        max: 10,
      },
    },
  },
  render: (args) => {
    const [, update] = useArgs()
    return {
      components: { KcTextarea },
      setup: () => ({ args, change: (modelValue: string) => update({ modelValue }) }),
      template: `
        <div style="max-width: 24rem; margin-inline: auto">
          <KcTextarea v-bind="args" @update:model-value="change" />
        </div>
      `,
    }
  },
} satisfies Meta<typeof KcTextarea>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Prefilled: Story = {
  args: {
    modelValue: 'Light cloud over the eastern ridge.\nThe wind settled just after sunrise.',
  },
}
