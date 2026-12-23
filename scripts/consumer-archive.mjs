import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import manifest from '../package.json' with { type: 'json' }

// A caller-supplied archive is inspected in place, never rebuilt or overwritten.
export function consumerArchive(directory, input = process.argv[2]) {
  const path = input && resolve(input)
  if (path) assert.ok(path.endsWith('.tgz') && existsSync(path), 'Expected a .tgz file')
  const source = path ? [path, '--dry-run'] : ['--pack-destination', directory]
  const [packed] = JSON.parse(
    execFileSync('npm', ['pack', '--ignore-scripts', '--json', ...source], { encoding: 'utf8' }),
  )
  assert.equal(packed.name, manifest.name)
  assert.equal(packed.version, manifest.version)
  return { archive: path || join(directory, packed.filename), packed }
}
