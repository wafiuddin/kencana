import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { useArgs } from 'storybook/preview-api'
import KcDialog from '../components/KcDialog.vue'
import KcButton from '../components/KcButton.vue'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Feedback/Dialog',
  component: KcDialog,
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: { code: webExamples.dialog, language: 'html' },
      description: {
        component:
          'Use the native modal for a focused decision. Call showModal(), supply a title and add actions in the footer slot. Listen for kc-close to update your view. The close button and Escape dismiss the dialog and return focus to the trigger.',
      },
    },
  },
  args: { title: 'Meeting point', modelValue: false },
  argTypes: { modelValue: { control: 'boolean' } },
  render: (args) => {
    const [, update] = useArgs()
    return {
      components: { KcDialog, KcButton },
      setup: () => ({ args, setOpen: (modelValue: boolean) => update({ modelValue }) }),
      template: `
        <div>
          <KcButton @click="setOpen(true)">View meeting point</KcButton>
          <KcDialog v-bind="args" @update:model-value="setOpen">
            Meet at the green flag near the entrance to Teluk Bahang, ten minutes before launch.
            <template #footer="{ close }">
              <KcButton @click="close">Got it</KcButton>
            </template>
          </KcDialog>
        </div>
      `,
    }
  },
} satisfies Meta<typeof KcDialog>

export default meta
export const Playground: StoryObj<typeof meta> = {}
