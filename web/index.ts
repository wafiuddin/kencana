import { KcButton, KcIcon, KcIconButton, KcSpinner } from './actions.js'
import { KcBadge, KcCard, KcProgress, KcAvatar, KcAlert, KcDialog } from './content.js'
import { KcTheme } from './theme.js'
import { KcCheckbox, KcRadioGroup, KcSelect, KcSwitch, KcTextarea, KcTextField } from './forms.js'
import { KcTabs, KcAccordion, KcPagination } from './navigation.js'
import { KcDataTable } from './table.js'

export * from '../composables/generated/tokens.js'
export { icons, type IconName } from '../utils/icons.js'
export type { KcOption } from '../types/forms.js'
export type * from '../types/navigation.js'
export type * from '../types/table.js'
export type { Size, Tone, ButtonVariant } from '../types/appearance.js'

const definitions = {
  'kc-theme': KcTheme,
  'kc-icon': KcIcon,
  'kc-button': KcButton,
  'kc-icon-button': KcIconButton,
  'kc-spinner': KcSpinner,
  'kc-card': KcCard,
  'kc-badge': KcBadge,
  'kc-avatar': KcAvatar,
  'kc-progress': KcProgress,
  'kc-alert': KcAlert,
  'kc-dialog': KcDialog,
  'kc-text-field': KcTextField,
  'kc-textarea': KcTextarea,
  'kc-select': KcSelect,
  'kc-radio-group': KcRadioGroup,
  'kc-switch': KcSwitch,
  'kc-checkbox': KcCheckbox,
  'kc-accordion': KcAccordion,
  'kc-tabs': KcTabs,
  'kc-pagination': KcPagination,
  'kc-data-table': KcDataTable,
}

export type KencanaTag = keyof typeof definitions
export type KencanaElements = { [Tag in KencanaTag]: InstanceType<(typeof definitions)[Tag]> }
declare global {
  // The DOM combines this augmentation with the built-in element types.
  // eslint-disable-next-line @typescript-eslint/no-empty-object-type
  interface HTMLElementTagNameMap extends KencanaElements {}
}

export const tagNames: readonly KencanaTag[] = Object.freeze(
  Object.keys(definitions) as KencanaTag[],
)

/** Call once in a browser entry point. Importing in Node doesn't register elements. */
export function defineKencana(): void {
  const registry = globalThis.customElements
  if (!registry) return
  for (const tag of tagNames) {
    if (!registry.get(tag)) registry.define(tag, definitions[tag])
  }
}
