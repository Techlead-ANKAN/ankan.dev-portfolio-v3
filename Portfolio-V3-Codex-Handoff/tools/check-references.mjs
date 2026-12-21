import { readFile, readdir, stat } from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(process.argv[2] || 'references')
const index = JSON.parse(await readFile(new URL('../docs/reference-index.json', import.meta.url), 'utf8'))
const names = new Map(index.map(row => [row.name.toLowerCase(), []]))
const skip = new Set(['.git', 'node_modules', '.next', '.venv', '__MACOSX'])

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isSymbolicLink()) continue
    if (entry.isDirectory() && !skip.has(entry.name)) await walk(full)
    if (entry.isFile()) names.get(entry.name.toLowerCase())?.push(full)
  }
}

try {
  await walk(root)
  let count = 0
  for (const { group, name, bytes } of index) {
    const hits = names.get(name.toLowerCase())
    const label = !hits.length ? 'MISSING' : hits.length > 1 ? 'MULTIPLE'
      : (await stat(hits[0])).size === bytes ? 'MATCH' : 'CHANGED'
    if (label === 'MATCH') count += 1
    console.log(label, '|', group, '|', name, '|', hits.map(p => path.relative(root, p)).join(', '))
  }
  console.log(count + '/' + index.length + ' filenames and sizes match. Visual review is still required.')
  process.exitCode = count === index.length ? 0 : 1
} catch (error) {
  console.error('Could not inspect references at ' + root + '. ' + error.message)
  process.exitCode = 2
}
