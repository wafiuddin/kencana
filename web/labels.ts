import { KcElement } from './base.js'

/** Keep table and page controls mounted when only their names change. */
export abstract class LabelledElement extends KcElement {
  protected relabel?: () => void

  attributeChangedCallback(name: string, before: string | null, after: string | null) {
    if (this.relabel && (name.includes('label') || name === 'caption')) this.relabel()
    else super.attributeChangedCallback(name, before, after)
  }
}

/** Interpolate only known tokens. Inserted user text is never parsed a second time. */
export function wording(
  host: HTMLElement,
  key: string,
  fallback: string,
  fields?: Record<string, string | number>,
) {
  const source = host.getAttribute(key + '-label')?.trim() || fallback
  return fields
    ? source.replace(/\{(\w+)\}/g, (token, key) =>
        Object.hasOwn(fields, key) ? String(fields[key]) : token,
      )
    : source
}

export function nameButton(button: HTMLButtonElement, name: string) {
  button.title = name
  button.setAttribute('aria-label', name)
}
