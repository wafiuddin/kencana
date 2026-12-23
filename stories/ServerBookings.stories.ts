import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ServerBookings from './ui/ServerBookings.vue'

const meta = {
  title: 'Components/Guides/Server bookings',
  component: ServerBookings,
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof ServerBookings>
export default meta

export const Dashboard: StoryObj<typeof meta> = {}
