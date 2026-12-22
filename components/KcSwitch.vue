<script setup lang="ts">
import type { KcFieldProps } from '../types/forms'
import KcFieldFrame from './KcFieldFrame.vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<KcFieldProps>()
const model = defineModel<boolean>({ default: false })
</script>

<template>
  <KcFieldFrame v-bind="$attrs" :field="props" mode="choice" v-slot="{ control }">
    <span class="kc-choice kc-choice--switch">
      <input
        v-bind="control"
        v-model="model"
        type="checkbox"
        role="switch"
        class="kc-choice__input"
      />
      <span class="kc-choice__face" aria-hidden="true" />
    </span>
  </KcFieldFrame>
</template>
