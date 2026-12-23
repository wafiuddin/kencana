import { expect, it } from 'vitest'
import { defineMultiSelect, defineTransferList } from '../web/index.js'

it.each([
  ['kc-multi-select', defineMultiSelect],
  ['kc-transfer-list', defineTransferList],
] as const)('replays %s options and values before the first render', (tag, register) => {
  const field = document.createElement(tag)
  field.setAttribute('label', 'Activities')
  field.options = [
    { value: 'boat', label: 'Boat' },
    { value: 'kite', label: 'Kite' },
  ]
  field.defaultValue = ['kite']
  field.value = ['boat', 'missing']
  document.body.append(field)
  register()
  expect(field.value).toEqual(['boat'])
  expect(field.shadowRoot?.textContent).toContain('Boat')
  expect(Object.hasOwn(field, 'value')).toBe(false)
  field.formResetCallback()
  expect(field.value).toEqual(['kite'])
  field.remove()
})
