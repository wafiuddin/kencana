/** A value is a stable, unique, nonempty name for the item's slot. */
export interface NavigationItem {
  label: string
  value: string
  disabled?: boolean
}

export interface BreadcrumbItem {
  label: string
  /** Omit for a non-link. The final item always represents the current page. */
  href?: string
}
