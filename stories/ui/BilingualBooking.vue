<script setup lang="ts">
import { computed, onBeforeMount, ref, useTemplateRef } from 'vue'
import {
  defineDataTable,
  defineDatePicker,
  defineDialog,
  defineIcon,
  definePagination,
  defineTextField,
  defineTimePicker,
  type KencanaElements,
} from '../../web/index'

onBeforeMount(() => {
  defineDataTable()
  defineDatePicker()
  defineDialog()
  defineIcon()
  definePagination()
  defineTextField()
  defineTimePicker()
})

const malay = ref(false)
const rtl = ref(false)
const lang = computed(() => (malay.value ? 'ms' : 'en'))
const page = ref(1)
const selected = ref<string[]>([])
const dialog = useTemplateRef<KencanaElements['kc-dialog']>('dialog')
const receipt = ref<FormData>()
const workshops = [
  { id: 'batik', craft: 'Batik', duration: 90 },
  { id: 'songket', craft: 'Songket', duration: 60 },
  { id: 'wau', craft: 'Wau', duration: 45 },
  { id: 'tekat', craft: 'Tekat', duration: 75 },
]
const rows = computed(() => workshops.slice((page.value - 1) * 2, page.value * 2))
const columns = computed(() => [
  { key: 'craft', label: malay.value ? 'Kraf' : 'Craft' },
  { key: 'duration', label: malay.value ? 'Minit' : 'Minutes', align: 'end' },
])
const actions = { 'clear-label': 'Kosongkan', 'cancel-label': 'Batal' }
const dateLabels = {
  ...actions,
  'trigger-label': 'Pilih tarikh untuk {label}',
  'previous-month-label': 'Bulan sebelumnya',
  'next-month-label': 'Bulan seterusnya',
  'previous-years-label': 'Tahun sebelumnya',
  'next-years-label': 'Tahun seterusnya',
  'choose-year-label': 'Pilih tahun',
  'back-to-days-label': 'Kembali ke hari',
  'today-label': 'Hari ini',
}
const timeLabels = {
  ...actions,
  'trigger-label': 'Pilih masa untuk {label}',
  'choose-time-label': 'Pilih masa',
  'hour-label': 'Jam',
  'minute-label': 'Minit',
  'increase-label': 'Tambah {label}',
  'decrease-label': 'Kurangkan {label}',
  'set-time-label': 'Tetapkan masa',
}

function review(event: Event) {
  receipt.value = new FormData(event.currentTarget as HTMLFormElement)
  dialog.value?.showModal()
}
</script>

