import assert from 'node:assert/strict'
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import * as api from '../dist/index.js'
import * as plus from '../dist/plus.js'
import * as tokens from '../dist/tokens.js'
import { icons } from '../dist/icons.js'

const require = createRequire(import.meta.url)
const manifest = require('../package.json')
const coverage = require('../design-system-coverage.json')
const read = (file) => readFileSync(file, 'utf8')
const tagFor = (key) => key.replace(/[A-Z]/g, (letter) => '-' + letter.toLowerCase()).slice(1)
const tags = Object.keys(coverage).map(tagFor).sort()
assert.equal(manifest.name, '@kaikid/kencana')
assert.deepEqual(Object.keys(manifest.dependencies ?? {}), [])
assert.deepEqual(Object.keys(manifest.peerDependencies ?? {}), [])
assert.deepEqual([...api.tagNames, ...plus.plusTagNames].sort(), tags)
assert.deepEqual(api.icons, icons)
assert.deepEqual(api.palettes, tokens.palettes)
for (const key of ['index', 'tokens', 'icons', 'plus']) {
  const esm = await import('../dist/' + key + '.js')
  const cjs = require('../dist/' + key + '.cjs')
  assert.deepEqual(Object.keys(esm).sort(), Object.keys(cjs).sort())
}
// A Node import or register call during SSR must not need window, document or HTMLElement.
plus.defineKencanaPlus()
api.defineKencana()
for (const [name, entry] of Object.entries(coverage)) {
  const entryPoint = plus.plusTagNames.includes(tagFor(name)) ? plus : api
  const register = entryPoint['define' + name.slice(2)]
  assert.equal(typeof register, 'function', 'Missing individual registration for ' + name)
  register()
  for (const path of Object.values(entry))
    assert.ok(existsSync(path), name + ' is missing ' + path)
  assert.ok(
    read(entry.component).includes('class ' + name + ' '),
    'Missing web component ' + name,
  )
  assert.ok(
    read(entry.test).includes(tagFor(name)),
    entry.test + ' must reference ' + tagFor(name),
  )
  assert.ok(read(entry.demoTest).includes(name), entry.demoTest + ' must reference ' + name)
  assert.ok(read(entry.story).includes(name), entry.story + ' must reference ' + name)
  assert.ok(
    entryPoint === plus
      ? read(entry.component).includes(entry.css + '?inline')
      : read('assets/css/index.css').includes(entry.css.split('/').pop()),
    'Missing stylesheet ' + entry.css,
  )
}
for (const target of Object.values(manifest.exports).flatMap((item) =>
  typeof item === 'string' ? [item] : Object.values(item),
)) {
  if (!target.includes('*')) assert.ok(existsSync(target), 'Missing export ' + target)
}
for (const file of readdirSync('dist', { recursive: true })) {
  if (!/\.(c?js|d\.ts)$/.test(file)) continue
  const text = readFileSync('dist/' + file, 'utf8')
  assert.doesNotMatch(
    text,
    /(?:from\s*|require\(\s*|import\s*)['"](?!\.)/,
    'Unexpected runtime or type dependency in ' + file,
  )
}
const css = read(manifest.style).replaceAll(/\/\*[\s\S]*?\*\//g, '')
assert.match(css, /data:font\/woff2;base64/)
assert.match(css, /--kc-brand:/)
assert.ok(
  !/@import\b|https?:\/\/|url\((?!\s*['"]?data:)/i.test(css),
  'Stylesheets must be self-contained',
)
console.log(
  Object.keys(coverage).length +
    ' custom elements, ' +
    (Object.keys(api.icons).length + Object.keys(plus.extraIcons).length) +
    ' icons. Entry points, styles and coverage paths verified.',
)
