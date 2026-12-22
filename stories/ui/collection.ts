import {
  collectionNames,
  collections,
  themeCollections,
  themeNames,
  type CollectionName,
  type ThemeName,
} from '../../composables/generated/tokens'

export type CollectionFilter = CollectionName | 'all'

export function resolveCollection(value: unknown): CollectionFilter {
  return collectionNames.find((key) => key === value) ?? 'all'
}

// Keep the current palette when possible. Entering another collection previews its first theme.
export function themeInCollection(collection: CollectionFilter, value: unknown): ThemeName {
  const theme = themeNames.find((key) => key === value)
  if (collection === 'all') return theme ?? 'zamrud'
  return theme && themeCollections[theme] === collection ? theme : collections[collection][0]
}
