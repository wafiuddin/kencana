import type { Meta, StoryObj } from '@storybook/vue3-vite'
import KcBadge from '../components/KcBadge.vue'

const meta = {
  title: 'Components/Content/Badge',
  component: KcBadge,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      source: { code: '<kc-badge tone="good" dot>Approved</kc-badge>', language: 'html' },
      description: {
        component:
          'Use a short text label for a category or status. The optional dot adds emphasis. Keep the meaning clear in words so people can understand it without seeing the colour.',
      },
    },
  },
  args: { default: 'Approved', tone: 'good', dot: true },
  argTypes: {
    default: { name: 'Label', control: 'text', table: { category: 'slots' } },
    tone: { control: 'select', options: ['neutral', 'brand', 'good', 'caution', 'danger'] },
    dot: { control: 'boolean' },
  },
} satisfies Meta<typeof KcBadge>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const ReviewStates: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    components: { KcBadge },
    template: `
      <div class="kc-story-row">
        <KcBadge tone="neutral" dot>Draft</KcBadge>
        <KcBadge tone="brand" dot>In review</KcBadge>
        <KcBadge tone="good" dot>Approved</KcBadge>
        <KcBadge tone="caution" dot>Changes requested</KcBadge>
        <KcBadge tone="danger" dot>Rejected</KcBadge>
      </div>
    `,
  }),
}
