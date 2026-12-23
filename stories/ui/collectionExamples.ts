import type { KencanaTag } from '../../web/index'
import type { KencanaPlusTag } from '../../web/plus'
import { chartExamples } from './chartExamples'
import { chatExamples } from './chatExamples'
import { toolExamples } from './toolExamples'
import { icons } from '../../utils/icons'

export type Family =
  | 'Actions'
  | 'Forms'
  | 'Content'
  | 'Navigation'
  | 'Feedback'
  | 'Widgets'
  | 'Layout'
  | 'Charts'
  | 'Chat'

export interface Example {
  family: Family
  title: string
  purpose: string
  guide: string
  html: string
  alternative: [name: string, html: string]
  properties?: Record<string, unknown>
  alternativeProperties?: Record<string, unknown>
  event?: 'kc-send' | 'click' | 'kc-change' | 'kc-remove'
}

const people = `<kc-avatar name="Maya Noor"></kc-avatar>
  <kc-avatar name="Ravi Kumar" tone="caution"></kc-avatar>
  <kc-avatar name="Mei Yi" tone="good"></kc-avatar>
  <kc-avatar name="Zain Musa" tone="neutral"></kc-avatar>`
const commands = [
  { label: 'Edit', value: 'edit', icon: 'edit' },
  { label: 'Copy', value: 'copy', icon: 'copy' },
  { label: 'Share', value: 'share', icon: 'send' },
]
const tiles = ['Batik', 'Anyaman', 'Songket', 'Tekat']
  .map((name, i) => `<kc-box padding="sm" surface="${i % 3 ? 'soft' : 'tint'}">${name}</kc-box>`)
  .join('\n  ')
const notes = [
  'Carve the block.',
  'Dip the block in warm wax. Test one print on a scrap.',
  'Stamp the cotton.',
  'Let the fabric dry before the next colour.',
]
  .map((text) => `<kc-paper padding="sm">${text}</kc-paper>`)
  .join('\n  ')
// Inline illustrations keep the copied gallery usable in an offline project.
const cloth = (['wau', 'songket', 'perahu'] as const)
  .map(
    (name, i) =>
      `<svg viewBox="-8 -8 40 40" role="img" aria-label="${name}" style="background:var(--kc-${['brand', 'tint', 'soft'][i]})">
    <path fill="none" stroke="var(--kc-${['on-brand', 'brand', 'gold-ink'][i]})" stroke-width="1.4" stroke-linejoin="round" d="${icons[name]}"/>
  </svg>`,
  )
  .join('\n  ')

