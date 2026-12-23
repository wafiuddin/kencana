// Each fragment can go in an HTML page after the registration step in Get started.
export const webExamples = {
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
