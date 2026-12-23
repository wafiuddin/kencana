<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import {
  KcButton,
  KcIcon,
  KcIconButton,
  KcCard,
  KcDivider,
  KcBadge,
  KcAvatar,
  KcTextField,
  KcSelect,
  KcSwitch,
  KcCheckbox,
  KcTextarea,
  KcRadioGroup,
  KcAlert,
  KcSpinner,
  KcProgress,
  KcDialog,
  KcTabs,
  KcAccordion,
  KcDataTable,
  KcPagination,
} from '../../components'
import WebSample from './WebSample'
import SpecimenBox from './SpecimenBox.vue'
import { webExamples } from './webExamples'

defineProps<{ compact?: boolean }>()
const alerts = ref(true)
const confirm = ref(false)
const draft = ref('Teluk Bahang')
const name = ref('Teluk Bahang')
const liked = ref(false)
const location = ref('north')
const note = ref('')
const view = ref('wind')
const open = ref('')
const email = ref('')
const page = ref(1)
const show = ref(true)
const route = ref('short')
const subscribed = ref(false)
const progress = ref(65)
const places = [
  { value: 'north', label: 'Batu Ferringhi' },
  { value: 'cape', label: 'Kuala Besut' },
]
const columns = [
  { key: 'name', label: 'Location', sortable: true },
  { key: 'wind', label: 'Wind (km/h)', sortable: true, align: 'end' },
] as const
const rows = [
  { id: 1, name: 'Teluk Bahang', wind: 18 },
  { id: 2, name: 'Pantai Cahaya Bulan', wind: 12 },
  { id: 3, name: 'Bukit Bendera', wind: 24 },
  { id: 4, name: 'Kuala Besut', wind: 17 },
]
const active = ref('All')
const groups = ['All', 'Actions', 'Forms', 'Content', 'Feedback', 'Navigation', 'Widgets']
const lab = useTemplateRef<HTMLElement>('lab')
function selectFamily(group: string) {
  active.value = group
  if (lab.value && lab.value.getBoundingClientRect().top < 0) lab.value.scrollIntoView()
}
function visible(group: string) {
  return active.value === 'All' || active.value === group
}
function resetLocation() {
  name.value = 'Teluk Bahang'
  liked.value = false
}
function edit() {
  draft.value = name.value
  confirm.value = true
}
function save() {
  name.value = draft.value.trim()
  confirm.value = false
}
</script>
<template>
  <div ref="lab" class="lab" :class="{ compact }">
    <div v-if="!compact" class="groups" role="group" aria-label="Component family">
      <h2>Families</h2>
      <button
        v-for="group in groups"
        :key="group"
        type="button"
        :aria-pressed="group === active"
        @click="selectFamily(group)"
      >
        {{ group }}
        <KcIcon v-if="group === active" name="arrow-right" :size="18" />
      </button>
    </div>
    <div class="samples">
      <SpecimenBox
        v-if="visible('Actions')"
        :compact="compact"
        label="Buttons"
        :code="webExamples.buttons"
      >
        <div class="row">
          <KcButton icon="edit" @click="edit">Rename</KcButton>
          <KcButton
            variant="secondary"
            :disabled="name === 'Teluk Bahang' && !liked"
            @click="resetLocation"
            >Reset</KcButton
          >
          <KcIconButton
            icon="heart"
            label="Favorite"
            :aria-pressed="liked"
            :variant="liked ? 'primary' : 'secondary'"
            @click="liked = !liked"
          />
        </div>
        <div class="row">
          <KcAvatar size="sm" decorative :name="name" /><span class="place">{{ name }}</span
          ><KcBadge v-if="liked" tone="brand">Favorite</KcBadge>
        </div>
      </SpecimenBox>
      <SpecimenBox
        v-if="visible('Forms')"
        :compact="compact"
        label="Form controls"
        :code="webExamples.controls"
      >
        <KcSwitch v-model="alerts" label="Wind alerts" />
        <KcCheckbox v-model="subscribed" label="Weekly forecast" />
      </SpecimenBox>
      <SpecimenBox
        v-if="visible('Feedback')"
        :compact="compact"
        label="Status &amp; progress"
        :code="webExamples.status"
      >
        <div class="row">
          <KcBadge dot tone="good">Ready</KcBadge><KcBadge dot tone="caution">Pending</KcBadge
          ><KcBadge dot tone="danger">Offline</KcBadge>
        </div>
        <KcProgress label="Checklist" :value="progress" />
        <div v-if="!compact" class="row">
          <KcIconButton
            size="sm"
            icon="minus"
            label="Decrease completion"
            :disabled="progress === 0"
            @click="progress = Math.max(0, progress - 5)"
          /><KcIconButton
            size="sm"
            icon="plus"
            label="Increase completion"
            :disabled="progress === 100"
            @click="progress = Math.min(100, progress + 5)"
          /><KcSpinner label="Updating" />
        </div>
      </SpecimenBox>
      <template v-if="!compact">
        <SpecimenBox v-if="visible('Forms')" label="Text inputs" :code="webExamples.text">
          <KcTextField
            v-model="email"
            label="Email"
            type="email"
            placeholder="hello@example.com"
            icon="mail"
          />
          <KcTextarea
            v-model="note"
            label="Notes"
            placeholder="What should we bring?"
            :rows="2"
          />
        </SpecimenBox>
        <SpecimenBox v-if="visible('Forms')" label="Single choice" :code="webExamples.choice">
          <KcSelect v-model="location" label="Meet at" :options="places" />
          <KcRadioGroup
            v-model="route"
            label="Route"
            :options="[
              { label: 'Shore path', value: 'short' },
              { label: 'Clifftop trail', value: 'long' },
            ]"
          />
        </SpecimenBox>
        <SpecimenBox
          v-if="visible('Content')"
          label="Cards &amp; avatars"
          :code="webExamples.card"
        >
          <KcCard raised
            ><template #header>Saturday crew</template>
            <div class="row">
              <KcAvatar name="Ali Chen" /><KcAvatar name="Lena Woo" tone="good" /><KcAvatar
                name="Joel Khoo"
                tone="caution"
              />
            </div>
            <template #footer><KcBadge tone="brand">3 members</KcBadge></template></KcCard
          >
        </SpecimenBox>
        <SpecimenBox v-if="visible('Content')" label="Divider" :code="webExamples.divider">
          <KcDivider motif="ketupat" />
        </SpecimenBox>
        <SpecimenBox
          v-if="visible('Navigation')"
          label="Breadcrumb"
          :code="webExamples.breadcrumb"
          ><WebSample kind="breadcrumb"
        /></SpecimenBox>
        <SpecimenBox v-if="visible('Actions')" label="Dropdown" :code="webExamples.dropdown"
          ><WebSample kind="dropdown"
        /></SpecimenBox>
        <SpecimenBox v-if="visible('Content')" label="Tooltip" :code="webExamples.tooltip"
          ><WebSample kind="tooltip"
        /></SpecimenBox>
        <SpecimenBox v-if="visible('Feedback')" label="Skeleton" :code="webExamples.skeleton"
          ><WebSample kind="skeleton"
        /></SpecimenBox>
        <SpecimenBox v-if="visible('Navigation')" label="Drawer" :code="webExamples.drawer"
          ><WebSample kind="drawer"
        /></SpecimenBox>
        <SpecimenBox v-if="visible('Feedback')" label="Toast" :code="webExamples.toast"
          ><WebSample kind="toast"
        /></SpecimenBox>
        <SpecimenBox v-if="visible('Forms')" label="DatePicker" :code="webExamples.datePicker"
          ><WebSample kind="datePicker"
        /></SpecimenBox>
        <SpecimenBox v-if="visible('Forms')" label="TimePicker" :code="webExamples.timePicker">
          <WebSample kind="timePicker" />
        </SpecimenBox>
        <SpecimenBox v-if="visible('Forms')" label="FileUpload" :code="webExamples.fileUpload"
          ><WebSample kind="fileUpload"
        /></SpecimenBox>
        <SpecimenBox v-if="visible('Forms')" label="Autocomplete" :code="webExamples.autocomplete"
          ><WebSample kind="autocomplete"
        /></SpecimenBox>
        <SpecimenBox v-if="visible('Forms')" label="MultiSelect" :code="webExamples.multiSelect">
          <WebSample kind="multiSelect" />
        </SpecimenBox>
        <SpecimenBox v-if="visible('Forms')" label="NumberField" :code="webExamples.numberField">
          <WebSample kind="numberField" />
        </SpecimenBox>
        <SpecimenBox v-if="visible('Forms')" label="DateRange" :code="webExamples.dateRange">
          <WebSample kind="dateRange" />
        </SpecimenBox>
        <SpecimenBox v-if="visible('Navigation')" label="Stepper" :code="webExamples.stepper"
          ><WebSample kind="stepper"
        /></SpecimenBox>
        <SpecimenBox v-if="visible('Feedback')" label="Alerts" :code="webExamples.alert">
          <KcAlert v-if="show" tone="good" title="Saved" dismissible @dismiss="show = false"
            >Your route is available offline.</KcAlert
          >
          <KcButton v-else variant="secondary" @click="show = true">Show alert</KcButton>
        </SpecimenBox>
        <SpecimenBox v-if="visible('Feedback')" label="Dialog" :code="webExamples.dialog">
          <KcButton variant="secondary" @click="edit">Open dialog</KcButton
          ><span>{{ name }}</span>
        </SpecimenBox>
        <SpecimenBox v-if="visible('Navigation')" label="Tabs" :code="webExamples.tabs">
          <KcTabs
            v-model="view"
            label="Conditions"
            :items="[
              { value: 'wind', label: 'Wind' },
              { value: 'sky', label: 'Sky' },
            ]"
          >
            <template #wind>12 km/h from the east.</template
            ><template #sky>Clear until 5 pm.</template></KcTabs
          >
        </SpecimenBox>
        <SpecimenBox v-if="visible('Navigation')" label="Accordion" :code="webExamples.accordion">
          <KcAccordion
            v-model="open"
            :items="[
              { value: 'where', label: 'Where do we start?' },
              { value: 'when', label: 'When do we meet?' },
            ]"
          >
            <template #where>{{ name }}, by the entrance.</template
            ><template #when>Saturday at 3 pm.</template></KcAccordion
          >
        </SpecimenBox>
        <SpecimenBox v-if="visible('Widgets')" label="Data table" :code="webExamples.table">
          <KcDataTable caption="Wind report" :columns="columns" :rows="rows" />
        </SpecimenBox>
        <SpecimenBox
          v-if="visible('Widgets')"
          label="Select and filter"
          :code="webExamples.advancedTable"
          ><WebSample kind="advancedTable"
        /></SpecimenBox>
        <SpecimenBox v-if="visible('Widgets')" label="Pagination" :code="webExamples.pagination">
          <strong>{{ rows[page - 1].name }}</strong>
          <KcPagination v-model="page" :pages="rows.length" />
        </SpecimenBox>
      </template>
    </div>
  </div>
  <KcDialog v-model="confirm" title="Rename location">
    <form @submit.prevent="save">
      <KcTextField v-model="draft" label="Location" required maxlength="30" />
      <div class="row actions">
        <KcButton variant="secondary" @click="confirm = false">Cancel</KcButton>
        <KcButton type="submit" :disabled="!draft.trim()">Save name</KcButton>
      </div>
    </form>
  </KcDialog>
