import type { Meta, StoryObj } from '@storybook/vue3-vite'
import KcAvatar from '../components/KcAvatar.vue'

const meta = {
  title: 'Components/Content/Avatar',
  component: KcAvatar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      source: { code: '<kc-avatar name="Nur Aisyah"></kc-avatar>', language: 'html' },
      description: {
        component:
          'Supply a full name for the accessible label and initials. A missing or unavailable image falls back to the first and last initials. Set decorative when the same name appears beside the avatar.',
      },
    },
  },
  args: { name: 'Nur Aisyah', size: 'md', tone: 'brand', decorative: false },
  argTypes: {
    src: { control: 'text' },
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    tone: { control: 'select', options: ['neutral', 'brand', 'good', 'caution', 'danger'] },
  },
} satisfies Meta<typeof KcAvatar>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const WithName: Story = {
  args: { decorative: true, size: 'lg' },
  render: (args) => ({
    components: { KcAvatar },
    setup: () => ({ args }),
    template: `
      <div class="kc-story-row">
        <KcAvatar v-bind="args" />
        <div>
          <strong>{{ args.name }}</strong>
          <div style="color: var(--kc-muted); font-size: var(--kc-text-sm)">Textile curator</div>
        </div>
      </div>
    `,
  }),
}
