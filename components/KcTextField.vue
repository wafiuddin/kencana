<script setup lang="ts">
import type { KcFieldProps } from '../types/forms'
import type { IconName } from '../utils/icons'
import KcFieldFrame from './KcFieldFrame.vue'
import KcIcon from './KcIcon.vue'

defineOptions({ inheritAttrs: false })
const props = withDefaults(
  defineProps<
    KcFieldProps & {
      type?: 'text' | 'email' | 'password' | 'tel' | 'url' | 'search'
      icon?: IconName
      placeholder?: string
    }
  >(),
  { type: 'text' },
)
const model = defineModel<string>({ default: '' })
</script>

<template>
  <KcFieldFrame v-bind="$attrs" :field="props" v-slot="{ control }">
    <div class="kc-field__box">
      <KcIcon v-if="icon" :name="icon" :size="18" class="kc-field__leading" aria-hidden="true" />
      <input
        v-bind="control"
        v-model="model"
        :type="type"
        :placeholder="placeholder"
        class="kc-control"
      />
    </div>
  </KcFieldFrame>
</template>
