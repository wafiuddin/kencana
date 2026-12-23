<script setup lang="ts">
import { computed, ref, useTemplateRef, nextTick, watch } from 'vue'
import {
  KcTheme,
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
  KcPagination,
} from '../../components'
import WebSample from './WebSample'
import SpecimenBox from './SpecimenBox.vue'
import { catalogue, families, tags, isNewSample, labelFor, matchTag } from './catalogue'
import CollectionSample from './CollectionSample.vue'
import { type KencanaTag } from '../../web/index'

const props = defineProps<{ compact?: boolean; selected?: KencanaTag }>()
const emit = defineEmits<{ open: [tag?: KencanaTag] }>()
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
const rows = [
  { id: 1, name: 'Teluk Bahang', wind: 18 },
  { id: 2, name: 'Pantai Cahaya Bulan', wind: 12 },
  { id: 3, name: 'Bukit Bendera', wind: 24 },
  { id: 4, name: 'Kuala Besut', wind: 17 },
]

const active = ref<(typeof families)[number]>('All')
const query = ref('')
const lab = useTemplateRef<HTMLElement>('lab')
const heading = useTemplateRef<HTMLElement>('title')
const search = useTemplateRef<HTMLInputElement>('search')
const featured: KencanaTag[] = ['kc-button', 'kc-switch', 'kc-progress']
const matches = computed(() => tags.filter((tag) => matchTag(tag, query.value)))
const inFamily = (group: typeof active.value) =>
  matches.value.filter((tag) => group === 'All' || catalogue[tag].family === group)
