import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
// Optional same-origin downloads. Browsers request only the subsets used on the page.
const faces = readFileSync(require.resolve('@fontsource-variable/dm-sans/wght.css'), 'utf8')
const body = faces.replace(/url\(\.\/files\/([\w.-]+\.woff2)\)/g, (_, filename) => {
  const bytes = readFileSync(require.resolve('@fontsource-variable/dm-sans/files/' + filename))
  writeFileSync('dist/' + filename, bytes)
  return 'url(./' + filename + ')'
})
writeFileSync('dist/body.css', body)
