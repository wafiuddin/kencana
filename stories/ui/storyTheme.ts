import { useGlobals } from 'storybook/preview-api'
import { computed } from 'vue'
import { themeNames, type Mode, type ThemeName } from '../../index'
import { resolveMode } from '../../composables/mode'

// Storybook updates the globals object in place. Keep both values reactive across toolbar edits.
export function useStoryTheme() {
  const [globals, updateGlobals] = useGlobals()
  return {
    theme: computed(() => themeNames.find((name) => name === globals.palette) ?? 'zamrud'),
    mode: computed(() => resolveMode(globals.theme)),
    setTheme: (palette: ThemeName) => updateGlobals({ palette }),
    setMode: (mode: Mode) => updateGlobals({ theme: mode }),
  }
}
