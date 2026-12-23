// The runtime entry is identical to @kaikid/kencana. Only this subpath opts in to JSX.
import type { HTMLAttributes, RefAttributes } from 'react'
import type {
  BarChartItem,
  ListItem,
  TimelineItem,
  TreeItem,
  WayfindingItem,
  BreadcrumbItem,
  ButtonVariant,
  KcColumn,
  KcOption,
  KcRow,
  KcSort,
  KencanaElements,
  KencanaTag,
  Mode,
  NavigationItem,
  Size,
  ThemeName,
  Tone,
} from '../dist/web/index.js'
export * from '../dist/web/index.js'

import type {
  KencanaIconName as IconName,
  ChartItem,
  ChartSeries,
  GraphNode,
  ScatterChartItem,
  ChatMessage,
  PresenceStatus,
  ReactionItem,
  ReactionChange,
  KencanaPlusTag,
  KencanaPlusElements,
} from '../dist/web/plus.js'

type Change<T> = { 'onkc-change'?: (event: CustomEvent<T>) => void }
type Action = {
  disabled?: boolean
  loading?: boolean
  type?: 'button' | 'submit' | 'reset'
  variant?: ButtonVariant
  size?: Size
  icon?: IconName
  label?: string
}
type Field = {
  label: string
  name?: string
  hint?: string
  error?: string
  'error-live'?: 'polite' | 'assertive'
  disabled?: boolean
  required?: boolean
  value?: string
}
type Text = Field &
  Change<string> & {
    placeholder?: string
    readonly?: boolean
    minlength?: number
    maxlength?: number
    autocomplete?: string
    inputmode?: string
  }
type Options = Field & Change<string> & { options: readonly KcOption[] }
type PickerLabels = {
  'trigger-label'?: string
  'clear-label'?: string
  'cancel-label'?: string
}
type CalendarLabels = PickerLabels & {
  'previous-month-label'?: string
  'next-month-label'?: string
  'previous-years-label'?: string
  'next-years-label'?: string
  'choose-year-label'?: string
  'back-to-days-label'?: string
  'today-label'?: string
}
type Picker = Field & Change<string> & { min?: string; max?: string; readonly?: boolean }
type Panels = Change<string> & { items: readonly NavigationItem[]; value?: string }

type Spacing = 'none' | Size
type Tiles = { columns?: number; 'min-width'?: number; gap?: Spacing }
type Collection<T> = { label: string; items: readonly T[] }
type Commands = Collection<WayfindingItem> & Change<string>
type Composer = {
  pending?: boolean
  label?: string
  placeholder?: string
  value?: string
  'send-label'?: string
  disabled?: boolean
  'onkc-input'?: (event: CustomEvent<string>) => void
  'onkc-send'?: (event: CustomEvent<string>) => void
}
type ChartProps = { label: string; tone?: Tone; unit?: string }
type Series<T = ChartItem> = ChartProps & { items: readonly T[] }
interface Attributes {
  'kc-line-chart': ChartProps &
    (
      | { items: readonly ChartItem[]; series?: never }
      | { items?: never; series: readonly ChartSeries[] }
    )
  'kc-area-chart': Series
  'kc-sparkline': Series
  'kc-donut-chart': Series
  'kc-pie-chart': Series
  'kc-scatter-chart': Series<ScatterChartItem> & { 'x-unit'?: string }
  'kc-gauge': ChartProps & { value: number; min?: number; max?: number }
  'kc-graph': Change<string> & { label: string; items: readonly GraphNode[]; value?: string }
  'kc-chat': Composer & {
    'onkc-retry'?: (event: CustomEvent<string>) => void
    messages?: readonly ChatMessage[]
    typing?: boolean
    'typing-label'?: string
    'empty-label'?: string
    'input-label'?: string
  }
  'kc-chat-composer': Composer
  'kc-chat-message': { author: string; text?: string; time?: string; own?: boolean }
  'kc-typing-indicator': { label?: string }
  'kc-presence': { label?: string; status?: PresenceStatus }
  'kc-reactions': Change<ReactionChange> & {
    label?: string
    items: readonly ReactionItem[]
    disabled?: boolean
  }
  'kc-stat': { label: string; value: string | number; change?: string; tone?: Tone }
  'kc-empty-state': { label: string; description?: string; icon?: IconName }
  'kc-highlight': { text: string; query: string }
  'kc-code-block': {
    code: string
    language?: string
    'copy-label'?: string
    'copied-label'?: string
    'error-label'?: string
  }

