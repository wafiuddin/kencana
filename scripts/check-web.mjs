import assert from 'node:assert/strict'
import { readFileSync, existsSync, readdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import * as api from '../web/dist/index.js'
import * as tokens from '../web/dist/tokens.js'
import { icons } from '../web/dist/icons.js'

const require = createRequire(import.meta.url)
const manifest = require('../web/package.json')
const coverage = require('../design-system-coverage.json')
const tags = Object.keys(coverage)
  .map((key) => key.replace(/[A-Z]/g, (letter) => '-' + letter.toLowerCase()).slice(1))
  .sort()
assert.equal(manifest.name, '@kencana/web')
assert.deepEqual(Object.keys(manifest.dependencies ?? {}), [])
assert.deepEqual(Object.keys(manifest.peerDependencies ?? {}), [])
assert.deepEqual([...api.tagNames].sort(), tags)
assert.deepEqual(api.icons, icons)
assert.deepEqual(api.palettes, tokens.palettes)
for (const key of ['index', 'tokens', 'icons']) {
  const esm = await import('../web/dist/' + key + '.js')
  const cjs = require('../web/dist/' + key + '.cjs')
  assert.deepEqual(Object.keys(esm).sort(), Object.keys(cjs).sort())
}
// A Node import or register call during SSR must not need window, document or HTMLElement.
api.defineKencana()
for (const target of Object.values(manifest.exports).flatMap((item) =>
  typeof item === 'string' ? [item] : Object.values(item),
)) {
  if (!target.includes('*')) assert.ok(existsSync('web/' + target), 'Missing export ' + target)
}
for (const file of readdirSync('web/dist', { recursive: true })) {
  if (!/\.(c?js|d\.ts)$/.test(file)) continue
  const text = readFileSync('web/dist/' + file, 'utf8')
  assert.doesNotMatch(
    text,
    /(?:from\s*|require\(\s*|import\s*)['"](?!\.)/,
    'Unexpected runtime or type dependency in ' + file,
  )
}
assert.match(readFileSync('web/dist/kencana.css', 'utf8'), /data:font\/woff2;base64/)
assert.ok(existsSync('web/dist/THIRD-PARTY-NOTICES.md'))
console.log(
  tags.length +
    ' web components. Standalone JS, declarations, shared styles and SSR imports verified.',
)
