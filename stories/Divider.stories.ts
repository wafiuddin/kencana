import type { Meta, StoryObj } from '@storybook/vue3-vite'
import KcDivider from '../components/KcDivider.vue'
import { icons } from '../utils/icons'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Content/Divider',
  component: KcDivider,
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: { code: webExamples.divider, language: 'html' },
      description: {
        component:
          'Mark a change of subject with a horizontal separator. Choose a motif for visual detail. When a heading already marks the break, use decorative to hide the line from screen readers.',
      },
    },
  },
  args: { motif: 'ketupat', decorative: false },
  argTypes: {
    motif: { control: 'select', options: [undefined, ...Object.keys(icons)] },
    decorative: { control: 'boolean' },
  },
} satisfies Meta<typeof KcDivider>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const WovenPatterns: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    components: { KcDivider },
    template: `
      <div style="display: grid; gap: var(--kc-space-4)">
        <strong>Basket weaving</strong>
        <KcDivider motif="anyaman" decorative />
        <span>Interlace strips of palm leaf, alternating over and under.</span>
        <KcDivider />
        <span>Join the ends to form the rim.</span>
      </div>
    `,
  }),
}
