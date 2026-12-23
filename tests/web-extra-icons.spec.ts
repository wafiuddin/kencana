import { expect, it } from 'vitest'
import { defineButton, defineDivider, defineIcon, icons } from '../web/index'
import { defineExtraIcons, extraIcons, extraMotifs } from '../web/plus'

it('adds paths once for standalone icons, actions and dividers without mutating the core map', () => {
  defineExtraIcons()
  defineExtraIcons()
  defineIcon()
  defineButton()
  defineDivider()
  expect(Object.keys(icons)).toHaveLength(61)
  expect(Object.keys(extraIcons)).toHaveLength(119)
  expect(extraMotifs).toHaveLength(10)
  for (const [tag, attribute] of [
    ['kc-icon', 'name'],
    ['kc-button', 'icon'],
    ['kc-divider', 'motif'],
  ]) {
    const control = document.createElement(tag)
    control.setAttribute(attribute, 'bunga-raya')
    document.body.append(control)
    expect(control.shadowRoot!.querySelector('path')?.getAttribute('d')).toBe(
      extraIcons['bunga-raya'],
    )
    control.setAttribute(attribute, 'toString')
    expect(control.shadowRoot!.querySelector('path')?.hasAttribute('d')).toBeFalsy()
    control.remove()
  }
})
