import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LiveChart from './ui/LiveChart.vue'
import LiveConversation from './ui/LiveConversation.vue'
const meta = {
  title: 'Components/Guides/Live',
  parameters: { controls: { disable: true } },
} satisfies Meta
export default meta
export const Comparison: StoryObj = { render: () => LiveChart }
export const Conversation: StoryObj = { render: () => LiveConversation }
