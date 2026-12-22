import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import KcIconButton from '../components/KcIconButton.vue'
import { icons } from '../utils/icons'

const meta = {
  title: 'Components/Actions/Icon button',
  component: KcIconButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        code: '<kc-icon-button icon="edit" label="Edit workshop"></kc-icon-button>',
        language: 'html',
      },
      description: {
        component:
          'Use a familiar symbol for a compact action. Write the label as an action so it works as a tooltip and an accessible name.',
      },
    },
  },
  args: {
    icon: 'edit',
    label: 'Edit workshop',
    variant: 'secondary',
    size: 'md',
    disabled: false,
  },
  argTypes: {
    icon: { control: 'select', options: Object.keys(icons).sort() },
    label: { control: 'text' },
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
  },
} satisfies Meta<typeof KcIconButton>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Bookmark: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    components: { KcIconButton },
    setup: () => ({ saved: ref(false) }),
    template: `
      <div class="kc-story-row">
        <KcIconButton icon="bookmark" label="Save workshop" :aria-pressed="saved"
          :variant="saved ? 'primary' : 'secondary'" @click="saved = !saved" />
        <span>{{ saved ? 'Saved to your workshops' : 'Save for later' }}</span>
      </div>
    `,
  }),
}
