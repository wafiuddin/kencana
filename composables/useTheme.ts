import { computed, ref, type ComputedRef, type Ref } from 'vue'
import { palettes, type Mode, type Theme, type ThemeName } from './generated/tokens'
import { isMode, resolveMode } from './mode'

type ThemeState<Name extends ThemeName | Mode | Theme> = {
  theme: Ref<Name>
  mode: Ref<Mode>
  tokens: ComputedRef<(typeof palettes)[Name extends ThemeName ? Name : 'zamrud'][Mode]>
  toggle: () => void
}

/** Keep the original mode-only calls and their writable theme ref working. */
export function useTheme(initial?: Theme): ThemeState<Theme>
export function useTheme(initial: Mode): ThemeState<Mode>
/** Choose a palette and toggle its mode independently, with state local to this call. */
export function useTheme(initial: ThemeName, mode?: Mode | Theme): ThemeState<ThemeName>
export function useTheme(
  initial: ThemeName | Mode | Theme = 'siang',
  initialMode: Mode | Theme = 'suria',
) {
  const modeOnly = isMode(initial)
  const theme = ref<ThemeName>(modeOnly ? 'zamrud' : initial)
  const mode = ref<Mode>(resolveMode(modeOnly ? initial : initialMode))
  const tokens = computed(() => palettes[theme.value][mode.value])
  function toggle() {
    mode.value = mode.value === 'suria' ? 'purnama' : 'suria'
  }
  if (initial === 'siang' || initial === 'malam') {
    const legacy: Ref<Theme> = computed<Theme>({
      get: () => (mode.value === 'suria' ? 'siang' : 'malam'),
      set: (value) => {
        mode.value = resolveMode(value)
      },
    })
    return { theme: legacy, mode, tokens, toggle }
  }
  return { theme: modeOnly ? mode : theme, mode, tokens, toggle }
}