  'kc-app-bar': object
  'kc-link': { href: string; target?: '_blank' | '_self' }
  'kc-menubar': Commands
  'kc-bottom-navigation': Commands & { value?: string }
  'kc-speed-dial': Commands & { icon?: IconName; disabled?: boolean }
  'kc-popover': { label: string; disabled?: boolean }
  'kc-fab': Action & { label: string; icon: IconName }
  'kc-backdrop': { label: string; open?: boolean }
  'kc-button-group': { label: string; vertical?: boolean }
  'kc-toggle-button': Field & Change<boolean> & { icon?: IconName; checked?: boolean }
  'kc-rating': Field & Change<string> & { max?: number | string; 'clear-label'?: string }
  'kc-slider': Field &
    Change<string> & {
      min?: number | string
      max?: number | string
      step?: number | string
      unit?: string
    }
  'kc-transfer-list': Omit<Field, 'value'> &
    Change<readonly string[]> & {
      options: readonly KcOption[]
      value?: readonly string[]
      defaultValue?: readonly string[]
      'available-label'?: string
      'selected-label'?: string
      'add-label'?: string
      'remove-label'?: string
    }
  'kc-chip': {
    tone?: Tone
    icon?: IconName
    removable?: boolean
    disabled?: boolean
    'remove-label'?: string
    'onkc-remove'?: (event: CustomEvent) => void
  }
  'kc-typography': {
    variant?: 'display' | 'title' | 'body' | 'caption' | 'overline'
    'heading-level'?: number
  }
  'kc-list': Collection<ListItem>
  'kc-avatar-group': { label: string; max?: number }
  'kc-tree-view': Collection<TreeItem> &
    Change<string> & {
      value?: string
      expanded?: readonly string[]
      'onkc-expand'?: (event: CustomEvent<readonly string[]>) => void
    }
  'kc-timeline': Collection<TimelineItem>
  'kc-bar-chart': Collection<BarChartItem> & { tone?: Tone; unit?: string }
  'kc-circular-progress': {
    label: string
    value?: number
    'hide-value'?: boolean
    tone?: Tone
    indeterminate?: boolean
  }
  'kc-box': { padding?: Spacing; surface?: 'soft' | 'tint' }
  'kc-container': { size?: Size; gutter?: Spacing }
  'kc-stack': {
    direction?: 'row' | 'column'
    wrap?: boolean
    align?: 'start' | 'center' | 'end' | 'stretch'
    gap?: Spacing
  }
  'kc-paper': { raised?: boolean; padding?: Spacing }
  'kc-grid': Tiles
  'kc-masonry': Tiles
  'kc-image-list': Tiles & {
    label: string
    ratio?: 'natural' | 'square' | 'portrait' | 'landscape'
  }

