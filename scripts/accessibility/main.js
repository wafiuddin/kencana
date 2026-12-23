import '@kaikid/kencana/css'
import { defineKencana, tagNames, themeNames } from '@kaikid/kencana'
import { defineKencanaPlus, plusTagNames } from '@kaikid/kencana/plus'

defineKencanaPlus()
defineKencana()
const params = new URLSearchParams(location.search)
const theme = document.querySelector('kc-theme')
theme.theme = params.get('theme') ?? 'zamrud'
theme.mode = params.get('mode') ?? 'suria'
const field = document.querySelector('kc-text-field')
field.addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.isComposing) return
  event.preventDefault()
  field.form.requestSubmit()
})
field.addEventListener('invalid', (event) => {
  event.preventDefault()
  const show = () => field.setAttribute('error', 'Enter your name.')
  if (field.matches(':focus-within')) return show()
  // Let the screen reader announce focus before updating the polite region.
  field.focus()
  setTimeout(() => {
    if (field.isConnected && !field.value) show()
  }, 120)
})
field.addEventListener('kc-change', () => field.removeAttribute('error'))
const dialog = document.querySelector('kc-dialog')
document.querySelector('form').onsubmit = (event) => {
  event.preventDefault()
  dialog.querySelector('p').textContent = new FormData(event.currentTarget).get('name')
  dialog.showModal()
}
dialog.querySelector('kc-button').onclick = () => dialog.close()
document.querySelector('kc-tabs').items = [
  { value: 'time', label: 'When' },
  { value: 'unavailable', label: 'Cost', disabled: true },
  { value: 'place', label: 'Where' },
]

// Sample the same controls after changing the inherited palette in place.
window.sampleThemes = () =>
  Object.fromEntries(
    themeNames.map((name) => {
      theme.theme = name
      const button = getComputedStyle(
        document.querySelector('kc-button').shadowRoot.querySelector('button'),
      )
      const input = getComputedStyle(field.shadowRoot.querySelector('input'))
      const hint = getComputedStyle(field.shadowRoot.querySelector('#hint'))
      return [
        name,
        {
          mode: theme.mode,
          brand: button.backgroundColor,
          onBrand: button.color,
          paper: input.backgroundColor,
          ink: input.color,
          muted: hint.color,
          font: hint.fontFamily,
        },
      ]
    }),
  )

if (params.has('catalogue')) {
  document.querySelector('main').append(document.querySelector('#catalogue').content)
  const get = (tag) => document.querySelector('kc-' + tag)
  get('breadcrumb').items = [{ label: 'Workshops', href: '/workshops' }, { label: 'Kite making' }]
  get('accordion').items = [{ label: 'Materials', value: 'kit' }]
  get('stepper').items = [
    { label: 'Choose', value: 'choose' },
    { label: 'Extras', value: 'extras', disabled: true },
    { label: 'Confirm', value: 'confirm' },
  ]
  get('select').options = [
    { label: 'Morning', value: 'am' },
    { label: 'Afternoon', value: 'pm' },
  ]
  get('radio-group').options = [
    { label: 'Bus', value: 'bus' },
    { label: 'Train', value: 'train' },
  ]
  get('autocomplete').options = [
    { label: 'Main hall', value: 'hall' },
    { label: 'Main pier', value: 'pier', disabled: true },
    { label: 'Main gate', value: 'gate' },
  ]
  get('multi-select').options = [
    { label: 'Batik painting', value: 'batik' },
    { label: 'Wau making', value: 'wau', disabled: true },
    { label: 'Pandan weaving', value: 'pandan' },
  ]
  get('dropdown').items = [
    { label: 'Print', value: 'print' },
    { label: 'Cancel', value: 'cancel', disabled: true },
    { label: 'Download', value: 'download' },
  ]
  const drawer = get('drawer')
  document.querySelector('#details').onclick = () => drawer.showModal()
  drawer.querySelector('kc-button').onclick = () => drawer.close()
  document.querySelector('#save').onclick = () => (get('toast').open = true)
  get('data-table').columns = [
    { key: 'name', label: 'Guest' },
    { key: 'seats', label: 'Seats', sortable: true },
  ]
  get('data-table').rows = [
    { id: 1, name: 'Hana', seats: 2 },
    { id: 2, name: 'Mira', seats: 1 },
  ]
  const commands = [
    { label: 'Edit', value: 'edit', icon: 'edit' },
    { label: 'Copy', value: 'copy', icon: 'copy', disabled: true },
    { label: 'Share', value: 'share', icon: 'send' },
  ]
  get('menubar').items = commands
  get('speed-dial').items = commands
  get('bottom-navigation').items = [
    { label: 'Studio', value: 'studio', icon: 'home' },
    { label: 'Saved', value: 'saved', icon: 'bookmark' },
  ]
  get('transfer-list').options = [
    { label: 'Brush', value: 'brush' },
    { label: 'Wax', value: 'wax' },
    { label: 'Cotton', value: 'cotton' },
    { label: 'Dye', value: 'dye', disabled: true },
  ]
  get('transfer-list').defaultValue = ['cotton']
  get('tree-view').items = [
    {
      label: 'Textiles',
      value: 'cloth',
      children: [
        { label: 'Batik', value: 'batik' },
        { label: 'Songket', value: 'songket' },
      ],
    },
    { label: 'Ceramics', value: 'pots' },
  ]
  get('list').items = [
    { label: 'Pandan', icon: 'anyaman', detail: 'Split and dried', meta: '12 strips' },
    { label: 'Cotton', icon: 'bunga', meta: '2 m' },
  ]
  get('timeline').items = [
    { label: 'Mix colours', time: '09:00' },
    { label: 'Stamp cotton', time: '10:00', current: true },
  ]
  get('bar-chart').items = [
    { label: 'Printing', value: 8 },
    { label: 'Weaving', value: 12 },
  ]
  for (const tag of [
    'line-chart',
    'area-chart',
    'sparkline',
    'donut-chart',
    'pie-chart',
    'scatter-chart',
  ])
    get(tag).items = [
      { label: 'Printing', value: 8, x: 1 },
      { label: 'Weaving', value: 12, x: 3 },
    ]
  get('graph').items = [
    { label: 'Workshop hall', value: 'hall', links: ['jetty'] },
    { label: 'South jetty', value: 'jetty' },
  ]
  const chat = get('chat')
  chat.messages = [{ author: 'Ayu', text: 'When do we meet?' }]
  chat.addEventListener('kc-send', (event) => {
    chat.messages = [...chat.messages, { author: 'You', text: event.detail, own: true }]
  })
  get('reactions').items = [{ value: 'like', emoji: '👍', label: 'Like', count: 2 }]
  window.tags = [...tagNames, ...plusTagNames]
}
