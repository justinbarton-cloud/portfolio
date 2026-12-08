// Seals the private work: reads the cases marked share: 'protected' in the
// private drafts repo (on Toast's GitHub Enterprise), encrypts each case and
// each of its pictures with the vault password, and writes only ciphertext
// into public/vault/. The one readable thing it publishes is each case's
// teaser (a title and a line Justin wrote to be public), in teasers.json, so
// the open site can show what's locked. A case without a teaser stays hidden.
//
//   npm run seal                       (asks for the password twice)
//   npm run seal:talk international-role
//   DRAFTS=../portfolio-drafts npm run seal
//   node scripts/seal.mjs --preview    (npm run preview does this)
//
// A talk (a reel in the drafts repo) seals on its own, with its own password,
// into public/vault/talks/<id>/, so it can carry material the vault's shared
// password shouldn't open: internal drafts and anything about a role. Its
// link is /private/?talk=<id>#pass=<password>. The id comes from the talk
// and its password, so a reseal with the same password keeps the same link.
// A talk refuses the vault's own password, and resealing the vault leaves the
// talks alone.
//
// --preview seals the same drafts, and every talk, into public/vault-preview/,
// which is gitignored and never published, with a password everyone knows, so
// the whole locked and unlocked experience can be tried locally. The real vault
// only ever takes Justin's own password.
//
// The salt carries over from the last seal, so a reseal with the same
// password keeps every visitor's remembered key working.
//
// Encryption: PBKDF2 with SHA-256 stretches the password into an AES-256-GCM
// key, so every guess costs 600,000 rounds. Each file is a fresh 12 byte IV
// followed by the ciphertext. src/components/vault/crypto.ts reads the same
// format in the browser; change both together.
import { createHash } from 'node:crypto'
import { createInterface } from 'node:readline'
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const ITER = 600_000
const subtle = globalThis.crypto.subtle
const root = resolve('.')
const drafts = resolve(process.env.DRAFTS ?? '../portfolio-drafts')
const preview = process.argv.includes('--preview')
const talkArg = process.argv.includes('--talk') ? process.argv[process.argv.indexOf('--talk') + 1] : null
// Also in content/vault.ts, which shows it on the preview's locked page.
const PREVIEW_PASSWORD = 'preview the vault here'
const out = resolve(preview ? 'public/vault-preview' : 'public/vault')
const site = 'https://justinbarton-cloud.github.io/portfolio'
const die = (m) => {
  console.error(m)
  process.exit(1)
}

if (!existsSync(join(drafts, 'cases'))) die(`No drafts repo at ${drafts}. Clone justinbarton-toast/portfolio-drafts there, or set DRAFTS.`)
if (process.argv.includes('--talk') && !talkArg) die('Name the talk to seal, like: npm run seal:talk international-role')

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
const checkPassword = (pw) => {
  if (pw.length < 12) die('Use a passphrase of at least 12 characters, like four random words.')
  if (/[\u2013\u2014-]/.test(pw)) die('Leave dashes out of the password. It goes into links, and a dash is easy to mistype.')
  if (!preview && pw === PREVIEW_PASSWORD) die('That is the preview password, which anyone can read. Pick your own.')
}
const getPassword = async (label, env) => {
  let pw = preview ? PREVIEW_PASSWORD : process.env[env]
  if (!pw) {
    pw = await ask(`${label}: `)
    if ((await ask('Again: ')) !== pw) die('The two passwords differ. Nothing was sealed.')
  }
  checkPassword(pw)
  return pw
}

const importTs = async (path) => (await import(pathToFileURL(path).href)).default
const draftCases = []
for (const f of readdirSync(join(drafts, 'cases')).filter((f) => f.endsWith('.ts'))) draftCases.push(await importTs(join(drafts, 'cases', f)))

