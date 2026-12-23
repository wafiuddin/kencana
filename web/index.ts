import { KcSlider, KcRating, KcTransferList, KcToggleButton, KcButtonGroup } from './choices.js'
import {
  KcAppBar,
  KcBottomNavigation,
  KcLink,
  KcFab,
  KcSpeedDial,
  KcPopover,
  KcMenubar,
  KcBackdrop,
} from './wayfinding.js'
import {
  KcChip,
  KcList,
  KcTypography,
  KcTimeline,
  KcTreeView,
  KcBarChart,
  KcAvatarGroup,
  KcCircularProgress,
} from './display.js'
import { KcBox, KcPaper, KcContainer, KcStack, KcGrid, KcMasonry, KcImageList } from './layout.js'
import { KcButton, KcIcon, KcIconButton, KcSpinner } from './actions.js'
import { KcBadge, KcCard, KcProgress, KcAvatar, KcAlert, KcDialog } from './content.js'
import { KcDivider } from './divider.js'
import { KcTheme } from './theme.js'
import { KcDateRange } from './date-range.js'
import {
  KcCheckbox,
  KcMultiSelect,
  KcNumberField,
  KcRadioGroup,
  KcSelect,
  KcSwitch,
  KcTextarea,
  KcTextField,
  KcDatePicker,
  KcTimePicker,
  KcFileUpload,
  KcAutocomplete,
} from './forms.js'
import { KcTabs, KcAccordion, KcPagination, KcStepper } from './navigation.js'
import { KcDataTable } from './table.js'
import { KcBreadcrumb, KcDropdown, KcTooltip, KcSkeleton, KcDrawer, KcToast } from './overlays.js'

export * from '../composables/generated/tokens.js'
export { icons, type IconName } from '../utils/icons.js'
export type { KcOption } from '../types/forms.js'
export type * from '../types/navigation.js'
export type * from '../types/table.js'
export type { Size, Tone, ButtonVariant } from '../types/appearance.js'

export type * from '../types/display.js'
export type * from '../types/wayfinding.js'

