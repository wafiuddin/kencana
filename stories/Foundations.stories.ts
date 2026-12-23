import type { Meta, StoryObj } from '@storybook/vue3-vite'
import ThemeBuilder from './ui/ThemeBuilder.vue'
import FoundationsPanel from './ui/FoundationsPanel.vue'
import ThemeGallery from './ui/ThemeGallery.vue'
import { useStoryTheme } from './ui/storyTheme'
import { themeGuide } from './ui/themeGuide'
import { KcButton, KcTheme } from '../components'
const meta = {
  title: 'Design System/Foundations',
  component: KcTheme,
  parameters: { controls: { disable: true } },
} satisfies Meta<typeof KcTheme>
export default meta
export const Tokens: StoryObj<typeof meta> = {
  render: () => {
    const selection = useStoryTheme()
    return {
      components: { FoundationsPanel },
      setup: () => selection,
      template: '<FoundationsPanel :theme="theme" :mode="mode" />',
    }
  },
}
export const Theme: StoryObj<typeof meta> = {
  name: 'Themes',
  render: () => {
    const selection = useStoryTheme()
    return {
      components: { ThemeGallery },
      setup: () => selection,
      template:
        '<ThemeGallery :collection="collection" @filter="setCollection" :theme="theme" :mode="mode" @select="setTheme" />',
    }
  },
}

export const Modes: StoryObj<typeof meta> = {
  name: 'Compare modes',
  render: () => {
    const { theme } = useStoryTheme()
    return {
      components: { KcTheme, KcButton },
      setup: () => ({ theme, themeGuide }),
      template: `
        <div class="kc-story-stack">
          <KcTheme v-for="mode in ['suria','purnama']" :key="mode" :theme="theme" :mode="mode"
            style="padding:1.5rem;border-radius:var(--kc-radius-lg);border:1px solid var(--kc-line)">
            <h2 style="font-family:var(--kc-display);margin:0">
              {{ themeGuide[theme].name }} · {{ mode === 'suria' ? 'Suria' : 'Purnama' }}
            </h2>
            <p style="margin:.75rem 0 1.25rem;color:var(--kc-muted)">{{ themeGuide[theme].inspiration }}</p>
            <KcButton icon="bunga">Continue</KcButton>
          </KcTheme>
        </div>
      `,
    }
  },
}

export const Builder: StoryObj<typeof meta> = {
  name: 'Theme builder',
  render: () => {
    const selection = useStoryTheme()
    return {
      components: { ThemeBuilder },
      setup: () => selection,
      template: '<ThemeBuilder :theme="theme" :mode="mode" />',
    }
  },
}
