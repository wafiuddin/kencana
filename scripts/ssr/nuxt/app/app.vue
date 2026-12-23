<script setup lang="ts">
import { defineKencana, type KencanaElements } from '@kaikid/kencana'

const initial = useRoute().query.craft === 'batik' ? 'batik' : 'wau'
const craft = ref(initial)
const select = useTemplateRef<KencanaElements['kc-select']>('select')

onMounted(() => {
  defineKencana()
  if (!select.value) return
  select.value.options = [
    { label: 'Kite making', value: 'wau' },
    { label: 'Batik painting', value: 'batik' },
  ]
})
</script>

<template>
  <form @reset="craft = initial">
    <h1>Workshop</h1>
    <kc-text-field name="name" label="Name"></kc-text-field>
    <kc-select
      ref="select"
      name="craft"
      label="Craft"
      :value="craft"
      @kc-change="craft = $event.detail"
    ></kc-select>
    <p id="choice">{{ craft }}</p>
    <kc-button type="reset">Reset</kc-button>
  </form>
</template>