export const collectionExamples = {
  'kc-button-group': {
    family: 'Actions',
    title: 'Button group',
    purpose: 'Keep related actions together under one accessible name.',
    guide:
      'Give the group a label and each child its own action. Use vertical for a narrow tool strip.',
    html: `<kc-button-group label="Drawing tools">
  <kc-toggle-button label="Grid" icon="grid" checked></kc-toggle-button>
  <kc-toggle-button label="Layers" icon="layers"></kc-toggle-button>
</kc-button-group>`,
    alternative: [
      'Vertical',
      `<kc-button-group label="Drawing tools" vertical>
  <kc-toggle-button label="Grid" icon="grid"></kc-toggle-button>
  <kc-toggle-button label="Layers" icon="layers" checked></kc-toggle-button>
</kc-button-group>`,
    ],
  },
  'kc-toggle-button': {
    family: 'Actions',
    title: 'Toggle button',
    purpose: 'Turn an action on or off while keeping its label steady.',
    guide:
      'Use checked for the starting state. Listen for a boolean kc-change detail. Only pressed buttons contribute their value to FormData.',
    html: '<kc-toggle-button label="Bookmark" name="saved" icon="bookmark"></kc-toggle-button>',
    alternative: [
      'Pressed',
      '<kc-toggle-button label="Favourite" icon="heart" checked></kc-toggle-button>',
    ],
  },
  'kc-fab': {
    family: 'Actions',
    title: 'Floating action button',
    purpose: 'Highlight a single primary action with a raised, petal-shaped button.',
    guide:
      'Give the icon a label. Position the button in the app layout so it never covers text or controls. It accepts the same type, disabled and loading attributes as a button.',
    html: '<kc-fab icon="plus" label="Add sketch"></kc-fab>',
    alternative: [
      'Edit',
      '<kc-fab icon="edit" label="Edit sketch" variant="secondary"></kc-fab>',
    ],
    event: 'click',
  },
  'kc-speed-dial': {
    family: 'Actions',
    title: 'Speed dial',
    purpose: 'Tuck a short menu of frequent actions behind one icon.',
    guide:
      'Set .items to commands with a label, value and optional icon. Press an arrow key to browse. Escape returns to the trigger. kc-change carries the chosen value.',
    html: '<kc-speed-dial label="Sketch actions"></kc-speed-dial>',
    alternative: [
      'More icon',
      '<kc-speed-dial icon="more" label="More actions"></kc-speed-dial>',
    ],
    properties: { items: commands },
    event: 'kc-change',
  },
  'kc-rating': {
    family: 'Forms',
    title: 'Rating',
    purpose: 'Collect a score with a row of songket motifs.',
    guide:
      'Choose a max from 1 to 10. Arrow keys change the score. The clear button returns an empty string and removes the form entry. Listen for kc-change to read the score as a string.',
    html: '<kc-rating label="Rate the workshop" name="score" value="4"></kc-rating>',
    alternative: [
      'Three points',
      '<kc-rating label="Difficulty" max="3" name="difficulty" required></kc-rating>',
    ],
  },
  'kc-slider': {
    family: 'Forms',
    title: 'Slider',
    purpose: 'Adjust a quantity along a scale with immediate feedback.',
    guide:
      'Set min, max and step to control the range. Arrow keys move by one step. The unit appears beside the reading. The form value and kc-change detail contain only the number as a string.',
    html: '<kc-slider label="Weave density" name="density" min="10" max="100" step="5" value="65" unit="%"></kc-slider>',
    alternative: [
      'Fine steps',
      '<kc-slider label="Nib width" name="width" min="0.5" max="5" step="0.5" value="1.5" unit=" mm"></kc-slider>',
    ],
  },
  'kc-transfer-list': {
    family: 'Forms',
    title: 'Transfer list',
    purpose: 'Choose a batch of items and move them between two visible lists.',
    guide:
      'Check items, then press Add or Remove to commit. Set .options and .defaultValue before editing. Read .value or kc-change for the selected IDs and FormData.getAll(name) for the submitted entries.',
    html: '<kc-transfer-list label="Workshop kit" name="tools"></kc-transfer-list>',
    alternative: [
      'Custom labels',
      '<kc-transfer-list label="Workshop kit" name="tools" available-label="Shelf" selected-label="Bag" add-label="Pack" remove-label="Unpack"></kc-transfer-list>',
    ],
    properties: {
      options: [
        { label: 'Brush', value: 'brush' },
        { label: 'Wax', value: 'wax' },
        { label: 'Cotton', value: 'cotton' },
        { label: 'Dye', value: 'dye', disabled: true },
      ],
      defaultValue: ['cotton'],
    },
  },
  'kc-app-bar': {
    family: 'Navigation',
    title: 'App bar',
    purpose: 'Anchor a workspace with a title and a few actions.',
    guide:
      'Put the title in the default slot. Use start for an identity or menu and actions for labelled controls. The bar stays in normal document flow.',
    html: `<kc-app-bar>
  <kc-icon slot="start" name="wau"></kc-icon>
  Rumah Seni
  <kc-toggle-button slot="actions" label="Save" icon="bookmark"></kc-toggle-button>
</kc-app-bar>`,
    alternative: ['Title only', '<kc-app-bar>Studio calendar</kc-app-bar>'],
  },
  'kc-bottom-navigation': {
    family: 'Navigation',
    title: 'Bottom navigation',
    purpose: 'Switch between the main views of a small screen.',
    guide:
      'Assign .items with short labels and icons. The current .value follows the selected view. Use kc-change to display that view and keep any application route in sync.',
    html: '<kc-bottom-navigation label="Studio views" value="home"></kc-bottom-navigation>',
    alternative: [
      'Saved view',
      '<kc-bottom-navigation label="Studio views" value="saved"></kc-bottom-navigation>',
    ],
    properties: {
      items: [
        { label: 'Home', value: 'home', icon: 'home' },
        { label: 'Visits', value: 'visits', icon: 'calendar' },
        { label: 'Saved', value: 'saved', icon: 'bookmark' },
      ],
    },
    event: 'kc-change',
  },
  'kc-menubar': {
    family: 'Navigation',
    title: 'Menubar',
    purpose: 'Offer a series of commands with one tab stop.',
    guide:
      'Set .items with a unique value for each command. Use Left, Right, Home or End to move between enabled commands. Enter or Space sends kc-change.',
    html: '<kc-menubar label="Sketch tools"></kc-menubar>',
    alternative: ['Text only', '<kc-menubar label="Sketch tools"></kc-menubar>'],
    properties: { items: commands },
    event: 'kc-change',
  },
  'kc-link': {
    family: 'Navigation',
    title: 'Link',
    purpose: 'Take readers to a named destination with a native link.',
    guide:
      'Use descriptive link text and a valid href. Let people know when target="_blank" opens another tab.',
    html: '<kc-link href="#themes">Browse the themes</kc-link>',
    alternative: [
      'New tab',
      '<kc-link href="https://wafiuddin.github.io/kencana/" target="_blank">Visit Kencana in a new tab</kc-link>',
    ],
  },
  'kc-popover': {
    family: 'Feedback',
    title: 'Popover',
    purpose: 'Reveal extra information beside the control that opened it.',
    guide:
      'Give the trigger a label and place short content inside. Use Tab for controls in the panel and Escape to return to the trigger.',
    html: '<kc-popover label="Opening hours">Tuesday to Sunday, 9 am to 5 pm.</kc-popover>',
    alternative: [
      'With action',
      '<kc-popover label="Workshop kit">Cotton and wax are included. <kc-toggle-button label="Bring a brush"></kc-toggle-button></kc-popover>',
    ],
  },
  'kc-backdrop': {
    family: 'Feedback',
    title: 'Backdrop',
    purpose:
      'Pause interaction with one busy region while keeping the rest of the page available.',
    guide:
      'Toggle .open while work is pending. Supply a short status label. Keep any cancel control outside the covered region.',
    html: '<kc-backdrop label="Preparing proof" open><kc-paper>Block print proof<br>Edition of 20</kc-paper></kc-backdrop>',
    alternative: [
      'Ready',
      '<kc-backdrop label="Preparing proof"><kc-paper>Block print proof<br>Edition of 20</kc-paper></kc-backdrop>',
    ],
  },
  'kc-circular-progress': {
    family: 'Feedback',
    title: 'Circular progress',
    purpose: 'Show completion in a compact ring.',
    guide:
      'Set value from 0 to 100. Keep a useful label when hiding the percentage with hide-value. Use indeterminate while the duration is unknown.',
    html: '<kc-circular-progress label="Drying" value="72"></kc-circular-progress>',
    alternative: [
      'Indeterminate',
      '<kc-circular-progress label="Mixing dye" indeterminate></kc-circular-progress>',
    ],
  },
  'kc-chip': {
    family: 'Content',
    title: 'Chip',
    purpose: 'Show a compact tag or a removable filter.',
    guide:
      'Use removable and a specific remove-label for a filter. Handle kc-remove in your application to update the results and remove the chip. Delete also works on the remove button.',
    html: '<kc-chip icon="bunga" removable remove-label="Remove Batik">Batik</kc-chip>',
    alternative: ['Read only', '<kc-chip tone="caution" icon="padi">Paddy husk</kc-chip>'],
    event: 'kc-remove',
  },
  'kc-avatar-group': {
    family: 'Content',
    title: 'Avatar group',
    purpose: 'Show who is involved and count additional people.',
    guide:
      'Place named kc-avatar elements in reading order. Set max to limit the visible avatars. The final counter represents the remaining people.',
    html: `<kc-avatar-group label="Makers" max="3">
  ${people}
</kc-avatar-group>`,
    alternative: [
      'Everyone',
      `<kc-avatar-group label="Makers">
  ${people}
</kc-avatar-group>`,
    ],
  },
  'kc-typography': {
    family: 'Content',
    title: 'Typography',
    purpose: 'Set display, title, body and supporting text in Kencana’s typefaces.',
    guide:
      'Choose a variant for appearance and heading-level from 1 to 6 for document structure. Mark Jawi text with its language and direction.',
    html: `<kc-typography variant="overline">Kuala Terengganu</kc-typography>
<kc-typography variant="title" heading-level="3">The art of songket</kc-typography>
<kc-typography>Gold runs through the weave.</kc-typography>`,
    alternative: [
      'Jawi',
      '<kc-typography lang="ms-Arab" dir="rtl" variant="display">کنچان</kc-typography>',
    ],
  },
  'kc-list': {
    family: 'Content',
    title: 'List',
    purpose: 'Line up related entries with optional descriptions and metadata.',
    guide:
      'Give the collection a label. Each object in .items needs a label. Add detail, icon and meta when they help readers scan.',
    html: '<kc-list label="Materials"></kc-list>',
    alternative: ['Labels only', '<kc-list label="Materials"></kc-list>'],
    properties: {
      items: [
        { label: 'Pandan', icon: 'anyaman', detail: 'Split and dried', meta: '12 strips' },
        { label: 'Cotton', icon: 'bunga', detail: 'Unbleached', meta: '2 m' },
        { label: 'Gold thread', icon: 'songket', meta: '1 reel' },
      ],
    },
  },
  'kc-timeline': {
    family: 'Content',
    title: 'Timeline',
    purpose: 'Trace the stages of an order or a day at the studio.',
    guide:
      'Supply .items in chronological order. Give each event a label. Use time and detail for context and set current on the active stage.',
    html: '<kc-timeline label="Print order"></kc-timeline>',
    alternative: ['Without times', '<kc-timeline label="Print order"></kc-timeline>'],
    properties: {
      items: [
        { label: 'Proof approved', time: '09:00' },
        { label: 'Printing', detail: 'Indigo on cotton', time: '10:30', current: true },
        { label: 'Collection', time: '16:00' },
      ],
    },
  },
  'kc-tree-view': {
    family: 'Widgets',
    title: 'Tree view',
    purpose: 'Browse nested collections and select a single item.',
    guide:
      'Give every node a unique value and label. Arrow keys navigate branches. Enter selects. Set .expanded to open branches. Listen to kc-expand for branch IDs and kc-change for the selected ID.',
    html: '<kc-tree-view label="Archive"></kc-tree-view>',
    alternative: ['Collapsed', '<kc-tree-view label="Archive"></kc-tree-view>'],
    properties: {
      items: [
        {
          label: 'Textiles',
          value: 'cloth',
          children: [
            { label: 'Batik', value: 'batik' },
            { label: 'Songket', value: 'songket' },
          ],
        },
        { label: 'Ceramics', value: 'pots', children: [{ label: 'Labu sayong', value: 'labu' }] },
      ],
      expanded: ['cloth'],
    },
  },
  'kc-bar-chart': {
    family: 'Widgets',
    title: 'Bar chart',
    purpose: 'Compare labelled quantities on a shared horizontal scale.',
    guide:
      'Set .items to labels and numeric values. The zero line separates positive and negative amounts. Use unit for the suffix and label for a visible caption.',
    html: '<kc-bar-chart label="Seats booked" unit="seats"></kc-bar-chart>',
    alternative: [
      'Change',
      '<kc-bar-chart label="Change since Monday" tone="good"></kc-bar-chart>',
    ],
    properties: {
      items: [
        { label: 'Batik', value: 18 },
        { label: 'Weaving', value: 12 },
        { label: 'Printing', value: 8 },
      ],
    },
  },
  'kc-box': {
    family: 'Layout',
    title: 'Box',
    purpose: 'Give a small group consistent padding or a quiet wash of colour.',
    guide:
      'Choose soft or tint for the surface. Use none, sm, md or lg for padding. The default is transparent with no padding.',
    html: '<kc-box padding="md" surface="tint">Handwoven in Pahang</kc-box>',
    alternative: ['Soft', '<kc-box padding="sm" surface="soft">Handwoven in Pahang</kc-box>'],
  },
  'kc-paper': {
    family: 'Layout',
    title: 'Paper',
    purpose: 'Set content on a simple sheet with folded corners.',
    guide:
      'Add raised for a shadow and gold double edge. Set padding to none, sm, md or lg or keep the default 1.25rem inset.',
    html: '<kc-paper raised><strong>Edition 08</strong><br>Hand-printed on cotton.</kc-paper>',
    alternative: ['Flat', '<kc-paper padding="sm">Signed by the maker</kc-paper>'],
  },
  'kc-stack': {
    family: 'Layout',
    title: 'Stack',
    purpose: 'Space a sequence of items in one direction.',
    guide:
      'The default is a column. For a row, set direction="row" and add wrap to allow line breaks. Use align for cross-axis alignment and gap for spacing.',
    html: `<kc-stack direction="row" align="center" gap="sm" wrap>
  ${tiles}
</kc-stack>`,
    alternative: [
      'Column',
      `<kc-stack gap="sm">
  ${tiles}
</kc-stack>`,
    ],
  },
  'kc-grid': {
    family: 'Layout',
    title: 'Grid',
    purpose: 'Fit equal-width tiles to the space available.',
    guide:
      'Set columns from 1 to 12 for the upper limit. The default is 3 with a min-width of 160 pixels. Tiles wrap down to one column in narrow containers.',
    html: `<kc-grid columns="2" min-width="90" gap="sm">
  ${tiles}
</kc-grid>`,
    alternative: [
      'Wide cells',
      `<kc-grid columns="4" min-width="145">
  ${tiles}
</kc-grid>`,
    ],
  },
  'kc-container': {
    family: 'Layout',
    title: 'Container',
    purpose: 'Centre a section and keep the line length comfortable.',
    guide:
      'Choose sm, md or lg for maximum widths of 40, 68 or 90rem. Use gutter to change the horizontal inset. The default is md with a 1rem gutter.',
    html: '<kc-container size="sm" gutter="lg"><kc-box surface="soft" padding="md">A short studio note</kc-box></kc-container>',
    alternative: [
      'Flush',
      '<kc-container gutter="none"><kc-box surface="soft" padding="md">A short studio note</kc-box></kc-container>',
    ],
  },
  'kc-image-list': {
    family: 'Layout',
    title: 'Image list',
    purpose: 'Arrange a collection of images in a responsive gallery.',
    guide:
      'Label the group and give each image an alternative. Direct img and svg children support square, landscape, portrait and natural ratios. Grid spacing and column limits apply.',
    html: `<kc-image-list label="Motif studies" columns="3" min-width="58" gap="sm">
  ${cloth}
</kc-image-list>`,
    alternative: [
      'Landscape',
      `<kc-image-list label="Motif studies" ratio="landscape" min-width="58" gap="sm">
  ${cloth}
</kc-image-list>`,
    ],
  },
  'kc-masonry': {
    family: 'Layout',
    title: 'Masonry',
    purpose: 'Balance tiles of different heights across columns.',
    guide:
      'Use columns, min-width in pixels and gap as on a grid. Items flow from top to bottom before the next column. Use a regular grid when readers need row order.',
    html: `<kc-masonry columns="2" min-width="110" gap="sm">
  ${notes}
</kc-masonry>`,
    alternative: [
      'Single column',
      `<kc-masonry columns="1" gap="sm">
  ${notes}
</kc-masonry>`,
    ],
  },
  ...chartExamples,
  ...chatExamples,
  ...toolExamples,
} satisfies Partial<Record<KencanaTag | KencanaPlusTag, Example>>

