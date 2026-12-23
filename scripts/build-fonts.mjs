import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)

function variable(family) {
  const source = '@fontsource-variable/' + family + '/'
  return readFileSync(require.resolve(source + 'wght.css'), 'utf8').replaceAll(
    './files/',
    source + 'files/',
  )
}

// Optional same-origin downloads. Browsers request only the subsets used on the page.
function bundleFont(output, faces) {
  const file = /url\(['"]?(@fontsource(?:-variable)?\/[\w-]+\/files\/([\w.-]+\.woff2))['"]?\)/g
  const css = faces.replace(file, (_, source, filename) => {
    const bytes = readFileSync(require.resolve(source))
    writeFileSync('dist/' + filename, bytes)
    return 'url(./' + filename + ')'
  })
  writeFileSync('dist/' + output + '.css', css)
}
bundleFont('body', variable('dm-sans'))
bundleFont(
  'cursive',
  variable('dancing-script') + '\n' + readFileSync('assets/css/signature.css', 'utf8'),
)
// Reuse the exact same faces embedded by the full stylesheet.
for (const script of ['rumi', 'jawi'])
  bundleFont(script, readFileSync('assets/fonts/' + script + '.css', 'utf8'))