<template>
  <section class="bilingual-booking" :lang="lang" :dir="rtl ? 'rtl' : 'ltr'">
    <header>
      <div class="wordmark">
        <component :is="'kc-icon'" name="songket" size="28" />
        <span>Kencana</span>
        <bdi lang="ms-Arab" dir="rtl">کنچان</bdi>
      </div>
      <div class="languages" dir="ltr">
        <button type="button" lang="en" :aria-pressed="!malay" @click="malay = false">
          English
        </button>
        <button type="button" lang="ms" :aria-pressed="malay" @click="malay = true">
          Bahasa Melayu
        </button>
        <button type="button" lang="ms" :aria-pressed="rtl" @click="rtl = !rtl">
          Jawi <bdi lang="ms-Arab" dir="rtl">جاوي</bdi>
        </button>
      </div>
    </header>
    <h2>{{ malay ? 'Tempah bengkel kraf' : 'Book a craft workshop' }}</h2>
    <p dir="auto">
      {{
        malay
          ? 'Tukar bahasa pada bila-bila masa. Pilihan anda kekal semasa anda mengisi borang.'
          : 'Switch languages at any time. Your choices stay in place as you fill out the form.'
      }}
    </p>
    <form @submit.prevent="review">
      <div class="fields">
        <component
          :is="'kc-text-field'"
          name="visitor"
          :label="malay ? 'Nama pelawat' : 'Visitor name'"
          placeholder="Ayu"
        />
        <component
          :is="'kc-date-picker'"
          :lang="lang"
          name="date"
          :value.attr="'2028-06-14'"
          :label="malay ? 'Tarikh lawatan' : 'Visit date'"
          v-bind="malay ? dateLabels : {}"
        />
        <component
          :is="'kc-time-picker'"
          name="time"
          :value.attr="'10:30'"
          minute-step="15"
          :label="malay ? 'Masa ketibaan' : 'Arrival time'"
          v-bind="malay ? timeLabels : {}"
        />
      </div>
      <div class="workshops">
        <component
          :is="'kc-data-table'"
          :caption="malay ? 'Bengkel' : 'Workshops'"
          selectable
          row-label-key="craft"
          :select-row-label="malay ? 'Pilih {row}' : 'Select {row}'"
          :select-all-label="
            malay ? 'Pilih semua bengkel pada halaman ini' : 'Select all workshops on this page'
          "
          :columns.prop="columns"
          :rows.prop="rows"
          :selected.prop="selected"
          @kc-selection="selected = $event.detail"
        />
        <component
          :is="'kc-pagination'"
          :label="malay ? 'Halaman bengkel' : 'Workshop pages'"
          :previous-label="malay ? 'Halaman sebelumnya' : undefined"
          :next-label="malay ? 'Halaman seterusnya' : undefined"
          :page-label="malay ? 'Halaman {page}' : undefined"
          :pages="2"
          :value="page"
          @kc-change="page = $event.detail"
        />
        <input v-for="id in selected" :key="id" type="hidden" name="workshop" :value="id" />
      </div>
      <footer>
        <output dir="ltr">{{ selected.length }} {{ malay ? 'dipilih' : 'selected' }}</output>
        <button type="submit" class="kc-button">
          {{ malay ? 'Semak tempahan' : 'Review booking' }}
        </button>
      </footer>
    </form>
    <component
      :is="'kc-dialog'"
      ref="dialog"
      :title="malay ? 'Ringkasan tempahan' : 'Booking summary'"
      :close-label="malay ? 'Tutup dialog' : undefined"
    >
      <dl v-if="receipt">
        <dt>{{ malay ? 'Nama pelawat' : 'Visitor name' }}</dt>
        <dd>
          <bdi>{{ receipt.get('visitor') || '—' }}</bdi>
        </dd>
        <dt>{{ malay ? 'Tarikh lawatan' : 'Visit date' }}</dt>
        <dd>
          <bdi dir="ltr">{{ receipt.get('date') || '—' }}</bdi>
        </dd>
        <dt>{{ malay ? 'Masa ketibaan' : 'Arrival time' }}</dt>
        <dd>
          <bdi dir="ltr">{{ receipt.get('time') || '—' }}</bdi>
        </dd>
        <dt>{{ malay ? 'Bengkel' : 'Workshops' }}</dt>
        <dd>
          {{
            workshops
              .filter((item) => receipt?.getAll('workshop').includes(item.id))
              .map((item) => item.craft)
              .join(', ') || '—'
          }}
        </dd>
      </dl>
      <p>
        {{
          malay
            ? 'Pratonton sahaja. Tempahan belum dihantar.'
            : 'Preview only. No booking has been sent.'
        }}
      </p>
    </component>
  </section>
</template>

<style scoped>
.bilingual-booking {
  max-inline-size: 50rem;
  margin-inline: auto;
  padding: clamp(0.75rem, 3vw, 2rem);
  border: 1px solid var(--kc-line);
  border-block-start: 4px solid var(--kc-gold);
  border-radius: 2rem var(--kc-radius);
  color: var(--kc-ink);
  background: var(--kc-paper);
  font: 400 1rem/1.5 var(--kc-font);
  overflow-wrap: anywhere;
}
header,
footer,
.wordmark,
.languages {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.625rem;
}
header,
footer {
  justify-content: space-between;
}
.wordmark {
  font: 600 1.65rem/1.3 var(--kc-title);
  color: var(--kc-brand);
}
.wordmark kc-icon {
  color: var(--kc-gold-ink);
}
bdi:lang(ms-Arab) {
  font: 500 1.1em/1.5 var(--kc-jawi);
  letter-spacing: normal;
}
.languages {
  gap: 0.25rem;
}
.languages button {
  padding: 0.375rem 0.625rem;
  min-height: 2.5rem;
  border: 1px solid transparent;
  border-radius: 1rem var(--kc-radius-sm);
  font: 600 0.875rem/1.3 var(--kc-font);
  color: var(--kc-ink);
  background: transparent;
  cursor: pointer;
}
.languages button[aria-pressed='true'] {
  background: var(--kc-tint);
  border-color: var(--kc-brand);
  color: var(--kc-brand);
}
button:focus-visible {
  outline: 3px solid var(--kc-focus);
  outline-offset: 2px;
}
h2 {
  margin: 1rem 0 0.25rem;
  font: 600 clamp(1.875rem, 4vw, 2.5rem) / 1.12 var(--kc-title);
}
p {
  margin: 0;
  color: var(--kc-muted);
}
form,
.fields,
.workshops {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 1rem;
}
form {
  margin-top: 1.5rem;
  gap: 1.5rem;
}
.fields {
  align-content: start;
}
footer {
  padding-top: 1rem;
  border-block-start: 1px solid var(--kc-line);
}
output,
dt {
  color: var(--kc-muted);
}
dl {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.75rem;
  margin: 0 0 1rem;
}
dd {
  margin: 0;
  font-weight: 600;
}
@media (min-width: 47rem) {
  form {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.2fr);
  }
  footer {
    grid-column: 1/-1;
  }
}
</style>
