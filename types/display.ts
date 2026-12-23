import type { IconName } from '../utils/icons.js'

export interface ListItem {
  label: string
  detail?: string
  icon?: IconName
  meta?: string
}

export interface TimelineItem {
  label: string
  detail?: string
  time?: string
  current?: boolean
}

export interface BarChartItem {
  label: string
  value: number
}

export interface TreeItem {
  /** A stable, nonempty key unique across the whole tree. */
  value: string
  label: string
  children?: readonly TreeItem[]
}
