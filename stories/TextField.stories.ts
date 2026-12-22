import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import KcTextField from '../components/KcTextField.vue'

const meta = {
  title: 'Components/Forms/Text field',
  component: KcTextField,
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: {
        code: '<kc-text-field label="Search locations" type="search" icon="search"></kc-text-field>',
        language: 'html',
      },
      description: {
        component:
          'Use a single line for short answers. Choose an input type and forward attributes such as autocomplete for the appropriate keyboard and browser suggestions. Keep the label visible when text is entered.',
      },
    },
  },
  args: {
    label: 'Search locations',
    icon: 'search',
    placeholder: 'Try Teluk Bahang',
    type: 'search',
    modelValue: '',
    disabled: false,
    required: false,
  },
  argTypes: {
    icon: {
      options: ['search', 'mail', 'user', 'compass'],
      control: 'select',
    },
    type: {
      options: ['text', 'email', 'password', 'search', 'tel', 'url'],
      control: 'select',
    },
  },
  render: (args) => {
    const [, update] = useArgs()
    return {
      components: { KcTextField },
      setup: () => ({ args, change: (modelValue: string) => update({ modelValue }) }),
      template: `
        <div style="max-width: 24rem; margin-inline: auto">
          <KcTextField v-bind="args" @update:model-value="change" />
        </div>
      `,
    }
  },
} satisfies Meta<typeof KcTextField>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const InvalidEmail: Story = {
  args: {
    label: 'Contact email',
    placeholder: 'name@example.com',
    icon: 'mail',
    type: 'email',
    required: true,
    modelValue: 'lee@',
    error: 'Enter the domain after the @ sign.',
  },
}
