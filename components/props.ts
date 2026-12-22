import type { Size, ButtonVariant } from '../types/appearance'
import type { IconName } from '../utils/icons'

/** Shared presentation and native form attributes. */
export interface KcFieldProps {
  label: string
  id?: string
  name?: string
  hint?: string
  /** Supply the message when validation fails. */
  error?: string
  required?: boolean
  disabled?: boolean
}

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