export function isOptionalTag(tag: KencanaTag | KencanaPlusTag): tag is KencanaPlusTag {
  return (
    Object.hasOwn(chartExamples, tag) ||
    Object.hasOwn(chatExamples, tag) ||
    Object.hasOwn(toolExamples, tag)
  )
}

export function registrationName(tag: KencanaTag | KencanaPlusTag) {
  return (
    'define' +
    tag
      .slice(3)
      .split('-')
      .map((word) => word[0].toUpperCase() + word.slice(1))
      .join('')
  )
}

export type CollectionTag = keyof typeof collectionExamples

export function specimen(tag: CollectionTag, alternate = false) {
  const example: Example = collectionExamples[tag]
  const html = alternate ? example.alternative[1] : example.html
  const properties = { ...example.properties }
  if (alternate) {
    Object.assign(properties, example.alternativeProperties)
    if (tag === 'kc-tree-view') properties.expanded = []
    if (tag === 'kc-menubar')
      properties.items = commands.map(({ label, value }) => ({ label, value }))
    if (tag === 'kc-list')
      properties.items = collectionExamples[tag].properties.items.map(({ label }) => ({ label }))
    if (tag === 'kc-timeline')
      properties.items = collectionExamples[tag].properties.items.map(({ label, current }) => ({
        label,
        current,
      }))
    if (tag === 'kc-bar-chart')
      properties.items = [
        { label: 'Batik', value: 3 },
        { label: 'Weaving', value: -2 },
        { label: 'Printing', value: 1 },
      ]
  }
  const event = alternate && tag === 'kc-chip' ? undefined : example.event
  const setup = Object.entries(properties).map(
    ([key, value]) =>
      '  control.' + key + ' = ' + JSON.stringify(value, null, 2).replaceAll('\n', '\n  '),
  )
  if (event === 'kc-remove')
    setup.push("  control.addEventListener('kc-remove', () => control.remove())")
  else if (tag === 'kc-chat')
    setup.push(`  control.addEventListener('kc-send', event => {
    control.messages = [...control.messages, { author: 'You', text: event.detail, own: true }]
  })`)
  else if (event)
    setup.push(`  control.addEventListener('${event}', event => {
    document.querySelector('#result').value = ${event === 'click' ? "control.getAttribute('label')" : tag === 'kc-reactions' ? 'JSON.stringify(event.detail)' : 'event.detail'}
  })`)
  const registration = registrationName(tag)
  const imports = isOptionalTag(tag)
    ? `  import { ${registration} } from '@kaikid/kencana/plus'
  ${registration}()
`
    : ''
  const code =
    !setup.length && !imports
      ? html
      : `${html}${event && event !== 'kc-remove' && tag !== 'kc-chat' ? '\n<output id="result"></output>' : ''}
<script type="module">
${imports}${setup.length ? `  const control = document.querySelector('${tag}')\n` + setup.join('\n') : ''}
</script>`
  return { html, properties, event, code }
}
