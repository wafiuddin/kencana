import { expect, it } from 'vitest'
import * as api from '../web/index'
import inventory from '../design-system-coverage.json'

it('registers only the requested tags and composes with full registration', () => {
  const installed = new Set()
  for (const name of Object.keys(inventory)) {
    const register = api[('define' + name.slice(2)) as keyof typeof api]
    if (typeof register !== 'function') throw new Error('Missing registration for ' + name)
    const tag = name.replace(/[A-Z]/g, (letter) => '-' + letter.toLowerCase()).slice(1)
    register()
    register()
    installed.add(tag)
    expect(new Set(api.tagNames.filter((tag) => customElements.get(tag)))).toEqual(installed)
  }
  api.defineKencana()
  expect(installed).toEqual(new Set(api.tagNames))
})
