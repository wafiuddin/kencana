// Each fragment can go in an HTML page after the registration step in Get started.
export const webExamples = {
  multiSelect: `<kc-multi-select id="workshops" label="Workshops" name="workshop"
  placeholder="Find a workshop"
  hint="Choose one or more. Use Backspace to remove the last choice."></kc-multi-select>
<script type="module">
  const workshops = document.querySelector('#workshops')
  workshops.options = [
    { label: 'Pandan weaving', value: 'pandan' },
    { label: 'Wau making (full)', value: 'wau', disabled: true },
    { label: 'Batik painting', value: 'batik' },
    { label: 'Woodblock printing', value: 'print' }
  ]
  workshops.defaultValue = ['pandan']
</script>`,
  numberField: `<kc-number-field label="Copies" name="copies"
  min="1" max="9999" step="1" value="24"
  hint="Choose between 1 and 9,999 prints."></kc-number-field>`,
  dateRange: `<kc-date-range label="Studio visit" start-name="arrival" end-name="departure"
  start="2027-06-07" end="2027-06-09" required
  hint="Choose the same date twice for a day trip."></kc-date-range>`,
  advancedTable: `<kc-text-field id="filter" label="Filter workshops"></kc-text-field>
<kc-data-table id="classes" caption="Upcoming workshops" sticky selectable></kc-data-table>
<output id="count">0 selected</output>
<script type="module">
  const table = document.querySelector('#classes')
  table.columns = [
    {key:'name',label:'Workshop',sortable:true},
    {key:'seats',label:'Seats',sortable:true,align:'end'}
  ]
  table.rows = [
    {id:'wau',name:'Wau making',seats:10},
    {id:'songket',name:'Songket weaving',seats:6},
    {id:'batik',name:'Batik printing',seats:12}
  ]
  document.querySelector('#filter').addEventListener('kc-change', e => { table.filter = e.detail })
  table.addEventListener('kc-selection', e => {
    document.querySelector('#count').value = e.detail.length + ' selected'
  })
</script>`,
  stepper: `<kc-stepper id="schedule" label="Plan a visit">
  <p slot="pick">Choose a workshop.</p>
  <p slot="review">Review your itinerary.</p>
</kc-stepper>
<script type="module">
  document.querySelector('#schedule').items = [
    {label:'Choose',value:'pick'}, {label:'Review',value:'review'}
  ]
</script>`,
  autocomplete: `<kc-autocomplete id="venue" label="Venue" name="venue"></kc-autocomplete>
<script type="module">
  document.querySelector('#venue').options = [
    {label:'Kota Bharu',value:'KBR'}, {label:'Kuala Lumpur',value:'KUL'}
  ]
</script>`,
  fileUpload: `<kc-file-upload label="Sketches" name="sketches" accept="image/*" multiple></kc-file-upload>`,
  datePicker: `<kc-date-picker label="Workshop date" name="date" min="2027-01-01" max="2037-12-31"></kc-date-picker>`,
  timePicker: `<kc-time-picker label="Arrival time" name="time"
  min="09:00" max="17:00" minute-step="15" value="10:30"
  hint="Choose a 15-minute slot from 09:00 to 17:00."></kc-time-picker>`,
  toast: `<kc-button id="save">Save draft</kc-button>
<kc-toast id="saved">Draft saved</kc-toast>
<script type="module">
  document.querySelector('#save').onclick = () => { document.querySelector('#saved').open = true }
</script>`,
  drawer: `<kc-button id="review">Review kit</kc-button>
<kc-drawer id="kit" title="Workshop kit">Cotton thread, a shuttle and a small loom.</kc-drawer>
<script type="module">
  document.querySelector('#review').onclick = () => document.querySelector('#kit').showModal()
</script>`,
  skeleton: `<kc-skeleton label="Loading workshops" lines="3"></kc-skeleton>`,
  tooltip: `<kc-tooltip label="Includes all workshop materials">What’s included?</kc-tooltip>`,
  dropdown: `<kc-dropdown id="export" label="Export"></kc-dropdown>
<output id="action"></output>
<script type="module">
  const menu = document.querySelector('#export')
  menu.items = [{label:'Print',value:'print'}, {label:'Save PDF',value:'pdf'}]
  menu.addEventListener('kc-change', event => {
    document.querySelector('#action').value = event.detail
  })
</script>`,
  breadcrumb: `<kc-breadcrumb id="trail"></kc-breadcrumb>
<script type="module">
  document.querySelector('#trail').items = [
    {label:'Workshops', href:'/workshops'}, {label:'Weaving'}
  ]
</script>`,
  icon: `<kc-icon name="wau"></kc-icon>`,

  buttons: `<kc-button icon="edit">Rename</kc-button>
<kc-icon-button icon="heart" label="Favorite"></kc-icon-button>`,

  controls: `<kc-switch id="alerts" checked label="Wind alerts"></kc-switch>
<kc-checkbox label="Weekly forecast"></kc-checkbox>
<output id="status">Alerts on</output>

<script type="module">
  const status = document.querySelector('#status')
  document.querySelector('#alerts').addEventListener('kc-change', event => {
    status.value = event.detail ? 'Alerts on' : 'Alerts off'
  })
</script>`,

  status: `<kc-badge tone="good" dot>Ready</kc-badge>
<kc-progress label="Checklist" value="65"></kc-progress>
<kc-spinner label="Updating"></kc-spinner>`,

  text: `<kc-text-field type="email" label="Email" icon="mail"></kc-text-field>
<kc-textarea label="Notes" rows="2"></kc-textarea>`,

  choice: `<kc-select id="place" label="Meet at" value="north"></kc-select>
<kc-radio-group id="route" label="Route" value="short"></kc-radio-group>

<script type="module">
  document.querySelector('#place').options = [
    { value: 'north', label: 'Batu Ferringhi' },
    { value: 'cape', label: 'Kuala Besut' },
  ]
  document.querySelector('#route').options = [
    { value: 'short', label: 'Shore path' },
    { value: 'long', label: 'Clifftop trail' },
  ]
</script>`,

  divider: `<kc-divider motif="ketupat"></kc-divider>`,

  card: `<kc-card raised>
  <strong slot="header">Saturday crew</strong>
  <kc-avatar name="Ali Chen"></kc-avatar>
  <kc-avatar name="Lena Woo" tone="good"></kc-avatar>
  <kc-avatar name="Joel Khoo" tone="caution"></kc-avatar>
  <kc-badge slot="footer" tone="brand">3 members</kc-badge>
</kc-card>`,

  alert: `<kc-alert id="saved" tone="good" title="Saved" dismissible>
  Your route is available offline.
</kc-alert>

<script type="module">
  const message = document.querySelector('#saved')
  message.addEventListener('kc-dismiss', () => message.remove())
</script>`,

  dialog: `<kc-button id="rename">Rename</kc-button>
<kc-dialog id="editor" title="Rename location">
  <kc-text-field label="Location" value="Teluk Bahang"></kc-text-field>
  <kc-button id="done" slot="footer">Done</kc-button>
</kc-dialog>

<script type="module">
  const editor = document.querySelector('#editor')
  document.querySelector('#rename').onclick = () => { editor.open = true }
  document.querySelector('#done').onclick = () => { editor.open = false }
</script>`,

  tabs: `<kc-tabs id="conditions" label="Conditions" value="wind">
  <span slot="wind">12 km/h from the east.</span>
  <span slot="sky">Clear until 5 pm.</span>
</kc-tabs>

<script type="module">
  document.querySelector('#conditions').items = [
    { value: 'wind', label: 'Wind' },
    { value: 'sky', label: 'Sky' },
  ]
</script>`,

  accordion: `<kc-accordion id="meeting">
  <span slot="where">Teluk Bahang, by the entrance.</span>
  <span slot="when">Saturday at 3 pm.</span>
</kc-accordion>

<script type="module">
  document.querySelector('#meeting').items = [
    { value: 'where', label: 'Where do we start?' },
    { value: 'when', label: 'When do we meet?' },
  ]
</script>`,

  table: `<kc-data-table id="wind" caption="Wind report"></kc-data-table>

<script type="module">
  const table = document.querySelector('#wind')
  table.columns = [
    { key: 'name', label: 'Location', sortable: true },
    { key: 'wind', label: 'Wind (km/h)', sortable: true, align: 'end' },
  ]
  table.rows = [
    { id: 1, name: 'Teluk Bahang', wind: 18 },
    { id: 2, name: 'Pantai Cahaya Bulan', wind: 12 },
  ]
</script>`,

  pagination: `<kc-pagination value="1" pages="4"></kc-pagination>`,
}
