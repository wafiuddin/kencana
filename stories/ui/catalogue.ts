import type { KencanaTag as CoreTag } from '../../web/index'
import type { KencanaPlusTag } from '../../web/plus'
export type KencanaTag = CoreTag | KencanaPlusTag
import { webExamples as code } from './webExamples'
import { collectionExamples, type Family, type CollectionTag } from './collectionExamples'

function entry(family: Family, title: string, html: string, purpose: string, guide: string) {
  return { family, title, html, purpose, guide }
}

export const catalogue = {
  'kc-button': entry(
    'Actions',
    'Button',
    code.buttons,
    'Give a primary action the strongest emphasis.',
    'Use a verb for the label. Choose secondary for a companion action, ghost for quiet actions or danger for destructive ones. Set type="submit" inside a form.',
  ),
  'kc-icon-button': entry(
    'Actions',
    'Icon button',
    '<kc-icon-button icon="heart" label="Favourite"></kc-icon-button>',
    'Save room for a familiar action.',
    'Pair a recognisable icon with a clear label. Use a toggle button when you need a persistent pressed state.',
  ),
  'kc-dropdown': entry(
    'Actions',
    'Dropdown',
    code.dropdown,
    'Keep secondary actions in a short menu.',
    'Assign .items to an array of labels and values. Use the arrows to browse, Enter to activate or Escape to return. Read the command from kc-change.',
  ),
  'kc-switch': entry(
    'Forms',
    'Switch',
    code.controls,
    'Apply an on or off setting immediately.',
    'Set checked for the initial state. The kc-change event carries a boolean. Give the setting a stable label that still makes sense when off.',
  ),
  'kc-checkbox': entry(
    'Forms',
    'Checkbox',
    '<kc-checkbox label="Weekly forecast" name="forecast"></kc-checkbox>',
    'Let people opt in to independent choices.',
    'Use required for a mandatory agreement. A checked box contributes its value under name during form submission.',
  ),
  'kc-text-field': entry(
    'Forms',
    'Text field',
    code.text,
    'Collect a short answer on one line.',
    'Use type for email or password, hint for guidance and error for a correction. kc-change carries the current string.',
  ),
  'kc-textarea': entry(
    'Forms',
    'Textarea',
    '<kc-textarea label="Notes" rows="2" placeholder="What should we bring?"></kc-textarea>',
    'Leave room for a longer note.',
    'Choose rows for the starting height and maxlength for a character limit. Read the text through .value.',
  ),
  'kc-select': entry(
    'Forms',
    'Select',
    code.choice,
    'Choose one value from a named list.',
    'Set .options to label and value pairs. Use placeholder for a prompt before selection. A disabled option stays visible.',
  ),
  'kc-radio-group': entry(
    'Forms',
    'Radio group',
    code.choice,
    'Show mutually exclusive options side by side.',
    'Use a single label for the prompt. Set .options to unique values. Arrow keys move the selection and kc-change reports the new value.',
  ),
  'kc-autocomplete': entry(
    'Forms',
    'Autocomplete',
    code.autocomplete,
    'Suggest matches while allowing free text.',
    'Assign .options as the suggestions change. Use the arrow keys and Enter to accept a match. Use a select when entry must match the list.',
  ),
  'kc-multi-select': entry(
    'Forms',
    'Multi-select',
    code.multiSelect,
    'Search a long list and keep several choices.',
    'Supply .options and .defaultValue as arrays. Backspace removes the last choice from an empty search. Read FormData.getAll(name) for the submitted values.',
  ),
  'kc-number-field': entry(
    'Forms',
    'Number field',
    code.numberField,
    'Enter a precise quantity or adjust it in steps.',
    'Set min, max and step to define a valid quantity. Use the string .value to distinguish an empty field from zero.',
  ),
  'kc-date-picker': entry(
    'Forms',
    'Date picker',
    code.datePicker,
    'Choose a day from a calendar or type the date.',
    'Select the month heading to jump across years. Set min and max using YYYY-MM-DD. Only choosing a day commits the new date.',
  ),
  'kc-date-range': entry(
    'Forms',
    'Date range',
    code.dateRange,
    'Choose a start and end day together.',
    'Give each endpoint a form name. The end date may equal the start date. Read start and end from the kc-change detail.',
  ),
  'kc-time-picker': entry(
    'Forms',
    'Time picker',
    code.timePicker,
    'Choose a local time within a booking window.',
    'Use HH:mm for value, min and max. Set minute-step from 1 to 60. Set time applies the draft and Escape discards it.',
  ),
  'kc-file-upload': entry(
    'Forms',
    'File upload',
    code.fileUpload,
    'Choose local files to send with a form.',
    'Use accept to suggest file types and multiple to allow several files. Read .files and use .clear() to reset the selection.',
  ),
  'kc-card': entry(
    'Content',
    'Card',
    code.card,
    'Group a title, related content and actions.',
    'Place the title in the header slot and actions in the footer. Add raised for emphasis.',
  ),
  'kc-avatar': entry(
    'Content',
    'Avatar',
    '<kc-avatar name="Maya Noor"></kc-avatar>',
    'Identify someone with a photo or initials.',
    'Provide a full name. Add src to load an image. Use decorative when the name already appears beside it.',
  ),
  'kc-badge': entry(
    'Content',
    'Badge',
    '<kc-badge dot tone="good">Ready</kc-badge>',
    'Mark a status with a short label.',
    'Choose a tone and add dot for a diamond marker. Always include words that explain the status.',
  ),
  'kc-icon': entry(
    'Content',
    'Icon',
    code.icon,
    'Add an outline glyph or a local craft motif.',
    'Set name to an icon key and size in pixels. Supply a label for meaningful icons and omit it for decoration.',
  ),
  'kc-divider': entry(
    'Content',
    'Divider',
    code.divider,
    'Separate sections with a fine line and optional motif.',
    'Use motif to place an icon on the line. Add decorative when the separator has no semantic meaning.',
  ),
  'kc-tooltip': entry(
    'Content',
    'Tooltip',
    code.tooltip,
    'Explain a short term on hover or focus.',
    'Keep the explanation in label and the trigger text inside. Escape dismisses the hint. For interactive content use a popover.',
  ),
  'kc-theme': entry(
    'Content',
    'Theme',
    '<kc-theme theme="nila"><kc-box padding="md"><kc-button icon="bunga">Nila</kc-button></kc-box></kc-theme>',
    'Give part of a page its own palette.',
    'Set theme or mode on the boundary. Missing settings inherit from the surrounding theme. Use suria and purnama for light and dark modes.',
  ),
  'kc-alert': entry(
    'Feedback',
    'Alert',
    code.alert,
    'Explain an outcome beside the affected content.',
    'Use a visible title and a tone. Handle kc-dismiss when dismissible. Reserve urgent announcements for time-sensitive messages.',
  ),
  'kc-progress': entry(
    'Feedback',
    'Progress',
    code.status,
    'Track the percentage of work completed.',
    'Provide a label and update .value between 0 and 100. Use a spinner when the total is unknown.',
  ),
  'kc-spinner': entry(
    'Feedback',
    'Spinner',
    '<kc-spinner size="36" label="Updating"></kc-spinner>',
    'Signal a brief wait with a rotating blossom.',
    'Supply a status label when this is the only loading message. Omit it beside equivalent visible text.',
  ),
  'kc-skeleton': entry(
    'Feedback',
    'Skeleton',
    code.skeleton,
    'Reserve space while content arrives.',
    'Set lines from 1 to 12 and supply a loading label. The sheen follows the motion preference. Replace the placeholder when content is ready.',
  ),
  'kc-dialog': entry(
    'Feedback',
    'Dialog',
    code.dialog,
    'Ask for a focused decision before returning to a page.',
    'Provide a title. Call .showModal() or set .open. Listen for kc-close and keep the opener available for focus to return.',
  ),
  'kc-toast': entry(
    'Feedback',
    'Toast',
    code.toast,
    'Confirm a recent action without interrupting work.',
    'Set .open to show a persistent message. Listen for kc-dismiss to update application state.',
  ),
  'kc-accordion': entry(
    'Navigation',
    'Accordion',
    code.accordion,
    'Reveal answers under their own headings.',
    'Use each item value as a slot name. Set heading-level to match the surrounding outline.',
  ),
  'kc-tabs': entry(
    'Navigation',
    'Tabs',
    code.tabs,
    'Show one of several related panels.',
    'Set .items and give every panel a slot matching its item value. Arrow keys switch panels.',
  ),
  'kc-breadcrumb': entry(
    'Navigation',
    'Breadcrumb',
    code.breadcrumb,
    'Show a path back to parent pages.',
    'Provide label and href for ancestors. The last item marks the current page.',
  ),
  'kc-drawer': entry(
    'Navigation',
    'Drawer',
    code.drawer,
    'Review secondary details in a side panel.',
    'Set side to start or end. Use .showModal() to open and kc-close to follow dismissal. Escape returns to the opener.',
  ),
  'kc-stepper': entry(
    'Navigation',
    'Stepper',
    code.stepper,
    'Guide someone through a short sequence.',
    'Assign .items with unique values and matching slots. Disable unavailable steps and listen for kc-change.',
  ),
  'kc-pagination': entry(
    'Widgets',
    'Pagination',
    code.pagination,
    'Move through a paged collection.',
    'Set pages to the total number of pages. The value and kc-change detail are one-based page numbers.',
  ),
  'kc-data-table': entry(
    'Widgets',
    'Data table',
    code.advancedTable,
    'Sort, filter and select rows with stable IDs.',
    'Set .columns and .rows on the element. Mark sortable columns individually. Read selected IDs from kc-selection and the sort state from kc-change.',
  ),
  ...collectionExamples,
} satisfies Record<KencanaTag, ReturnType<typeof entry>>
export const tags = Object.keys(catalogue) as KencanaTag[]
export const isNewSample = (tag: KencanaTag): tag is CollectionTag =>
  Object.hasOwn(collectionExamples, tag)
export function tagFromHash(hash: string) {
  const tag = hash.replace(/^#components\//, '')
  return tags.find((key) => key === tag)
}
export const labelFor = (tag: KencanaTag) => catalogue[tag].title
export const families = [
  'All',
  'Actions',
  'Forms',
  'Content',
  'Feedback',
  'Navigation',
  'Widgets',
  'Layout',
  'Charts',
  'Chat',
] as const
export function matchTag(tag: KencanaTag, query: string) {
  const item = catalogue[tag]
  const words = [tag, item.title, item.purpose, item.family].join(' ').toLowerCase()
  return query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .every((word) => words.includes(word))
}
