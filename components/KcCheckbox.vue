<script setup lang="ts">
import type { KcFieldProps } from '../types/forms'
import KcFieldFrame from './KcFieldFrame.vue'
import KcIcon from './KcIcon.vue'

defineOptions({ inheritAttrs: false })
const props = defineProps<KcFieldProps>()
const model = defineModel<boolean>({ default: false })
</script>

<template>
  <KcFieldFrame v-bind="$attrs" :field="props" mode="choice" v-slot="{ control }">
    <span class="kc-choice">
      <input v-bind="control" v-model="model" type="checkbox" class="kc-choice__input" />
      <span class="kc-choice__face" aria-hidden="true">
        <KcIcon name="check" :size="16" />
      </span>
    </span>
  </KcFieldFrame>
</template>
