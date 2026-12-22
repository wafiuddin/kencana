import type { Meta, StoryObj } from '@storybook/vue3-vite'
import KcSpinner from '../components/KcSpinner.vue'

const meta = {
  title: 'Components/Feedback/Spinner',
  component: KcSpinner,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      source: {
        code: '<kc-spinner label="Loading available dates" size="28"></kc-spinner>',
        language: 'html',
      },
      description: {
        component:
          'Show a spinner when work is underway and the remaining time is unknown. Give a standalone spinner an accessible label. Omit the label when an adjacent status message already describes the activity. The icon stays still for people who prefer reduced motion.',
      },
    },
  },
  args: { label: 'Loading available dates', size: 28 },
  argTypes: {
    label: { control: 'text' },
    size: { control: { type: 'range', min: 12, max: 64, step: 2 } },
  },
} satisfies Meta<typeof KcSpinner>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const InlineStatus: Story = {
  args: { size: 18 },
  render: (args) => ({
    components: { KcSpinner },
    setup: () => ({ args }),
    template: `
      <div class="kc-story-row" role="status" style="gap: var(--kc-space-2)">
        <KcSpinner :size="args.size" />
        {{ args.label }}
      </div>
    `,
  }),
}
