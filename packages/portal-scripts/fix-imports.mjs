// tsc keeps relative imports extensionless. Node needs the .js extension, so
// add it to every sibling import in the compiled output.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('./dist/', import.meta.url))

for (const file of readdirSync(dist)) {
  if (!file.endsWith('.js') && !file.endsWith('.d.ts')) continue
  const path = `${dist}${file}`
  const fixed = readFileSync(path, 'utf8').replace(/(from\s+['"])(\.\/[A-Za-z0-9_-]+)(['"])/g, (_, a, b, c) => {
    return b.endsWith('.js') ? `${a}${b}${c}` : `${a}${b}.js${c}`
  })
  writeFileSync(path, fixed)
}