const definitions = {
  'kc-slider': KcSlider,
  'kc-rating': KcRating,
  'kc-transfer-list': KcTransferList,
  'kc-toggle-button': KcToggleButton,
  'kc-button-group': KcButtonGroup,
  'kc-app-bar': KcAppBar,
  'kc-bottom-navigation': KcBottomNavigation,
  'kc-link': KcLink,
  'kc-fab': KcFab,
  'kc-speed-dial': KcSpeedDial,
  'kc-popover': KcPopover,
  'kc-menubar': KcMenubar,
  'kc-backdrop': KcBackdrop,
  'kc-chip': KcChip,
  'kc-list': KcList,
  'kc-typography': KcTypography,
  'kc-timeline': KcTimeline,
  'kc-tree-view': KcTreeView,
  'kc-bar-chart': KcBarChart,
  'kc-avatar-group': KcAvatarGroup,
  'kc-circular-progress': KcCircularProgress,
  'kc-box': KcBox,
  'kc-paper': KcPaper,
  'kc-container': KcContainer,
  'kc-stack': KcStack,
  'kc-grid': KcGrid,
  'kc-masonry': KcMasonry,
  'kc-image-list': KcImageList,
  'kc-multi-select': KcMultiSelect,
  'kc-number-field': KcNumberField,
  'kc-date-range': KcDateRange,
  'kc-stepper': KcStepper,
  'kc-autocomplete': KcAutocomplete,
  'kc-file-upload': KcFileUpload,
  'kc-date-picker': KcDatePicker,
  'kc-time-picker': KcTimePicker,
  'kc-toast': KcToast,
  'kc-drawer': KcDrawer,
  'kc-skeleton': KcSkeleton,
  'kc-tooltip': KcTooltip,
  'kc-dropdown': KcDropdown,
  'kc-breadcrumb': KcBreadcrumb,
  'kc-theme': KcTheme,
  'kc-icon': KcIcon,
  'kc-button': KcButton,
  'kc-icon-button': KcIconButton,
  'kc-spinner': KcSpinner,
  'kc-card': KcCard,
  'kc-divider': KcDivider,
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

function names() {
  return Object.freeze(Object.keys(definitions) as KencanaTag[])
}
export const tagNames: readonly KencanaTag[] = /* @__PURE__ */ names()

function register<T extends KencanaTag>(tag: T, element: (typeof definitions)[T]) {
  const registry = globalThis.customElements
  if (registry && !registry.get(tag)) registry.define(tag, element)
}

/** Call once in a browser entry point. Importing in Node doesn't register elements. */
export function defineKencana(): void {
  for (const tag of tagNames) register(tag, definitions[tag])
}

// Direct class references let ESM bundlers discard the rest of the catalogue.
export const defineTheme = () => register('kc-theme', KcTheme)
export const defineIcon = () => register('kc-icon', KcIcon)
export const defineButton = () => register('kc-button', KcButton)
export const defineIconButton = () => register('kc-icon-button', KcIconButton)
export const defineSpinner = () => register('kc-spinner', KcSpinner)
export const defineDivider = () => register('kc-divider', KcDivider)
export const defineCard = () => register('kc-card', KcCard)
export const defineBadge = () => register('kc-badge', KcBadge)
export const defineAvatar = () => register('kc-avatar', KcAvatar)
export const defineProgress = () => register('kc-progress', KcProgress)
export const defineAlert = () => register('kc-alert', KcAlert)
export const defineDialog = () => register('kc-dialog', KcDialog)
export const defineTextField = () => register('kc-text-field', KcTextField)
export const defineTextarea = () => register('kc-textarea', KcTextarea)
export const defineSelect = () => register('kc-select', KcSelect)
export const defineRadioGroup = () => register('kc-radio-group', KcRadioGroup)
export const defineSwitch = () => register('kc-switch', KcSwitch)
export const defineCheckbox = () => register('kc-checkbox', KcCheckbox)
export const defineAccordion = () => register('kc-accordion', KcAccordion)
export const defineTabs = () => register('kc-tabs', KcTabs)
export const definePagination = () => register('kc-pagination', KcPagination)
export const defineDataTable = () => register('kc-data-table', KcDataTable)
export const defineBreadcrumb = () => register('kc-breadcrumb', KcBreadcrumb)
export const defineDropdown = () => register('kc-dropdown', KcDropdown)
export const defineTooltip = () => register('kc-tooltip', KcTooltip)
export const defineSkeleton = () => register('kc-skeleton', KcSkeleton)
export const defineDrawer = () => register('kc-drawer', KcDrawer)
export const defineToast = () => register('kc-toast', KcToast)
export const defineDatePicker = () => register('kc-date-picker', KcDatePicker)
export const defineTimePicker = () => register('kc-time-picker', KcTimePicker)
export const defineDateRange = () => register('kc-date-range', KcDateRange)
export const defineMultiSelect = () => register('kc-multi-select', KcMultiSelect)
export const defineNumberField = () => register('kc-number-field', KcNumberField)
export const defineFileUpload = () => register('kc-file-upload', KcFileUpload)
export const defineAutocomplete = () => register('kc-autocomplete', KcAutocomplete)
export const defineStepper = () => register('kc-stepper', KcStepper)
export const defineSlider = () => register('kc-slider', KcSlider)
export const defineRating = () => register('kc-rating', KcRating)
export const defineTransferList = () => register('kc-transfer-list', KcTransferList)
export const defineToggleButton = () => register('kc-toggle-button', KcToggleButton)
export const defineButtonGroup = () => register('kc-button-group', KcButtonGroup)
export const defineAppBar = () => register('kc-app-bar', KcAppBar)
export const defineBottomNavigation = () => register('kc-bottom-navigation', KcBottomNavigation)
export const defineLink = () => register('kc-link', KcLink)
export const defineFab = () => register('kc-fab', KcFab)
export const defineSpeedDial = () => register('kc-speed-dial', KcSpeedDial)
export const definePopover = () => register('kc-popover', KcPopover)
export const defineMenubar = () => register('kc-menubar', KcMenubar)
export const defineBackdrop = () => register('kc-backdrop', KcBackdrop)
export const defineChip = () => register('kc-chip', KcChip)
export const defineList = () => register('kc-list', KcList)
export const defineTypography = () => register('kc-typography', KcTypography)
export const defineTimeline = () => register('kc-timeline', KcTimeline)
export const defineTreeView = () => register('kc-tree-view', KcTreeView)
export const defineBarChart = () => register('kc-bar-chart', KcBarChart)
export const defineAvatarGroup = () => register('kc-avatar-group', KcAvatarGroup)
export const defineCircularProgress = () => register('kc-circular-progress', KcCircularProgress)
export const defineBox = () => register('kc-box', KcBox)
export const definePaper = () => register('kc-paper', KcPaper)
export const defineContainer = () => register('kc-container', KcContainer)
export const defineStack = () => register('kc-stack', KcStack)
export const defineGrid = () => register('kc-grid', KcGrid)
export const defineMasonry = () => register('kc-masonry', KcMasonry)
export const defineImageList = () => register('kc-image-list', KcImageList)
