import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { hash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const [input, ...extra] = process.argv.slice(2)
assert.ok(input?.endsWith('.tgz') && !extra.length, 'Usage: npm run test:archive -- <file.tgz>')
const archive = resolve(input)
const checksum = () => hash('sha512', readFileSync(archive))
const original = checksum()

function run(script, ...args) {
  execFileSync('npm', ['run', script, ...args], { stdio: 'inherit' })
  assert.equal(checksum(), original, script + ' changed the candidate archive')
}

for (const suite of ['consumer', 'studio', 'templates', 'bundle', 'ssr', 'accessibility']) {
  // The accessibility suite compares the installed controls with the static gallery.
  if (suite === 'accessibility') run('build-storybook')
  run('test:' + suite, '--', archive)
}
console.log('Verified all six suites against', archive, '\nSHA-512', original)
