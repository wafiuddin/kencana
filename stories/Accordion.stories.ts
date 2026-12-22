import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import KcAccordion from '../components/KcAccordion.vue'

const meta = {
  title: 'Components/Navigation/Accordion',
  component: KcAccordion,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Group short, independent answers with headings. Use v-model for the open item and a named slot for each value. Selecting the open item collapses it. Choose the heading level to follow your page structure.',
      },
    },
  },
  args: {
    modelValue: 'place',
    headingLevel: 2,
    items: [
      { label: 'Where do we meet?', value: 'place' },
      { label: 'What should I bring?', value: 'gear' },
      { label: 'Can I join as a beginner?', value: 'experience' },
    ],
  },
  argTypes: {
    modelValue: { control: 'select', options: ['', 'place', 'gear', 'experience'] },
    headingLevel: { control: 'select', options: [2, 3, 4, 5, 6] },
  },
  render: (args) => {
    const [, update] = useArgs()
    return {
      components: { KcAccordion },
      setup: () => ({ args, select: (modelValue: string) => update({ modelValue }) }),
      template: `
        <div style="max-width: 32rem; margin-inline: auto">
          <KcAccordion v-bind="args" @update:model-value="select">
            <template #place>Look for the green flag by the entrance to Teluk Bahang.</template>
            <template #gear>Bring water and a hat. We have spare kites and reels.</template>
            <template #experience>Yes. We run a short introduction before each flight.</template>
          </KcAccordion>
        </div>
      `,
    }
  },
} satisfies Meta<typeof KcAccordion>

export default meta
export const Playground: StoryObj<typeof meta> = {}
