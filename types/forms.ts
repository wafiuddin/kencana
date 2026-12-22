/** Shared presentation and native form attributes. */
export interface KcFieldProps {
  label: string
  /** Generated with Vue's SSR-safe useId when omitted. */
  id?: string
  name?: string
  hint?: string
  /** Supply the message when validation fails. */
  error?: string
  required?: boolean
  disabled?: boolean
}

export interface KcOption {
  label: string
  /** Unique within the control. Reserve the empty string for a select placeholder. */
  value: string
  disabled?: boolean
}
