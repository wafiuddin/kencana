import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import KcAlert from '../components/KcAlert.vue'
import KcButton from '../components/KcButton.vue'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Feedback/Alert',
  component: KcAlert,
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: { code: webExamples.alert, language: 'html' },
      description: {
        component:
          'Describe the outcome and the next step. Alerts announce updates politely by default. Reserve urgent for time-sensitive problems. A dismissible alert emits kc-dismiss and the parent controls its visibility.',
      },
    },
  },
  args: {
    title: 'Booking confirmed',
    default: 'We sent your ticket and directions to the studio by email.',
    tone: 'good',
    urgent: false,
    dismissible: true,
    dismissLabel: 'Dismiss notification',
  },
  argTypes: {
    default: { name: 'Message', control: 'text', table: { category: 'slots' } },
    tone: { control: 'select', options: ['neutral', 'brand', 'good', 'caution', 'danger'] },
  },
  render: (args) => ({
    components: { KcAlert, KcButton },
    setup: () => ({ args, visible: ref(true) }),
    template: `
      <div class="kc-story-stack">
        <KcAlert v-if="visible" :title="args.title" :tone="args.tone" :urgent="args.urgent"
          :dismissible="args.dismissible" :dismiss-label="args.dismissLabel"
          @dismiss="visible = false">{{ args.default }}</KcAlert>
        <KcButton v-else variant="secondary" style="justify-self: start" @click="visible = true">
          Show notification
        </KcButton>
      </div>
    `,
  }),
} satisfies Meta<typeof KcAlert>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Urgent: Story = {
  args: {
    title: 'Your reservation expires in two minutes',
    default: 'Confirm your details to keep your place in the workshop.',
    tone: 'caution',
    urgent: true,
    dismissible: false,
  },
}
