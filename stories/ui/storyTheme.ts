import { useGlobals } from 'storybook/preview-api'
import { computed, onMounted, watch } from 'vue'
import { themeCollections, type Mode, type ThemeName } from '../../index'
import { resolveMode } from '../../composables/mode'
import { resolveCollection, themeInCollection, type CollectionFilter } from './collection'

export function useStoryTheme() {
  const [globals, updateGlobals] = useGlobals()
  const collection = computed(() => resolveCollection(globals.collection))
  const theme = computed(() => themeInCollection('all', globals.palette))
  const mode = computed(() => resolveMode(globals.theme))

  function setCollection(value: CollectionFilter) {
    updateGlobals({ collection: value, palette: themeInCollection(value, theme.value) })
  }

  // Only the outer preview decorator reconciles the two independent Storybook menus.
  function syncToolbar() {
    onMounted(() => {
      const palette = themeInCollection(collection.value, globals.palette)
      if (
        globals.theme !== mode.value ||
        globals.collection !== collection.value ||
        globals.palette !== palette
      ) {
        updateGlobals({ theme: mode.value, collection: collection.value, palette })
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
    setTheme: (palette: ThemeName) => updateGlobals({ palette }),
    setMode: (mode: Mode) => updateGlobals({ theme: mode }),
  }
}
