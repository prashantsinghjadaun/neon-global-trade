// Produce a double-clickable copy of the Vite build. Inline the executable
// assets so file:// never needs cross-origin module or font requests.
import { readFileSync, writeFileSync } from 'node:fs'
import { basename, join } from 'node:path'

function asset(path) {
  return readFileSync(join('dist/assets', basename(path)))
}

const html = readFileSync('dist/index.html', 'utf8')
  .replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g, (_, path) => {
    const css = asset(path)
      .toString()
      .replace(
        /url\(([^)]+\.woff2)\)/g,
        (_, name) => 'url(data:font/woff2;base64,' + asset(name).toString('base64') + ')',
      )
    return '<style>' + css + '</style>'
  })
  .replace(/<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g, (_, path) => {
    const source = asset(path)
      .toString()
      .replace(/<\/script/gi, '<\\/script')
    return '<script type="module">' + source + '</script>'
  })
  .replaceAll('./images/', './public/images/')
  .replaceAll('./mark.svg', './public/mark.svg')

if (html.includes('./assets/') || !html.includes('<style>') || !html.includes('data:font/woff2')) {
  throw new Error('The build contains unresolved assets. Check the offline export.')
}
writeFileSync('Open-Neon.html', html)
