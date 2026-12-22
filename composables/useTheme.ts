import { computed, ref } from 'vue'
import { palettes, type Mode, type ThemeName } from './generated/tokens'

export function useTheme(initialTheme: ThemeName = 'zamrud', initialMode: Mode = 'suria') {
  const theme = ref<ThemeName>(initialTheme)
  const mode = ref<Mode>(initialMode)
  const tokens = computed(() => palettes[theme.value][mode.value])
  function toggle() {
    mode.value = mode.value === 'suria' ? 'purnama' : 'suria'
  }
  return { theme, mode, tokens, toggle }
}
