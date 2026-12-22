<script setup lang="ts">
import { useId, useTemplateRef, watchPostEffect } from 'vue'
import KcIcon from './KcIcon.vue'

defineProps<{
  /** Visible title and accessible name of the modal. */
  title: string
}>()

const model = defineModel<boolean>({ default: false })
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const titleId = useId()

// Let the native modal manage the focus trap, Escape and focus restoration.
watchPostEffect(() => {
  const element = dialog.value
  if (!element || element.open === model.value) return
  if (model.value) element.showModal()
  else element.close()
})

function close() {
  model.value = false
}

function onNativeClose() {
  // A queued close event may arrive after the user has reopened the modal.
  if (!dialog.value?.open) close()
}
</script>

<template>
  <dialog ref="dialog" class="kc-dialog" :aria-labelledby="titleId" @close="onNativeClose">
    <div class="kc-dialog__header">
      <h2 :id="titleId" class="kc-dialog__title">{{ title }}</h2>
      <button type="button" aria-label="Close dialog" class="kc-dialog__close" @click="close">
        <KcIcon name="close" :size="20" />
      </button>
    </div>
    <div class="kc-dialog__body">
      <slot :close="close" />
    </div>
    <div v-if="$slots.footer" class="kc-dialog__footer">
      <slot name="footer" :close="close" />
    </div>
  </dialog>
</template>
