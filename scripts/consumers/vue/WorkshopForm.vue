<script setup lang="ts">
import { ref } from 'vue'
import type { KcOption, Mode } from '@kaikid/kencana'

const mode = ref<Mode>('suria')
const options = ref<KcOption[]>([{ value: 'wau', label: 'Kite' }])
const motif = ref('')
const result = ref('')

function night() {
  mode.value = 'purnama'
  options.value = [options.value[0], { value: 'perahu', label: 'Boat' }]
}
function select(event: Event) {
  motif.value = (event as CustomEvent<string>).detail
}
function submit(event: SubmitEvent) {
  result.value = String(new FormData(event.currentTarget as HTMLFormElement).get('motif'))
}
</script>
<template>
  <kc-theme theme="nila" :mode="mode">
    <kc-card>
      <!-- eslint-disable-next-line vue/no-deprecated-slot-attribute -- Native Web Component slot. -->
      <strong slot="header">Workshop</strong>
      <button type="button" @click="night">Night</button>
      <form @submit.prevent="submit" @reset="motif = ''">
        <kc-select
          label="Motif"
          name="motif"
          placeholder="Choose"
          :options.prop="options"
          @kc-change="select"
        />
        <kc-button type="submit">Join</kc-button>
        <kc-button type="reset">Reset</kc-button>
      </form>
      <output id="selection">{{ mode }} {{ motif }}</output>
      <output id="result">{{ result }}</output>
    </kc-card>
  </kc-theme>
</template>
