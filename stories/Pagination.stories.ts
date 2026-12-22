import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import KcPagination from '../components/widget/KcPagination.vue'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Widgets/Pagination',
  component: KcPagination,
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: { code: webExamples.pagination, language: 'html' },
      description: {
        component:
          'Provide a one-based page number with value and the total page count with pages. Update the result list in the parent and reset its page when filters change.',
      },
    },
  },
  args: { label: 'Flight log pages', modelValue: 1, pages: 12, disabled: false },
  argTypes: {
    modelValue: { control: { type: 'number', min: 1, step: 1 } },
    pages: { control: { type: 'number', min: 1, step: 1 } },
  },
  render: (args) => {
    const [, update] = useArgs()
    return {
      components: { KcPagination },
      setup: () => ({ args, select: (modelValue: number) => update({ modelValue }) }),
      template: '<KcPagination v-bind="args" @update:model-value="select" />',
    }
  },
} satisfies Meta<typeof KcPagination>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const ShortList: Story = { args: { modelValue: 2, pages: 3 } }
export const Loading: Story = { args: { modelValue: 8, disabled: true } }
