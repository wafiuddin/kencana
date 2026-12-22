import { useGlobals } from 'storybook/preview-api'
import { computed, onMounted, watch } from 'vue'
import { themeCollections, type Mode, type ThemeName } from '../../composables/generated/tokens'
import { resolveMode } from '../../composables/mode'
import { resolveCollection, themeInCollection, type CollectionFilter } from './collection'

export function useStoryTheme() {
  const [globals, updateGlobals] = useGlobals()
  const collection = computed(() => resolveCollection(globals.collection))
  const theme = computed(() => themeInCollection('all', globals.theme))
  const mode = computed(() => resolveMode(globals.mode))

  function setCollection(value: CollectionFilter) {
    updateGlobals({ collection: value, theme: themeInCollection(value, theme.value) })
  }

  // Only the outer preview decorator reconciles the two independent Storybook menus.
  function syncToolbar() {
    onMounted(() => {
      const name = themeInCollection(collection.value, globals.theme)
      if (
        globals.mode !== mode.value ||
        globals.collection !== collection.value ||
        globals.theme !== name
      ) {
        updateGlobals({ collection: collection.value, theme: name, mode: mode.value })
      }
    })
    watch([collection, theme], ([filter, name], [previous]) => {
      if (filter === 'all' || themeCollections[name] === filter) return
      if (filter !== previous) setCollection(filter)
      else updateGlobals({ collection: themeCollections[name] })
    })
  }

  return {
    collection,
    theme,
    mode,
    setCollection,
    syncToolbar,
    setTheme: (theme: ThemeName) => updateGlobals({ theme }),
    setMode: (mode: Mode) => updateGlobals({ mode }),
  }
}
