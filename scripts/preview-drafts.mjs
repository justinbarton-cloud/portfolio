#!/usr/bin/env node
// Copies Justin's private drafts into this repo for a local preview, so a
// draft case reads exactly as it will on the site. Cases go to
// content/drafts/ and their pictures to public/media/, both gitignored.
// Then it seals the protected ones into public/vault-preview/ (gitignored
// too) with the preview password, so the locked site, the unlock and the
// link a visitor gets can all be tried before the real seal.
//
//   npm run preview          copy the drafts in, then start the dev server
//   npm run preview:clean    take them out again
//
// Nothing copied here is ever published. The Pages build keeps only cases
// marked share: 'public', CI never has these folders, and
// scripts/check-public.mjs fails a public build that finds public/media.
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const cases = join(root, 'content/drafts')
const media = join(root, 'public/media')
const vault = join(root, 'public/vault-preview')

rmSync(cases, { recursive: true, force: true })
rmSync(media, { recursive: true, force: true })
rmSync(vault, { recursive: true, force: true })
if (process.argv.includes('--clean')) {
  console.log('preview: drafts removed')
  process.exit(0)
}

const drafts = resolve(root, process.env.DRAFTS ?? '../portfolio-drafts')
if (!existsSync(join(drafts, 'cases'))) {
  console.error(`No drafts repo at ${drafts}. Clone justinbarton-toast/portfolio-drafts there, or set DRAFTS.`)
  process.exit(1)
}
mkdirSync(cases, { recursive: true })
const files = readdirSync(join(drafts, 'cases')).filter((f) => f.endsWith('.ts'))
for (const f of files) cpSync(join(drafts, 'cases', f), join(cases, f))
if (existsSync(join(drafts, 'reels'))) {
  mkdirSync(join(cases, 'reels'), { recursive: true })
  // A reel in the drafts repo imports ../types; here it sits one folder deeper.
  for (const f of readdirSync(join(drafts, 'reels')).filter((f) => f.endsWith('.ts')))
    writeFileSync(join(cases, 'reels', f), readFileSync(join(drafts, 'reels', f), 'utf8').replace(/from '\.\.\/types'/g, "from '../../types'"))
}
if (existsSync(join(drafts, 'media'))) cpSync(join(drafts, 'media'), media, { recursive: true })
console.log(`preview: ${files.length} draft cases copied in`)
execFileSync(process.execPath, [join(root, 'scripts/seal.mjs'), '--preview'], { cwd: root, stdio: 'inherit', env: { ...process.env, DRAFTS: drafts } })
