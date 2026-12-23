import type { Meta, StoryObj } from '@storybook/vue3-vite'
import KcIcon, { galleryIcons } from '../components/KcIcon.vue'
import IconGallery from './ui/IconGallery.vue'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Design System/Icons',
  component: KcIcon,
  args: { name: 'wau', size: 32 },
  argTypes: {
    name: { control: 'select', options: Object.keys(galleryIcons).sort() },
    size: { control: { type: 'range', min: 12, max: 96, step: 2 } },
    label: { control: 'text' },
  },
  parameters: {
    docs: {
      source: { code: webExamples.icon, language: 'html' },
      description: {
        component:
          'After registering `@kaikid/kencana`, use `<kc-icon name="lock" label="Private"></kc-icon>`. For the extra glyphs call `defineExtraIcons()` from `@kaikid/kencana/plus` before registration. Icons are decorative by default. Use a label for a standalone icon. For an icon button, give the button its accessible name and leave the icon decorative.',
      },
    },
  },
} satisfies Meta<typeof KcIcon>

export default meta
type Story = StoryObj<typeof meta>

export const Gallery: Story = {
  render: () => ({ components: { IconGallery }, template: '<IconGallery />' }),
  parameters: {
    controls: { disable: true },
  },
  tags: ['!autodocs'],
}

export const Playground: Story = {
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
