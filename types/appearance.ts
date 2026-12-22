import type { IconName } from '../utils/icons.js'
export type Tone = 'neutral' | 'brand' | 'good' | 'caution' | 'danger'
export type Size = 'sm' | 'md' | 'lg'
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'

export interface KcButtonProps {
  variant?: ButtonVariant
  size?: Size
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  /** Set alongside visible button text. */
  icon?: IconName
  trailingIcon?: IconName
}
