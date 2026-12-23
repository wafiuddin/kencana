import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
// Optional same-origin downloads. Browsers request only the subsets used on the page.
function bundleFont(family, output, rules = '') {
  const source = '@fontsource-variable/' + family + '/'
  const faces = readFileSync(require.resolve(source + 'wght.css'), 'utf8')
  const css = faces.replace(/url\(\.\/files\/([\w.-]+\.woff2)\)/g, (_, filename) => {
    const bytes = readFileSync(require.resolve(source + 'files/' + filename))
    writeFileSync('dist/' + filename, bytes)
    return 'url(./' + filename + ')'
  })
  writeFileSync('dist/' + output + '.css', css + rules)
}
bundleFont('dm-sans', 'body')
bundleFont('dancing-script', 'cursive', '\n' + readFileSync('assets/css/signature.css', 'utf8'))
