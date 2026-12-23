import { iconPaths } from './base.js'
import { extraIcons } from '../utils/extra-icons.js'
export { extraIcons, extraMotifs } from '../utils/extra-icons.js'
export type { ExtraIconName, KencanaIconName } from '../utils/extra-icons.js'
/** Install before upgrading any icon-bearing controls. */
export function defineExtraIcons(): void {
  Object.assign(iconPaths, extraIcons)
}
