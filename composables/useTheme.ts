import { computed, ref, type ComputedRef, type Ref } from 'vue'
import { palettes, type Mode, type ThemeName } from './generated/tokens'

type ThemeState<Name extends ThemeName | Mode> = {
  theme: Ref<Name>
  mode: Ref<Mode>
  tokens: ComputedRef<(typeof palettes)[Name extends ThemeName ? Name : 'zamrud'][Mode]>
  toggle: () => void
}

/** Keep the original mode-only calls and their writable theme ref working. */
export function useTheme(initial?: Mode): ThemeState<Mode>
/** Choose a palette and toggle its mode independently, with state local to this call. */
export function useTheme(initial: ThemeName, mode?: Mode): ThemeState<ThemeName>
export function useTheme(initial: ThemeName | Mode = 'siang', initialMode: Mode = 'siang') {
  const legacy = initial === 'siang' || initial === 'malam'
  const theme = ref<ThemeName>(legacy ? 'zamrud' : initial)
  const mode = ref<Mode>(legacy ? initial : initialMode)
  const tokens = computed(() => palettes[theme.value][mode.value])
  function toggle() {
    mode.value = mode.value === 'siang' ? 'malam' : 'siang'
  }
  return { theme: legacy ? mode : theme, mode, tokens, toggle }
}
