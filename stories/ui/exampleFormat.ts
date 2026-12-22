import { inject, ref, type InjectionKey, type Ref } from 'vue'

export type ExampleFormat = 'web' | 'vue'
export const exampleKey: InjectionKey<Ref<ExampleFormat>> = Symbol('example format')

// Independent Storybook galleries keep their own selection.
export function useExampleFormat() {
  return inject(exampleKey, () => ref<ExampleFormat>('vue'), true)
}