// Refuse to seal a customer's name or a dash, wherever it hides.
const deny = existsSync(join(drafts, 'deny.txt'))
  ? readFileSync(join(drafts, 'deny.txt'), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#'))
  : []
const screen = (label, thing) => {
  const text = JSON.stringify(thing)
  for (const d of deny) if (text.toLowerCase().includes(d.toLowerCase())) die(`${label} mentions "${d}", which deny.txt keeps out. Nothing was sealed.`)
  if (/[\u2013\u2014]/.test(text)) die(`${label} has an em or en dash. Nothing was sealed.`)
}

const deriveKey = async (pw, salt, use) => {
  const base = await subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey'])
  return subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, [use])
}
const saltFrom = (metaPath) => {
  const last = existsSync(metaPath) ? JSON.parse(readFileSync(metaPath, 'utf8')) : null
  return last?.v === 1 && last.salt ? Uint8Array.from(Buffer.from(last.salt, 'base64')) : globalThis.crypto.getRandomValues(new Uint8Array(16))
}

/*
 * A sealer writes ciphertext into one folder under the vault, with one key.
 * Every sealed file is named by its path from the vault folder, which is what
 * the browser fetches, so a src reads vault:<path>:<mime>.
 */
const MIME = { '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml' }
// A draft's media lives in the drafts repo; a public case's pictures in this repo's public/.
const fileFor = (src) => (src.startsWith('/media/') ? join(drafts, src) : join(root, 'public', src))
const sealer = (key, sub) => {
  const dir = join(out, sub)
  mkdirSync(dir, { recursive: true })
  const name = () => Buffer.from(globalThis.crypto.getRandomValues(new Uint8Array(9))).toString('base64url')
  // The same file seals once, so a picture a talk shows twice is one file, and its reading page can tell.
  const done = new Map()
  const seal = async (bytes) => {
    const same = createHash('sha256').update(bytes).digest('hex')
    if (!done.has(same)) done.set(same, sealOne(bytes))
    return done.get(same)
  }
  const sealOne = async (bytes) => {
    const iv = globalThis.crypto.getRandomValues(new Uint8Array(12))
    const ct = new Uint8Array(await subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes))
    const file = `${name()}.bin`
    writeFileSync(join(dir, file), Buffer.concat([iv, ct]))
    return sub ? `${sub}/${file}` : file
  }
  const pic = async (label, p) => {
    if (!p) return p
    const path = fileFor(p.src)
    if (!existsSync(path)) die(`${label}: ${p.src} isn't there.`)
    const mime = MIME[extname(path).toLowerCase()]
    if (!mime) die(`${label}: ${p.src} isn't a picture the vault can show.`)
    return { ...p, src: `vault:${await seal(readFileSync(path))}:${mime}` }
  }
  // A prototype seals as one page: its own stylesheets and scripts are written
  // into it, so the vault can run it from memory without any other file.
  const embed = async (label, b) => {
    const path = fileFor(b.src)
    if (!existsSync(path)) die(`${label}: the prototype ${b.src} isn't there.`)
    const here = dirname(path)
    const local = (href) => !/^(https?:)?\/\//.test(href) && existsSync(join(here, href))
    const html = readFileSync(path, 'utf8')
      .replace(/<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"[^>]*>/g, (m, href) => (local(href) ? `<style>${readFileSync(join(here, href), 'utf8')}</style>` : m))
      .replace(/<script\b([^>]*)\bsrc="([^"]+)"([^>]*)><\/script>/g, (m, pre, src, post) => (local(src) ? `<script${pre}${post}>${readFileSync(join(here, src), 'utf8').replace(/<\/script/gi, '<\\/script')}</script>` : m))
    const left = [...html.matchAll(/\b(?:href|src)="([^"#:]+\.(?:css|js|json))"/g)].map((m) => m[1])
    if (left.length) die(`${label}: the prototype still loads ${left.join(', ')}, which the vault can't follow. Nothing was sealed.`)
    return { ...b, src: `vault:${await seal(new TextEncoder().encode(html))}:text/html`, poster: await pic(label, b.poster) }
  }
  const film = async (label, b) => {
    const path = fileFor(b.src)
    if (!existsSync(path)) die(`${label}: the film ${b.src} isn't there.`)
    if (extname(path).toLowerCase() !== '.mp4') die(`${label}: ${b.src} isn't an mp4, the one film type the vault plays.`)
    return { ...b, src: `vault:${await seal(readFileSync(path))}:video/mp4`, poster: await pic(label, b.poster) }
  }
  const walk = async (label, w) => (w ? { ...w, steps: await Promise.all(w.steps.map(async (s) => ({ ...s, screen: await pic(label, s.screen) }))) } : w)
  // A diagram's pictures (close crops, faces) seal like any other picture.
  const diag = async (label, d) => {
    if (d?.kind === 'crops') return { ...d, crops: await Promise.all(d.crops.map(async (c) => ({ ...c, picture: await pic(label, c.picture) }))) }
    if (d?.kind === 'people') return { ...d, people: await Promise.all(d.people.map(async (p) => ({ ...p, photo: await pic(label, p.photo) }))) }
    return d
  }
  const json = (value) => seal(new TextEncoder().encode(JSON.stringify(value)))
  return { pic, embed, film, walk, diag, json }
}

// ------------------------------------------------------------------ the vault
const sealVault = async () => {
  const pw = await getPassword('Vault password', 'VAULT_PASSWORD')
  const cases = draftCases.filter((c) => c?.share === 'protected')
  for (const c of cases) screen(`cases/${c.id}.ts`, c)
  const salt = saltFrom(join(out, 'vault.json'))
  const key = await deriveKey(pw, salt, 'encrypt')

  // Clear the vault's own files, and leave each talk's folder alone.
  mkdirSync(out, { recursive: true })
  for (const f of readdirSync(out)) if (f !== 'talks') rmSync(join(out, f), { recursive: true, force: true })
  const s = sealer(key, '')

  const manifest = { sealed: new Date().toISOString().slice(0, 10), cases: [] }
  for (const c of cases) {
    const label = `cases/${c.id}.ts`
    const sealed = { ...c, cover: await s.pic(label, c.cover), walkthrough: await s.walk(label, c.walkthrough) }
    if (c.body)
      sealed.body = await Promise.all(
        c.body.map(async (b) => (b.kind === 'figure' ? { ...b, picture: await s.pic(label, b.picture) } : b.kind === 'diagram' ? { ...b, diagram: await s.diag(label, b.diagram) } : b.kind === 'embed' ? await s.embed(label, b) : b.kind === 'video' ? await s.film(label, b) : b.kind === 'logos' ? { ...b, items: await Promise.all(b.items.map(async (l) => (l.src ? { ...l, src: (await s.pic(label, { src: l.src, alt: l.name })).src } : l))) } : b)),
      )
    const file = await s.json(sealed)
    manifest.cases.push({ id: c.id, title: c.title, summary: c.summary, company: c.company, timeframe: c.timeframe, cover: sealed.cover, file })
  }
  const m = await s.json(manifest)
  writeFileSync(join(out, 'vault.json'), JSON.stringify({ v: 1, iter: ITER, salt: Buffer.from(salt).toString('base64'), manifest: m }))

  // The only plain text: what each locked case shows on the open site.
  const teasers = cases.filter((c) => c.teaser).map((c) => ({ id: c.id, title: c.teaser.title, line: c.teaser.line, company: c.company, timeframe: c.timeframe }))
  writeFileSync(join(out, 'teasers.json'), JSON.stringify(teasers, null, 2) + '\n')
  const hidden = cases.filter((c) => !c.teaser).map((c) => c.id)

  const where = preview ? 'public/vault-preview/' : 'public/vault/'
  console.log(`Sealed ${cases.length} case${cases.length === 1 ? '' : 's'} into ${where}${preview ? ' for the preview' : '. Commit it and push to publish'}.`)
  if (hidden.length) console.log(`No teaser, so hidden on the open site until unlocked: ${hidden.join(', ')}`)
  if (!preview) console.log(`\nThe link that opens it, for a resume or a message:\n${site}/private/#pass=${encodeURIComponent(pw)}`)
}

// ------------------------------------------------------------------ the talks
const slidesModule = await import(pathToFileURL(join(root, 'content/slides.ts')).href)
const publicCases = []
for (const f of readdirSync(join(root, 'content/work')).filter((f) => f.endsWith('.ts'))) publicCases.push(await importTs(join(root, 'content/work', f)))
const reelIds = existsSync(join(drafts, 'reels')) ? readdirSync(join(drafts, 'reels')).filter((f) => f.endsWith('.ts')).map((f) => f.replace(/\.ts$/, '')) : []

const talkId = (reel, pw) => createHash('sha256').update(`talk|${reel}|${pw}`).digest('base64url').slice(0, 16)

const sealTalk = async (reelId, pw) => {
  const path = join(drafts, 'reels', `${reelId}.ts`)
  if (!existsSync(path)) die(`No talk at reels/${reelId}.ts in the drafts repo.`)
  const reel = await importTs(path)
  // Every case a talk can draw on: the public ones and every draft, internal included.
  const { byKey: pool } = slidesModule.buildPool([...publicCases, ...draftCases], [reel])
  const slides = slidesModule.resolveReel(reel, pool)
  const missing = reel.slides.filter((x) => x.kind === 'from' && !pool[x.key]).map((x) => x.key)
  if (missing.length) die(`reels/${reelId}.ts points at slides no case has: ${missing.join(', ')}. Nothing was sealed.`)
  screen(`reels/${reelId}.ts`, slides)

  const id = talkId(reelId, pw)
  const sub = `talks/${id}`
  const metaPath = join(out, 'talks', `${id}.json`)
  const salt = saltFrom(metaPath)
  rmSync(join(out, sub), { recursive: true, force: true })
  const s = sealer(await deriveKey(pw, salt, 'encrypt'), sub)

  const sealed = []
  for (const x of slides) {
    const label = `reels/${reelId}.ts, ${x.key}`
    sealed.push({
      ...x,
      picture: await s.pic(label, x.picture),
      diagram: await s.diag(label, x.diagram),
      // The talk's override is only for Copy as code, which a sealed talk has no use for.
      from: undefined,
      walkthrough: await s.walk(label, x.walkthrough),
      embed: x.embed ? await s.embed(label, x.embed) : x.embed,
      video: x.video ? await s.film(label, x.video) : x.video,
      logos: x.logos ? await Promise.all(x.logos.map(async (l) => (l.src ? { ...l, src: (await s.pic(label, { src: l.src, alt: l.name })).src } : l))) : x.logos,
    })
  }
  const bundle = await s.json({ id: reelId, title: reel.title, official: sealed.map((x) => x.key), byKey: Object.fromEntries(sealed.map((x) => [x.key, x])) })
  writeFileSync(metaPath, JSON.stringify({ v: 1, iter: ITER, salt: Buffer.from(salt).toString('base64'), bundle }))
  console.log(`Sealed the talk ${reelId}, ${sealed.length} slides, into ${preview ? 'public/vault-preview' : 'public/vault'}/${sub}/.`)
  console.log(`  Its link: ${preview ? 'http://localhost:3000' : site}/private/?talk=${id}#pass=${encodeURIComponent(pw)}`)
}

if (talkArg) {
  const pw = await getPassword(`Password for the talk ${talkArg}`, 'TALK_PASSWORD')
  // A talk has its own password, never the vault's.
  const vaultMeta = join(out, 'vault.json')
  if (!preview && existsSync(vaultMeta)) {
    const meta = JSON.parse(readFileSync(vaultMeta, 'utf8'))
    const key = await deriveKey(pw, Uint8Array.from(Buffer.from(meta.salt, 'base64')), 'decrypt')
    const buf = readFileSync(join(out, meta.manifest))
    const opens = await subtle.decrypt({ name: 'AES-GCM', iv: buf.subarray(0, 12) }, key, buf.subarray(12)).then(() => true, () => false)
    if (opens) die('That is the vault’s password. A talk needs its own, so the people who have the vault’s can’t open it.')
  }
  await sealTalk(talkArg, pw)
  if (!preview) console.log('Commit public/vault/talks/ and push to publish.')
} else {
  await sealVault()
  if (preview) for (const r of reelIds) await sealTalk(r, PREVIEW_PASSWORD)
}
