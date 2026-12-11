#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(__dirname, '..')
const targetRoot = process.argv[2]

if (!targetRoot) {
  console.error('Usage: node scripts/apply-theme.mjs <path-to-navidrome-source>')
  process.exit(1)
}

const resolvedTarget = path.resolve(targetRoot)
const targetThemesDir = path.join(resolvedTarget, 'ui', 'src', 'themes')
const indexPath = path.join(targetThemesDir, 'index.js')

if (!fs.existsSync(indexPath)) {
  console.error(`Error: ${indexPath} not found. Is "${resolvedTarget}" a Navidrome checkout?`)
  process.exit(1)
}

const filesToCopy = [
  'ui/src/themes/stardewValley.js',
  'ui/src/themes/stardewValley.css.js',
  'ui/src/themes/assets/farm-sunrise.png',
]

for (const relPath of filesToCopy) {
  const src = path.join(repoRoot, relPath)
  const dst = path.join(resolvedTarget, relPath)
  fs.mkdirSync(path.dirname(dst), { recursive: true })
  fs.copyFileSync(src, dst)
  console.log(`Copied ${relPath}`)
}

const importLine = "import StardewValleyTheme from './stardewValley'"
let indexContent = fs.readFileSync(indexPath, 'utf8')
const eol = indexContent.includes('\r\n') ? '\r\n' : '\n'
let lines = indexContent.split(/\r?\n/)

// 1. Ensure import statement exists
if (!lines.some((line) => line.includes("from './stardewValley'") || line.includes('from "./stardewValley"'))) {
  let lastImportIdx = -1
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*import\s+/.test(lines[i])) {
      lastImportIdx = i
    }
  }
  if (lastImportIdx === -1) {
    console.error('Error: Could not find import statements in ui/src/themes/index.js')
    process.exit(1)
  }
  lines.splice(lastImportIdx + 1, 0, importLine)
  console.log(`Added import: ${importLine}`)
} else {
  console.log('Import already present in ui/src/themes/index.js')
}

// 2. Ensure export entry exists inside `export default { ... }`
const exportStartIdx = lines.findIndex((line) => /^\s*export\s+default\s*\{/.test(line))
if (exportStartIdx === -1) {
  console.error('Error: Could not find `export default {` in ui/src/themes/index.js')
  process.exit(1)
}

let exportEndIdx = -1
for (let i = exportStartIdx + 1; i < lines.length; i++) {
  if (/^\s*\}\s*;?\s*$/.test(lines[i])) {
    exportEndIdx = i
    break
  }
}
if (exportEndIdx === -1) {
  console.error('Error: Could not find closing `}` for `export default {` in ui/src/themes/index.js')
  process.exit(1)
}

const exportSlice = lines.slice(exportStartIdx + 1, exportEndIdx)
if (!exportSlice.some((line) => /\bStardewValleyTheme\b/.test(line))) {
  // Insert in alphabetical position if possible (after SpotifyTheme or before SquiddiesGlassTheme), otherwise before closing brace
  let insertIdx = exportEndIdx
  for (let i = exportStartIdx + 1; i < exportEndIdx; i++) {
    const m = lines[i].match(/^(\s*)([A-Za-z0-9_]+),?\s*$/)
    if (m) {
      const name = m[2]
      if (name !== 'LightTheme' && name !== 'DarkTheme' && name.localeCompare('StardewValleyTheme') > 0) {
        insertIdx = i
        break
      }
    }
  }
  lines.splice(insertIdx, 0, '  StardewValleyTheme,')
  console.log('Added StardewValleyTheme to default export')
} else {
  console.log('StardewValleyTheme export already present in ui/src/themes/index.js')
}

const updated = lines.join(eol)
fs.writeFileSync(indexPath, updated, 'utf8')
console.log(`Successfully patched ${indexPath}`)
