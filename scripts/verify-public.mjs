import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const { GITHUB_REF_NAME: tag, GITHUB_SHA: commit, CHECKSUM: checksum } = process.env
assert.match(tag, /^v\d+\.\d+\.\d+$/)
assert.match(commit, /^[0-9a-f]{40}$/)
assert.match(checksum, /^[0-9a-f]{128}$/)
const version = tag.slice(1)
const name = '@kaikid/kencana'
const repository = 'https://github.com/wafiuddin/kencana'
const cwd = mkdtempSync(join(tmpdir(), 'kencana-public-'))

function npm(...args) {
  return execFileSync(
    'npm',
    [...args, '--registry=https://registry.npmjs.org/', '--cache', join(cwd, 'cache')],
    {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'inherit'],
    },
  )
}

try {
  writeFileSync(
    join(cwd, 'package.json'),
    JSON.stringify({ name: 'kencana-release-test', version: '1.0.0', private: true }),
  )
  npm(
    'install',
    '--ignore-scripts',
    '--no-fund',
    '--no-audit',
    '--save-exact',
    name + '@' + version,
  )
  const lock = JSON.parse(readFileSync(join(cwd, 'package-lock.json'), 'utf8'))
  const entry = lock.packages['node_modules/' + name]
  assert.equal(entry.version, version)
  assert.equal(entry.integrity, 'sha512-' + Buffer.from(checksum, 'hex').toString('base64'))

  // Use the signed payload returned by the verifier, not a second registry lookup.
  const audit = JSON.parse(npm('audit', 'signatures', '--json', '--include-attestations'))
  assert.deepEqual(audit.invalid, [])
  assert.deepEqual(audit.missing, [])
  const verified = audit.verified.find((pkg) => pkg.name === name && pkg.version === version)
  const provenance = verified?.attestationBundles?.find(
    (item) => item.predicateType === 'https://slsa.dev/provenance/v1',
  )
  assert.ok(provenance, 'Missing verified npm provenance')
  const statement = JSON.parse(
    Buffer.from(provenance.bundle.dsseEnvelope.payload, 'base64').toString(),
  )
  assert.ok(
    statement.subject.some((subject) => subject.digest.sha512 === checksum),
    'Different artifact',
  )
  const definition = statement.predicate.buildDefinition
  const workflow = definition.externalParameters.workflow
  assert.equal(workflow.repository, repository)
  assert.equal(workflow.path, '.github/workflows/publish.yml')
  assert.equal(workflow.ref, 'refs/tags/' + tag)
  assert.ok(
    definition.resolvedDependencies.some(
      (dep) =>
        dep.uri === 'git+' + repository + '@' + workflow.ref && dep.digest.gitCommit === commit,
    ),
    'Different release commit',
  )
  console.log(
    'Verified clean public install, integrity and signed provenance for',
    name,
    tag,
    commit,
  )
} finally {
  rmSync(cwd, { recursive: true, force: true })
}