  'kc-stepper': Panels & { label: string }
  'kc-autocomplete': Field &
    Change<string> & { options: readonly KcOption[]; placeholder?: string }
  'kc-multi-select': Omit<Field, 'value'> &
    Change<readonly string[]> & {
      options: readonly KcOption[]
      value?: readonly string[]
      defaultValue?: readonly string[]
      placeholder?: string
      'empty-text'?: string
      'remove-label'?: string
    }
  'kc-number-field': Field &
    Change<string> & {
      min?: number | string
      max?: number | string
      step?: number | string
      placeholder?: string
      readonly?: boolean
      'increment-label'?: string
      'decrement-label'?: string
    }
  'kc-date-range': CalendarLabels &
    Omit<Field, 'name' | 'value' | 'error-live'> &
    Change<{ start: string; end: string }> & {
      start?: string
      end?: string
      min?: string
      max?: string
      'start-label'?: string
      'end-label'?: string
      'start-name'?: string
      'end-name'?: string
    }
  'kc-file-upload': Omit<Field, 'value'> &
    Change<readonly File[]> & { multiple?: boolean; accept?: string }
  'kc-date-picker': Picker & CalendarLabels
  'kc-time-picker': Picker &
    PickerLabels & {
      'minute-step'?: number
      'hour-label'?: string
      'minute-label'?: string
      'increase-label'?: string
      'decrease-label'?: string
      'choose-time-label'?: string
      'set-time-label'?: string
    }
  'kc-toast': {
    open?: boolean
    'dismiss-label'?: string
    'onkc-dismiss'?: (event: CustomEvent) => void
  }
  'kc-drawer': {
    'close-label'?: string
    title: string
    side?: 'start' | 'end'
    open?: boolean
    'onkc-close'?: (event: CustomEvent) => void
  }
  'kc-skeleton': { label?: string; lines?: number }
  'kc-tooltip': { label: string }
  'kc-dropdown': {
    label: string
    items: readonly NavigationItem[]
    disabled?: boolean
  } & Change<string>
  'kc-breadcrumb': { items: readonly BreadcrumbItem[]; label?: string }
  'kc-theme': { theme?: ThemeName; mode?: Mode }
  'kc-button': Action & { 'trailing-icon'?: IconName }
  'kc-icon-button': Action & { icon: IconName; label: string }
  'kc-icon': { name: IconName; size?: number; label?: string }
  'kc-spinner': { size?: number; label?: string }
  'kc-badge': { tone?: Tone; dot?: boolean }
  'kc-divider': { motif?: IconName; decorative?: boolean }
  'kc-card': { raised?: boolean }
  'kc-avatar': { name: string; tone?: Tone; size?: Size; src?: string; decorative?: boolean }
  'kc-progress': { label: string; value: number; tone?: Tone; 'hide-value'?: boolean }
  'kc-alert': {
    tone?: Tone
    dismissible?: boolean
    'dismiss-label'?: string
    urgent?: boolean
    'onkc-dismiss'?: (event: CustomEvent) => void
  }
  'kc-dialog': {
    title: string
    'close-label'?: string
    open?: boolean
    'onkc-close'?: (event: CustomEvent) => void
  }
  'kc-text-field': Text & { type?: string; icon?: IconName; pattern?: string }
  'kc-textarea': Text & { rows?: number }
  'kc-select': Options & { placeholder?: string }
  'kc-radio-group': Options
  'kc-checkbox': Field & Change<boolean> & { checked?: boolean }
  'kc-switch': Field & Change<boolean> & { checked?: boolean }
  'kc-tabs': Panels & { label: string }
  'kc-accordion': Panels & { 'heading-level'?: number }
  'kc-pagination': Change<number> & {
    'previous-label'?: string
    'next-label'?: string
    'page-label'?: string
    value?: number
    pages: number
    label?: string
    disabled?: boolean
  }
  'kc-data-table': Change<KcSort> & {
    'row-label-key'?: string
    'select-row-label'?: string
    'select-all-label'?: string
    'sort-label'?: string
    'restore-label'?: string
    server?: boolean
    selectable?: boolean
    sticky?: boolean
    filter?: string
    selected?: readonly string[]
    'onkc-selection'?: (event: CustomEvent<readonly string[]>) => void
    caption: string
    columns: readonly KcColumn[]
    rows: readonly KcRow[]
    sort?: KcSort
    'row-key'?: string
    'empty-text'?: string
  }
}

type AllElements = KencanaElements & KencanaPlusElements
type KencanaJSX = {
  [K in KencanaTag | KencanaPlusTag]: Attributes[K] &
    HTMLAttributes<AllElements[K]> &
    RefAttributes<AllElements[K]>
}
declare module 'react' {
  namespace JSX {
    // eslint-disable-next-line @typescript-eslint/no-empty-object-type
    interface IntrinsicElements extends KencanaJSX {}
  }
}
