import type { Meta, StoryObj } from '@storybook/vue3-vite'
import { ref } from 'vue'
import songket from '../assets/brand/songket.svg'
import KcBadge from '../components/KcBadge.vue'
import KcButton from '../components/KcButton.vue'
import KcCard from '../components/KcCard.vue'
import { webExamples } from './ui/webExamples'

const meta = {
  title: 'Components/Content/Card',
  component: KcCard,
  tags: ['autodocs'],
  parameters: {
    docs: {
      source: { code: webExamples.card, language: 'html' },
      description: {
        component:
          'Group one subject and its actions. The media slot spans the card, the header introduces the content and the footer holds related actions. Use a real link or button for each interaction.',
      },
    },
  },
  args: {
    raised: false,
    header: 'Songket weaving workshop',
    default: 'Learn how a weaver adds gold thread to a repeating motif.',
  },
  argTypes: {
    header: { name: 'Heading', control: 'text', table: { category: 'slots' } },
    default: { name: 'Description', control: 'text', table: { category: 'slots' } },
    media: { control: false },
    footer: { control: false },
  },
  render: (args) => ({
    components: { KcCard, KcButton, KcBadge },
    setup: () => ({ args, songket, expanded: ref(false) }),
    template: `
      <div class="kc-story-stack" style="max-width: 26rem">
        <KcCard :raised="args.raised">
          <template #media>
            <div aria-hidden="true" :style="{ backgroundImage: 'url(' + songket + ')' }"
              style="height: 5rem; background-color: color-mix(in srgb, var(--kc-brand), #042e25 70%); background-repeat: repeat-x; background-position: center; background-size: auto 3rem" />
          </template>
          <template #header>{{ args.header }}</template>
          <p>{{ args.default }}</p>
          <p v-if="expanded" style="margin-top: 1rem; color: var(--kc-muted)">
            Saturday, 10 am to noon. The studio provides looms, thread and a sample to take home.
          </p>
          <template #footer>
            <KcButton size="sm" variant="secondary" :aria-expanded="expanded"
              :trailing-icon="expanded ? 'chevron-up' : 'chevron-down'" @click="expanded = !expanded">
              {{ expanded ? 'Hide details' : 'View details' }}
            </KcButton>
            <KcBadge tone="good" dot>4 places left</KcBadge>
          </template>
        </KcCard>
      </div>
    `,
  }),
} satisfies Meta<typeof KcCard>

export default meta
type Story = StoryObj<typeof meta>
export const Playground: Story = {}
export const Raised: Story = { args: { raised: true } }
