import type { KencanaIconName } from '../utils/extra-icons.js'
import type { NavigationItem } from './navigation.js'

/** An in-app destination or command with an optional decorative icon. */
export interface WayfindingItem extends NavigationItem {
  icon?: KencanaIconName
}
