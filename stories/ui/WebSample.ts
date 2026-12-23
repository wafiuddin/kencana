import { defineComponent, h, onMounted, ref, type PropType } from 'vue'
import { defineKencana } from '../../web/index'

const examples = {
  multiSelect: () =>
    h('kc-multi-select', {
      label: 'Workshops',
      name: 'workshop',
      placeholder: 'Find a workshop',
      hint: 'Choose one or more. Use Backspace to remove the last choice.',
      options: [
        { label: 'Pandan weaving', value: 'pandan' },
        { label: 'Wau making (full)', value: 'wau', disabled: true },
        { label: 'Batik painting', value: 'batik' },
        { label: 'Woodblock printing', value: 'print' },
      ],
      defaultValue: ['pandan'],
    }),
  numberField: () =>
    h('kc-number-field', {
      label: 'Copies',
      name: 'copies',
      min: '1',
      max: '9999',
      step: '1',
      '^value': '24',
      hint: 'Choose between 1 and 9,999 prints.',
    }),
  dateRange: () =>
    h('kc-date-range', {
      label: 'Studio visit',
      'start-name': 'arrival',
      'end-name': 'departure',
      '^start': '2027-06-07',
      '^end': '2027-06-09',
      required: true,
      hint: 'Choose the same date twice for a day trip.',
    }),
  datePicker: () =>
    h('kc-date-picker', {
      label: 'Workshop date',
      name: 'date',
      min: '2027-01-01',
      max: '2037-12-31',
    }),
  timePicker: () =>
    h('kc-time-picker', {
      label: 'Arrival time',
      name: 'time',
      min: '09:00',
      max: '17:00',
      'minute-step': '15',
      '^value': '10:30',
      hint: 'Choose a 15-minute slot from 09:00 to 17:00.',
    }),
  fileUpload: () =>
    h('kc-file-upload', {
      label: 'Sketches',
      name: 'sketches',
      accept: 'image/*',
      multiple: true,
    }),
  autocomplete: () =>
    h('kc-autocomplete', {
      label: 'Venue',
      name: 'venue',
      options: [
        { label: 'Kota Bharu', value: 'KBR' },
        { label: 'Kuala Lumpur', value: 'KUL' },
      ],
    }),
  stepper: () =>
    h(
      'kc-stepper',
      {
        label: 'Plan a visit',
        items: [
          { label: 'Choose', value: 'pick' },
          { label: 'Review', value: 'review' },
        ],
      },
      [
        h('p', { slot: 'pick' }, 'Choose a workshop.'),
        h('p', { slot: 'review' }, 'Review your itinerary.'),
      ],
    ),
  advancedTable: () => {
    const filter = ref('')
    const selected = ref<readonly string[]>([])
    const columns = [
      { key: 'name', label: 'Workshop', sortable: true },
      { key: 'seats', label: 'Seats', sortable: true, align: 'end' },
    ]
    const rows = [
      { id: 'wau', name: 'Wau making', seats: 10 },
      { id: 'songket', name: 'Songket weaving', seats: 6 },
      { id: 'batik', name: 'Batik printing', seats: 12 },
    ]
    return () =>
      h('div', { style: { display: 'grid', gap: '1rem', minWidth: 0 } }, [
        h('kc-text-field', {
          label: 'Filter workshops',
          'onKc-change': (e: CustomEvent<string>) => (filter.value = e.detail),
        }),
        h('kc-data-table', {
          caption: 'Upcoming workshops',
          columns,
          rows,
          sticky: true,
          selectable: true,
          filter: filter.value,
          selected: selected.value,
          'onKc-selection': (e: CustomEvent<readonly string[]>) => (selected.value = e.detail),
        }),
        h('output', selected.value.length + ' selected'),
      ])
  },
  breadcrumb: () =>
    h('kc-breadcrumb', {
      items: [{ label: 'Workshops', href: '#components' }, { label: 'Weaving' }],
    }),
  dropdown: () => {
    const choice = ref('')
    return () =>
      h('div', [
        h('kc-dropdown', {
          label: 'Export',
          items: [
            { label: 'Print', value: 'print' },
            { label: 'Save PDF', value: 'pdf' },
          ],
          'onKc-change': (e: CustomEvent<string>) => (choice.value = e.detail),
        }),
        h('output', choice.value && ' Selected ' + choice.value),
      ])
  },
  tooltip: () =>
    h('kc-tooltip', { label: 'Includes all workshop materials' }, 'What’s included?'),
  skeleton: () => h('kc-skeleton', { label: 'Loading workshops', lines: 3 }),
  toast: () => overlay('kc-toast', 'Save draft', 'Draft saved'),
  drawer: () => overlay('kc-drawer', 'Review kit', 'Cotton thread, a shuttle and a small loom.'),
}
function overlay(tag: 'kc-toast' | 'kc-drawer', action: string, message: string) {
  const open = ref(false)
  const close = () => (open.value = false)
  return () =>
    h('div', [
      h('kc-button', { onClick: () => (open.value = true) }, action),
      h(
        tag,
        {
          open: open.value,
          title: tag === 'kc-drawer' ? 'Workshop kit' : undefined,
          'onKc-dismiss': close,
          'onKc-close': close,
        },
        message,
      ),
    ])
}

// Register before Vue patches arrays into the DOM. The server outputs no interactive controls.
export default defineComponent({
  name: 'WebSample',
  props: { kind: { type: String as PropType<keyof typeof examples>, required: true } },
  setup(props) {
    const mounted = ref(false)
    onMounted(() => {
      defineKencana()
      mounted.value = true
    })
    const sample = examples[props.kind]()
    return () => (mounted.value ? (typeof sample === 'function' ? sample() : sample) : null)
  },
})
