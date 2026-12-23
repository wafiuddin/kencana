import type { Meta, StoryObj } from '@storybook/vue3-vite'
import BilingualBooking from './ui/BilingualBooking.vue'
const meta = {
  title: 'Components/Guides/Booking',
  component: BilingualBooking,
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof BilingualBooking>
export default meta
export const Languages: StoryObj<typeof meta> = {}
