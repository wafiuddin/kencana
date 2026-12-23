<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useTemplateRef, watch } from 'vue'
import { defineLineChart, type ChartSeries } from '../../web/plus'

const host = useTemplateRef<HTMLElement>('host')
const readings = [
  ['Monday', 5, -2],
  ['Tuesday', -3, 4],
  ['Wednesday', null, 2],
  ['Thursday', 2, -2],
  ['Friday', 6, 3],
  ['Saturday', 4, 7],
  ['Sunday', -2, 5],
] as const
const days = ref(4)
const complete = computed(() => days.value === readings.length)
const corrected = ref(false)
const playing = ref(false)
const series = computed<ChartSeries[]>(() =>
  ['Batik', 'Weaving'].map((label, index) => ({
    label,
    items: readings.slice(0, days.value).map(([day, batik, weaving]) => ({
      label: day,
      value: index ? weaving : (batik ?? (corrected.value ? -2 : null)),
    })),
  })),
)

let timer: number | undefined
function pause() {
  window.clearInterval(timer)
  playing.value = false
}
function play() {
  playing.value = true
  timer = window.setInterval(() => {
    days.value++
    if (complete.value) pause()
  }, 2400)
}
function reset() {
  pause()
  days.value = 4
  corrected.value = false
}

let chart: HTMLElementTagNameMap['kc-line-chart']
onMounted(() => {
  defineLineChart()
  chart = document.createElement('kc-line-chart')
  chart.setAttribute('label', 'Daily change in bookings')
  chart.setAttribute('unit', 'seats')
  chart.series = series.value
  host.value!.append(chart)
})
watch(series, (next) => {
  chart.series = next
})
onUnmounted(pause)
</script>

<template>
  <section class="comparison">
    <h2 class="kc-title">Two workshops, one week</h2>
    <p>
      Each line shows new bookings minus cancellations. Toggle a workshop in the legend. Add
      Wednesday’s late batik count to fill the gap.
    </p>
    <div ref="host" class="sheet"></div>
    <div class="controls">
      <button
        type="button"
        class="kc-button"
        :disabled="complete"
        @click="playing ? pause() : play()"
      >
        {{ playing ? 'Pause updates' : 'Start updates' }}
      </button>
      <button
        type="button"
        class="kc-button kc-button--secondary"
        :disabled="corrected"
        @click="corrected = true"
      >
        Add Wednesday count
      </button>
      <button type="button" class="kc-button kc-button--ghost" @click="reset">Reset week</button>
    </div>
    <p role="status">
      Updated through {{ readings[days - 1][0] }}.
      {{ corrected ? 'Wednesday’s batik count is in.' : '' }}
    </p>
  </section>
</template>

<style scoped>
.comparison {
  max-width: 40rem;
  margin-inline: auto;
  overflow-wrap: anywhere;
}
.sheet {
  padding: clamp(0.75rem, 3vw, 1.5rem);
  background: var(--kc-paper);
  border: 1px solid var(--kc-line);
  border-radius: 1.5rem var(--kc-radius);
}
.controls {
  display: flex;
  flex-wrap: wrap;
  gap: var(--kc-space-2);
  margin-block-start: 1rem;
}
p {
  color: var(--kc-muted);
}
</style>
