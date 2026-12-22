import { computed, ref } from 'vue'
import { themes, type Theme } from './generated/tokens'

/** Local state for one independent theme boundary. No document or storage writes. */
export function useTheme(initial: Theme = 'siang') {
  const theme = ref<Theme>(initial)
  const tokens = computed(() => themes[theme.value])
  function toggle() {
    theme.value = theme.value === 'siang' ? 'malam' : 'siang'
  }
  return { theme, tokens, toggle }
}
