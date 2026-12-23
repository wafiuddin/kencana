import CollectionSample from './CollectionSample.vue'
import {
  collectionExamples,
  isOptionalTag,
  specimen,
  type CollectionTag,
} from './collectionExamples'

export function sampleMeta(tag: CollectionTag) {
  const { purpose, guide } = collectionExamples[tag]
  const setup = isOptionalTag(tag)
    ? ' Import `@kaikid/kencana/css` once in your app. The example registers this element from `@kaikid/kencana/plus` (Kencana 1.1.0 or later).'
    : ''
  return {
    component: CollectionSample,
    args: { tag, alternate: false },
    argTypes: { tag: { table: { disable: true } }, alternate: { table: { disable: true } } },
    parameters: {
      docs: {
        source: { code: specimen(tag).code, language: 'html' },
        description: { component: purpose + ' ' + guide + setup },
      },
    },
  }
}
export function alternateSample(tag: CollectionTag) {
  return {
    name: collectionExamples[tag].alternative[0],
    args: { alternate: true },
    parameters: { docs: { source: { code: specimen(tag, true).code, language: 'html' } } },
  }
}
