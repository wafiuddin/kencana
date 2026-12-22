import { useGlobals } from 'storybook/preview-api'
import { computed } from 'vue'
import { themeNames, type Mode, type ThemeName } from '../../index'

// Storybook updates the globals object in place. Keep both values reactive across toolbar edits.
export function useStoryTheme() {
  const [globals, updateGlobals] = useGlobals()
  return {
    theme: computed(() => themeNames.find((name) => name === globals.palette) ?? 'zamrud'),
    mode: computed<Mode>(() => (globals.theme === 'malam' ? 'malam' : 'siang')),
    setTheme: (palette: ThemeName) => updateGlobals({ palette }),
    setMode: (mode: Mode) => updateGlobals({ theme: mode }),
  }
}
