import type { Meta, StoryObj } from '@storybook/vue3-vite'
import KcButton from '../components/KcButton.vue'
import KcCard from '../components/KcCard.vue'
import { icons } from '../utils/icons'

const iconControl = {
  control: 'select' as const,
  options: ['None', ...Object.keys(icons).sort()],
  mapping: { None: undefined },
}

const meta = {
  title: 'Components/Actions/Button',
  component: KcButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        code: '<kc-button icon="calendar">Reserve a place</kc-button>',
        language: 'html',
      },
      description: {
        component:
          'Lead with a verb that describes the result. Make one action primary in each group and use the danger variant for destructive choices. Set type="submit" inside a form. During a request, loading disables repeat clicks and sets aria-busy.',
      },
    },
  },
  args: {
    default: 'Reserve a place',
    variant: 'primary',
    type: 'button',
    size: 'md',
    disabled: false,
    loading: false,
    icon: 'calendar',
  },
  argTypes: {
    default: { name: 'Label', control: 'text', table: { category: 'slots' } },
    variant: { control: 'select', options: ['primary', 'secondary', 'ghost', 'danger'] },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    type: { control: 'select', options: ['button', 'submit', 'reset'] },
    icon: iconControl,
    trailingIcon: iconControl,
  },
} satisfies Meta<typeof KcButton>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Saving: Story = {
  args: { default: 'Saving draft', loading: true, variant: 'secondary' },
}

export const VariantMatrix: Story = {
  tags: ['!autodocs'],
  parameters: { layout: 'padded', controls: { disable: true } },
  render: () => ({
    components: { KcButton, KcCard },
    setup: () => ({
      actions: [
        { variant: 'primary', label: 'Publish', icon: 'send' },
        { variant: 'secondary', label: 'Edit', icon: 'edit' },
        { variant: 'ghost', label: 'Preview', icon: 'eye' },
        { variant: 'danger', label: 'Delete', icon: 'trash' },
      ],
    }),
    template: `
      <div style="max-width: 64rem; margin: auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr)); gap: 1rem">
        <KcCard v-for="action in actions" :key="action.variant">
          <template #header>
            <span style="margin: auto; text-transform: capitalize">{{ action.variant }}</span>
          </template>
          <div class="kc-story-stack" style="justify-items: center">
            <KcButton v-for="size in ['sm', 'md', 'lg']" :key="size"
              :size="size" :variant="action.variant" :icon="action.icon">
              {{ action.label }}
            </KcButton>
            <KcButton :variant="action.variant" disabled>Disabled</KcButton>
            <KcButton :variant="action.variant" loading>Loading</KcButton>
          </div>
        </KcCard>
      </div>
    `,
  }),
}
