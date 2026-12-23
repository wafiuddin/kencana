import CollectionSample from './CollectionSample.vue'
import { collectionExamples, specimen, type CollectionTag } from './collectionExamples'

export function sampleMeta(tag: CollectionTag) {
  const { purpose, guide } = collectionExamples[tag]
  return {
    component: CollectionSample,
    args: { tag, alternate: false },
    argTypes: { tag: { table: { disable: true } }, alternate: { table: { disable: true } } },
    parameters: {
      docs: {
        source: { code: specimen(tag).code, language: 'html' },
        description: { component: purpose + ' ' + guide },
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