const shown = computed(() => {
  if (props.compact) return featured
  if (props.selected) return [props.selected]
  return inFamily(active.value).sort((a, b) => labelFor(a).localeCompare(labelFor(b), 'en'))
})
const related = computed(() =>
  tags.filter(
    (tag) =>
      props.selected &&
      tag !== props.selected &&
      catalogue[tag].family === catalogue[props.selected].family,
  ),
)
function selectFamily(group: typeof active.value) {
  active.value = group
  if (lab.value && lab.value.getBoundingClientRect().top < 0) lab.value.scrollIntoView()
}
function resetSearch() {
  query.value = ''
  active.value = 'All'
  search.value?.focus()
}
watch(
  () => props.selected,
  async (tag, previous) => {
    await nextTick()
    if (tag) {
      heading.value?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    } else {
      const opener = lab.value?.querySelector<HTMLElement>('[data-guide="' + previous + '"]')
      if (opener) opener.focus()
      else search.value?.focus()
    }
  },
)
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
  <div ref="lab" :class="['lab', { compact, detail: selected }]">
    <template v-if="!compact">
      <div v-if="selected" class="intro">
        <button class="return" type="button" @click="emit('open')">
          <KcIcon name="arrow-left" :size="17" /> All components
        </button>
        <h1 ref="title" class="kc-title" tabindex="-1">{{ labelFor(selected) }}</h1>
        <p>{{ catalogue[selected].purpose }}</p>
      </div>
      <div v-else class="intro">
        <div>
          <h1 class="kc-title">Components</h1>
          <p>Try an example or open its guide for usage notes and code.</p>
        </div>
        <div class="search">
          <KcIcon name="search" :size="19" />
          <input
            type="search"
            ref="search"
            v-model="query"
            placeholder="Find a component"
            aria-label="Find a component"
          />
          <span role="status">{{ shown.length }} / {{ tags.length }}</span>
        </div>
      </div>
      <div v-if="!selected" class="groups" role="group" aria-label="Component family">
        <h2>Families</h2>
        <button
          v-for="group in families"
          :key="group"
          type="button"
          :aria-pressed="group === active"
          @click="selectFamily(group)"
        >
          {{ group }}<span aria-hidden="true">{{ inFamily(group).length }}</span>
        </button>
      </div>
      <div
        v-else
        class="groups related"
        role="group"
        :aria-label="'More in ' + catalogue[selected].family"
      >
        <h2>{{ catalogue[selected].family }}</h2>
        <button v-for="tag in related" :key="tag" type="button" @click="emit('open', tag)">
          {{ labelFor(tag) }}
        </button>
      </div>
    </template>
    <div class="samples">
      <div v-if="!shown.length" class="empty">
        <h2>No matching components</h2>
        <p>Try a name, tag or a shorter phrase.</p>
        <KcButton variant="secondary" @click="resetSearch">Clear filters</KcButton>
      </div>
      <SpecimenBox
        v-for="tag in shown"
        :key="tag"
        :tag="tag"
        :compact="compact"
        :detail="!!selected"
        @open="emit('open', tag)"
        v-slot="{ alternate }"
      >
        <CollectionSample v-if="isNewSample(tag)" :tag="tag" :alternate="alternate" />
        <template v-else-if="tag === 'kc-button'">
          <div class="row">
            <KcButton icon="edit" @click="edit">Rename</KcButton>
            <KcButton
              variant="secondary"
              :disabled="name === 'Teluk Bahang' && !liked"
              @click="resetLocation"
              >Reset</KcButton
            >
            <KcIconButton
              v-if="compact"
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
        </template>
        <template v-else-if="tag === 'kc-switch'">
          <KcSwitch v-model="alerts" label="Wind alerts" />
          <KcCheckbox v-if="compact" v-model="subscribed" label="Weekly forecast" />
        </template>
        <template v-else-if="tag === 'kc-progress'">
          <div v-if="compact" class="row">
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
            />
          </div>
        </template>
        <template v-else-if="tag === 'kc-text-field'">
          <KcTextField
            v-model="email"
            label="Email"
            type="email"
            placeholder="hello@example.com"
            icon="mail"
          />
        </template>
        <template v-else-if="tag === 'kc-select'">
          <KcSelect v-model="location" label="Meet at" :options="places" />
        </template>
        <template v-else-if="tag === 'kc-card'">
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
        </template>
        <template v-else-if="tag === 'kc-divider'">
          <KcDivider motif="ketupat" />
        </template>
        <template v-else-if="tag === 'kc-alert'">
          <KcAlert v-if="show" tone="good" title="Saved" dismissible @dismiss="show = false"
            >Your route is available offline.</KcAlert
          >
          <KcButton v-else variant="secondary" @click="show = true">Show alert</KcButton>
        </template>
        <template v-else-if="tag === 'kc-dialog'">
          <KcButton variant="secondary" @click="edit">Open dialog</KcButton
          ><span>{{ name }}</span>
        </template>
        <template v-else-if="tag === 'kc-tabs'">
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
        </template>
        <template v-else-if="tag === 'kc-accordion'">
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
        </template>
        <template v-else-if="tag === 'kc-data-table'">
          <WebSample kind="advancedTable" />
        </template>
        <template v-else-if="tag === 'kc-pagination'">
          <strong>{{ rows[page - 1].name }}</strong>
          <KcPagination v-model="page" :pages="rows.length" />
        </template>

        <KcIconButton
          v-else-if="tag === 'kc-icon-button'"
          icon="heart"
          label="Favourite"
          :variant="liked ? 'primary' : 'secondary'"
          @click="liked = !liked"
        />
        <KcCheckbox
          v-else-if="tag === 'kc-checkbox'"
          v-model="subscribed"
          label="Weekly forecast"
        />
        <KcTextarea
          v-else-if="tag === 'kc-textarea'"
          v-model="note"
          label="Notes"
          placeholder="What should we bring?"
          :rows="2"
        />
        <KcRadioGroup
          v-else-if="tag === 'kc-radio-group'"
          v-model="route"
          label="Route"
          :options="[
            { value: 'short', label: 'Shore path' },
            { value: 'long', label: 'Clifftop trail' },
          ]"
        />
        <KcAvatar v-else-if="tag === 'kc-avatar'" name="Maya Noor" />
        <div v-else-if="tag === 'kc-badge'" class="row">
          <KcBadge dot tone="good">Ready</KcBadge><KcBadge dot tone="caution">Pending</KcBadge
          ><KcBadge dot tone="danger">Offline</KcBadge>
        </div>
        <div v-else-if="tag === 'kc-icon'" class="row">
          <KcIcon
            v-for="icon in ['wau', 'bunga', 'ketupat', 'perahu', 'pelita'] as const"
            :key="icon"
            :name="icon"
            :size="32"
          />
        </div>
        <KcSpinner v-else-if="tag === 'kc-spinner'" :size="36" label="Updating" />
        <KcTheme v-else-if="tag === 'kc-theme'" theme="nila" class="boundary"
          ><KcButton icon="bunga">Nila</KcButton></KcTheme
        >
        <WebSample v-else-if="tag === 'kc-breadcrumb'" kind="breadcrumb" />
        <WebSample v-else-if="tag === 'kc-dropdown'" kind="dropdown" />
        <WebSample v-else-if="tag === 'kc-tooltip'" kind="tooltip" />
        <WebSample v-else-if="tag === 'kc-skeleton'" kind="skeleton" />
        <WebSample v-else-if="tag === 'kc-drawer'" kind="drawer" />
        <WebSample v-else-if="tag === 'kc-toast'" kind="toast" />
        <WebSample v-else-if="tag === 'kc-date-picker'" kind="datePicker" />
        <WebSample v-else-if="tag === 'kc-time-picker'" kind="timePicker" />
        <WebSample v-else-if="tag === 'kc-file-upload'" kind="fileUpload" />
        <WebSample v-else-if="tag === 'kc-autocomplete'" kind="autocomplete" />
        <WebSample v-else-if="tag === 'kc-multi-select'" kind="multiSelect" />
        <WebSample v-else-if="tag === 'kc-number-field'" kind="numberField" />
        <WebSample v-else-if="tag === 'kc-date-range'" kind="dateRange" />
        <WebSample v-else-if="tag === 'kc-stepper'" kind="stepper" />
      </SpecimenBox>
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
  row-gap: 2rem;

  scroll-margin-top: 1rem;
}
.samples {
  align-content: start;
}
.groups {
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  column-gap: 1.25rem;
}
.groups h2 {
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
  .lab:not(.detail) .samples {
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

  .groups button {
    justify-content: space-between;
  }
  .groups button[aria-pressed='true'] {
    text-decoration: none;
  }
}
@media (min-width: 60rem) and (min-height: 34rem) {
  .groups {
    position: sticky;
    max-height: calc(100vh - 2rem);
    overflow: auto;
    padding-inline: 0.25rem;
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

.intro {
  grid-column: 1/-1;
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 1rem;
  flex-wrap: wrap;
  overflow-wrap: anywhere;
}
.intro p,
.empty p {
  color: var(--kc-muted);
  margin: 0.5rem 0 0;
}
.intro .kc-title:focus {
  outline: 0;
}
.search {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  color: var(--kc-muted);
  box-sizing: border-box;
  border: 1px solid var(--kc-edge);
  border-radius: var(--kc-space-5) var(--kc-radius-sm);
  width: min(100%, 23rem);
  background: var(--kc-paper);
}
.search input {
  font: 500 1rem/1.5 var(--kc-font);
  color: var(--kc-ink);
  padding: 0;
  border: 0;
  background: none;
  min-width: 0;
  flex: 1;
  outline: none;
}
.search:focus-within {
  outline: 2px solid var(--kc-focus);
  outline-offset: 3px;
}
.search input::placeholder {
  color: var(--kc-muted);
}
.search span,
.groups button span {
  font: 550 0.8125rem/1.4 var(--kc-font);
  font-variant-numeric: tabular-nums;
}
.groups button {
  gap: 0.375rem;
  text-align: start;
  overflow-wrap: anywhere;
}
.groups button span {
  color: var(--kc-muted);
}
.groups button[aria-pressed='true'] span {
  color: var(--kc-gold-ink);
}
.empty {
  grid-column: 1/-1;
  padding: 1rem 0;
}
.empty h2 {
  font: 700 1.625rem/1.2 var(--kc-display);
  margin: 0;
}
.empty p {
  margin-bottom: 1rem;
}
.detail .intro {
  display: block;
}
.return {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0 1rem;
  padding: 0.5rem 0;
  border: 0;
  background: none;
  color: var(--kc-brand);
  font: 600 0.9375rem/1.4 var(--kc-font);
  cursor: pointer;
}
.return:hover {
  text-decoration: underline;
  text-underline-offset: 0.25em;
}
.boundary {
  padding: 1rem;
  border-radius: var(--kc-radius-lg) var(--kc-radius-sm);
}
@media (max-width: 59.99rem) {
  .related {
    order: 3;
    border-top: 1px solid var(--kc-line);
    padding-top: 1rem;
  }
  .related h2 {
    display: block;
    flex-basis: 100%;
    margin: 0;
    font: 700 1.5rem/1.4 var(--kc-display);
  }
}
</style>
