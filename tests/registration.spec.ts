import { expect, it } from 'vitest'
import * as core from '../web/index'
import * as plus from '../web/plus'
import inventory from '../design-system-coverage.json'

it('registers only the requested tags and composes with full registration', () => {
  const api = { ...core, ...plus }
  const tags = [...api.tagNames, ...api.plusTagNames]
  const installed = new Set()
  for (const name of Object.keys(inventory)) {
    const register = api[('define' + name.slice(2)) as keyof typeof api]
    if (typeof register !== 'function') throw new Error('Missing registration for ' + name)
    const tag = name.replace(/[A-Z]/g, (letter) => '-' + letter.toLowerCase()).slice(1)
    register()
    register()
    installed.add(tag)
    expect(new Set(tags.filter((tag) => customElements.get(tag)))).toEqual(installed)
  }
  api.defineKencana()
  api.defineKencanaPlus()
  expect(installed).toEqual(new Set(tags))
})