</template>
<style scoped>
.lab,
.samples {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  column-gap: clamp(2rem, 4vw, 4rem);
}
.lab:not(.compact) {
  margin-top: 2rem;
  row-gap: 1.25rem;
  scroll-margin-top: 1rem;
}
.samples {
  align-content: start;
}
.groups {
  display: flex;
  flex-wrap: wrap;
  column-gap: 1.25rem;
}
.groups h2,
.groups svg {
  display: none;
}
.groups button {
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 2.75rem;
  min-height: 2.75rem;
  font: 550 0.9375rem/1.4 var(--kc-font);
  cursor: pointer;
  color: var(--kc-muted);
  background: none;
  border: 0;
  padding: 0;
}
.groups button:focus-visible {
  outline: 3px solid var(--kc-focus);
  outline-offset: 2px;
}
.groups button[aria-pressed='true'],
.groups button:hover {
  color: var(--kc-brand);
  text-decoration: underline;
  text-underline-offset: 0.45rem;
}
.groups button[aria-pressed='true'] {
  font-weight: 700;
  text-decoration-thickness: 2px;
}
@media (min-width: 46rem) {
  .samples {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (46rem <= width < 60rem) {
  .compact .samples > :last-child {
    grid-column: 1 / -1;
  }
}
@media (min-width: 60rem) {
  .lab:not(.compact) {
    grid-template-columns: 11rem minmax(0, 1fr);
  }
  .compact .samples {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .groups {
    align-self: start;
    display: grid;
    border-top: 1px solid var(--kc-line);
    padding-top: 1.25rem;
  }
  .groups h2 {
    display: block;
    margin: 0 0 0.75rem;
    font: 700 1.625rem/2.25rem var(--kc-display);
  }
  .groups svg {
    display: block;
    color: var(--kc-gold-ink);
  }
  .groups button {
    justify-content: space-between;
  }
  .groups button[aria-pressed='true'] {
    text-decoration: none;
  }
}
@media (min-width: 60rem) and (min-height: 26rem) {
  .groups {
    position: sticky;
    top: 1rem;
  }
}
.row {
  display: flex;
  align-items: center;
  gap: 0.625rem;
  flex-wrap: wrap;
}
.place {
  font-size: 0.9375rem;
  font-weight: 600;
  overflow-wrap: anywhere;
}
.actions {
  justify-content: flex-end;
  margin-top: 1.5rem;
}
</style>
