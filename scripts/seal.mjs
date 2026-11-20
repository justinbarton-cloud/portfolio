// Seals the private work: reads the cases marked share: 'protected' in the
// private drafts repo (on Toast's GitHub Enterprise), encrypts each case and
// each of its pictures with the vault password, and writes only ciphertext
// into public/vault/. The one readable thing it publishes is each case's
// teaser (a title and a line Justin wrote to be public), in teasers.json, so
// the open site can show what's locked. A case without a teaser stays hidden.
//
//   npm run seal                       (asks for the password twice)
//   DRAFTS=../portfolio-drafts npm run seal
//   node scripts/seal.mjs --preview    (npm run preview does this)
//
// --preview seals the same drafts into public/vault-preview/, which is
// gitignored and never published, with a password everyone knows, so the
// whole locked and unlocked experience can be tried locally. The real vault
// only ever takes Justin's own password.
//
// The salt carries over from the last seal, so a reseal with the same
// password keeps every visitor's remembered key working.
//
// Encryption: PBKDF2 with SHA-256 stretches the password into an AES-256-GCM
// key, so every guess costs 600,000 rounds. Each file is a fresh 12 byte IV
// followed by the ciphertext. src/components/vault/crypto.ts reads the same
// format in the browser; change both together.
import { createInterface } from 'node:readline'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const ITER = 600_000
const subtle = globalThis.crypto.subtle
const drafts = resolve(process.env.DRAFTS ?? '../portfolio-drafts')
const preview = process.argv.includes('--preview')
// Also in content/vault.ts, which shows it on the preview's locked page.
const PREVIEW_PASSWORD = 'preview the vault here'
const out = resolve(preview ? 'public/vault-preview' : 'public/vault')
const site = 'https://justinbarton-cloud.github.io/portfolio'
const die = (m) => {
  console.error(m)
  process.exit(1)
}

if (!existsSync(join(drafts, 'cases'))) die(`No drafts repo at ${drafts}. Clone justinbarton-toast/portfolio-drafts there, or set DRAFTS.`)

const ask = (q) =>
  new Promise((res) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true })
    rl._writeToOutput = (s) => s.startsWith(q) && process.stdout.write(s)
    rl.question(q, (a) => {
      rl.close()
      process.stdout.write('\n')
      res(a)
    })
  })
let pw = preview ? PREVIEW_PASSWORD : process.env.VAULT_PASSWORD
if (!pw) {
  pw = await ask('Vault password: ')
  if ((await ask('Again: ')) !== pw) die('The two passwords differ. Nothing was sealed.')
}
if (pw.length < 12) die('Use a passphrase of at least 12 characters, like four random words.')
if (/[\u2013\u2014-]/.test(pw)) die('Leave dashes out of the password. It goes into links, and a dash is easy to mistype.')
if (!preview && pw === PREVIEW_PASSWORD) die('That is the preview password, which anyone can read. Pick your own.')

// Load the protected cases. Node strips the TypeScript types itself.
const cases = []
for (const f of readdirSync(join(drafts, 'cases')).filter((f) => f.endsWith('.ts'))) {
  const c = (await import(pathToFileURL(join(drafts, 'cases', f)).href)).default
  if (c?.share === 'protected') cases.push(c)
}

// Refuse to seal a customer's name or a dash, wherever it hides.
const deny = existsSync(join(drafts, 'deny.txt'))
  ? readFileSync(join(drafts, 'deny.txt'), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
  : []
for (const c of cases) {
  const text = JSON.stringify(c)
  for (const d of deny) if (text.toLowerCase().includes(d.toLowerCase())) die(`cases/${c.id}.ts mentions "${d}", which deny.txt keeps out. Nothing was sealed.`)
  if (/[\u2013\u2014]/.test(text)) die(`cases/${c.id}.ts has an em or en dash. Nothing was sealed.`)
}

// Keep the salt from the last seal, so a reseal with the same password
// derives the same key and nobody who's already in gets locked out.
const last = existsSync(join(out, 'vault.json')) ? JSON.parse(readFileSync(join(out, 'vault.json'), 'utf8')) : null
const salt = last?.v === 1 && last.salt ? Uint8Array.from(Buffer.from(last.salt, 'base64')) : globalThis.crypto.getRandomValues(new Uint8Array(16))
const base = await subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey'])
const key = await subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt'])
const name = () => Buffer.from(globalThis.crypto.getRandomValues(new Uint8Array(9))).toString('base64url')
const seal = async (bytes) => {
  const iv = globalThis.crypto.getRandomValues(new Uint8Array(12))
  const ct = new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes))
  const file = `${name()}.bin`
  writeFileSync(join(out, file), Buffer.concat([iv, ct]))
  return file
}

rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

const MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif' }
const sealPic = async (c, p) => {
  if (!p) return p
  const path = join(drafts, p.src)
  if (!existsSync(path)) die(`cases/${c.id}.ts: ${p.src} isn't in the drafts repo.`)
  const mime = MIME[extname(path).toLowerCase()]
  if (!mime) die(`cases/${c.id}.ts: ${p.src} isn't a picture the vault can show.`)
  return { ...p, src: `vault:${await seal(readFileSync(path))}:${mime}` }
}

// A prototype seals as one page: its own stylesheets and scripts are written
// into it, so the vault can run it from memory without any other file.
const sealEmbed = async (c, b) => {
  const path = join(drafts, b.src)
  if (!existsSync(path)) die(`cases/${c.id}.ts: the prototype ${b.src} isn't in the drafts repo.`)
  const dir = dirname(path)
  const local = (href) => !/^(https?:)?\/\//.test(href) && existsSync(join(dir, href))
  let html = readFileSync(path, 'utf8')
    .replace(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"[^>]*>/g, (m, href) => (local(href) ? `<style>${readFileSync(join(dir, href), 'utf8')}</style>` : m))
    .replace(/<script\b([^>]*)\bsrc="([^"]+)"([^>]*)><\/script>/g, (m, pre, src, post) => (local(src) ? `<script${pre}${post}>${readFileSync(join(dir, src), 'utf8').replace(/<\/script/gi, '<\\/script')}</script>` : m))
  const left = [...html.matchAll(/\b(?:href|src)="([^"#:]+\.(?:css|js|json))"/g)].map((m) => m[1])
  if (left.length) die(`cases/${c.id}.ts: the prototype still loads ${left.join(', ')}, which the vault can't follow. Nothing was sealed.`)
  return { ...b, src: `vault:${await seal(new TextEncoder().encode(html))}:text/html`, poster: await sealPic(c, b.poster) }
}

const sealFilm = async (c, b) => {
  const path = join(drafts, b.src)
  if (!existsSync(path)) die(`cases/${c.id}.ts: the film ${b.src} isn't in the drafts repo.`)
  if (extname(path).toLowerCase() !== '.mp4') die(`cases/${c.id}.ts: ${b.src} isn't an mp4, the one film type the vault plays.`)
  return { ...b, src: `vault:${await seal(readFileSync(path))}:video/mp4`, poster: await sealPic(c, b.poster) }
}

const manifest = { sealed: new Date().toISOString().slice(0, 10), cases: [] }
for (const c of cases) {
  const sealed = { ...c, cover: await sealPic(c, c.cover) }
  if (c.body)
    sealed.body = await Promise.all(
      c.body.map(async (b) => (b.kind === 'figure' ? { ...b, picture: await sealPic(c, b.picture) } : b.kind === 'embed' ? await sealEmbed(c, b) : b.kind === 'video' ? await sealFilm(c, b) : b)),
    )
  if (c.walkthrough)
    sealed.walkthrough = {
      ...c.walkthrough,
      steps: await Promise.all(c.walkthrough.steps.map(async (s) => ({ ...s, screen: await sealPic(c, s.screen) }))),
    }
  const file = await seal(new TextEncoder().encode(JSON.stringify(sealed)))
  manifest.cases.push({ id: c.id, title: c.title, summary: c.summary, company: c.company, timeframe: c.timeframe, cover: sealed.cover, file })
}
const m = await seal(new TextEncoder().encode(JSON.stringify(manifest)))
writeFileSync(join(out, 'vault.json'), JSON.stringify({ v: 1, iter: ITER, salt: Buffer.from(salt).toString('base64'), manifest: m }))

// The only plain text: what each locked case shows on the open site.
const teasers = cases.filter((c) => c.teaser).map((c) => ({ id: c.id, title: c.teaser.title, line: c.teaser.line, company: c.company, timeframe: c.timeframe }))
writeFileSync(join(out, 'teasers.json'), JSON.stringify(teasers, null, 2) + '\n')
const hidden = cases.filter((c) => !c.teaser).map((c) => c.id)

const where = preview ? 'public/vault-preview/' : 'public/vault/'
console.log(`Sealed ${cases.length} case${cases.length === 1 ? '' : 's'} into ${where}${preview ? ' for the preview' : '. Commit it and push to publish'}.`)
if (hidden.length) console.log(`No teaser, so hidden on the open site until unlocked: ${hidden.join(', ')}`)
if (!preview) console.log(`\nThe link that opens it, for a resume or a message:\n${site}/private/#pass=${encodeURIComponent(pw)}`)
