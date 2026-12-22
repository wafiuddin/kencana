import type { Meta, StoryObj } from '@storybook/vue3-vite'
import KcProgress from '../components/KcProgress.vue'

const meta = {
  title: 'Components/Feedback/Progress',
  component: KcProgress,
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: {
        code: '<kc-progress label="Uploading catalogue photos" value="65"></kc-progress>',
        language: 'html',
      },
      description: {
        component:
          'Use a progress bar when the total work is known. Supply a descriptive label and a percentage from 0 to 100. The hide-value attribute hides the printed number while keeping the value available to assistive technology.',
      },
    },
  },
  args: { label: 'Uploading catalogue photos', value: 65, tone: 'brand', hideValue: false },
  argTypes: {
    label: { control: 'text' },
    value: { control: { type: 'range', min: 0, max: 100, step: 1 } },
    tone: { control: 'select', options: ['neutral', 'brand', 'good', 'caution', 'danger'] },
  },
  render: (args) => ({
    components: { KcProgress },
    setup: () => ({ args }),
    template: '<div class="kc-story-stack"><KcProgress v-bind="args" /></div>',
  }),
} satisfies Meta<typeof KcProgress>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const ItemCount: Story = {
  args: { label: '12 of 16 textiles catalogued', value: 75, hideValue: true },
}
export const Complete: Story = {
  args: { label: 'All photos uploaded', value: 100, tone: 'good' },
}
