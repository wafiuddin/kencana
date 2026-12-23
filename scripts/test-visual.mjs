import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, realpathSync } from 'node:fs'
import playwright from '@playwright/test/package.json' with { type: 'json' }

// Pin both the browser build and the operating system used for font rasterization.
const image =
  'mcr.microsoft.com/playwright:v1.63.0-noble@sha256:eff16c30e6f3f4af0a03fa4b706120d5e9b0891c344a27d64559aff5900a4a27'
assert.ok(
  image.includes(':v' + playwright.version + '-'),
  'Update the visual test image to match Playwright.',
)
assert.ok(existsSync('storybook-static/index.json'), 'Run npm run build-storybook first.')

const args = process.argv.slice(2)
const update = args.includes('--update-snapshots')
const baselines = 'tests/visual/baselines'
const results = 'test-results/visual'
for (const directory of [baselines, results]) mkdirSync(directory, { recursive: true })
const mounts = []
function mount(path, writable = false) {
  mounts.push(
    '--mount',
    'type=bind,src=' + realpathSync(path) + ',dst=/work/' + path + (writable ? '' : ',readonly'),
  )
}
for (const dependency of [
  '@playwright/test',
  'playwright',
  'playwright-core',
  '@axe-core/playwright',
  'axe-core',
])
  mount('node_modules/' + dependency)
mount('storybook-static')
mount('tests/visual')
mount(baselines, update)
// Docker Desktop can see a newly created results directory a moment after Node.
// A volume bind can create that output path while all source mounts stay strict.
mounts.push('--volume', realpathSync(results) + ':/work/' + results)
const result = spawnSync(
  'docker',
  [
    'run',
    '--rm',
    '--init',
    '--platform',
    'linux/amd64',
    '--network',
    'none',
    '--shm-size=512m',
    '--workdir',
    '/work',
    '--env',
    'HOME=/tmp',
    ...(process.getuid ? ['--user', process.getuid() + ':' + process.getgid()] : []),
    ...mounts,
    image,
    'node',
    'node_modules/@playwright/test/cli.js',
    'test',
    '--config=tests/visual/playwright.config.ts',
    ...args,
  ],
  { stdio: 'inherit' },
)
if (result.error) throw result.error
process.exitCode = result.status ?? 1
