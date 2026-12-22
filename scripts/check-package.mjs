import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import * as api from '../dist/kencana.js'
const require = createRequire(import.meta.url)
const manifest = require('../package.json')
const coverage = require('../design-system-coverage.json')
const read = (file) => readFileSync(file, 'utf8')
assert.equal(manifest.name, 'kencana-vue')
assert.deepEqual(Object.keys(api).sort(), Object.keys(require('../dist/kencana.cjs')).sort())
assert.deepEqual(
  Object.keys(api)
    .filter((name) => name.startsWith('Kc'))
    .sort(),
  Object.keys(coverage).sort(),
)
for (const [name, entry] of Object.entries(coverage)) {
  for (const path of Object.values(entry))
    assert.ok(existsSync(path), name + ' is missing ' + path)
  assert.ok(read(entry.test).includes(name), entry.test + ' must reference ' + name)
  assert.ok(read(entry.story).includes(name), entry.story + ' must reference ' + name)
  assert.ok(
    read('assets/css/index.css').includes(entry.css.split('/').pop()),
    'Missing stylesheet ' + entry.css,
  )
}
for (const target of Object.values(manifest.exports).flatMap((item) =>
  typeof item === 'string' ? [item] : Object.values(item),
)) {
  if (!target.includes('*')) assert.ok(existsSync(target), 'Missing export ' + target)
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
    ' components, ' +
    Object.keys(api.icons).length +
    ' icons. Entry points, styles and coverage paths verified.',
)
