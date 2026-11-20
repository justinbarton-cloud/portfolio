import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { about } from './about'
import { reels, work } from './registry.generated'
import { slidesOf } from './slides'
import { contrastProblems } from './themes'
import type { Picture } from './types'

/**
 * The build's content check. Every failure is collected, then thrown at once,
 * each naming the file and what's wrong.
 */
export function validate() {
  const problems: string[] = []
  const fail = (where: string, what: string) => problems.push(`${where}: ${what}`)
  const pic = (where: string, p?: Picture) => {
    if (!p) return
    if (!existsSync(join(process.cwd(), 'public', p.src))) fail(where, `${p.src} is not in public/`)
    if (!p.w || !p.h) fail(where, `${p.src} needs its width and height`)
  }
  const ids = new Set<string>()
  for (const { file, work: c } of work) {
    const where = `content/work/${file}.ts`
    if (c.id !== file) fail(where, `id "${c.id}" must match its file name`)
    if (ids.has(c.id)) fail(where, `id "${c.id}" is used twice`)
    ids.add(c.id)
    if (!/^\d{4}-\d{2}$/.test(c.date)) fail(where, 'date must be YYYY-MM')
    if (c.summary.split(/\s+/).length > 45) fail(where, 'summary is over 45 words. Keep it to one line')
    pic(where, c.cover)
    c.walkthrough?.steps.forEach((st, i) => {
      pic(`${where} walkthrough step ${i + 1}`, st.screen)
      const h = st.hotspot
      if (h && (h.x < 0 || h.y < 0 || h.x + h.w > 100 || h.y + h.h > 100))
        fail(where, `walkthrough step ${i + 1}'s hotspot runs off the screen`)
      if (!h && i < c.walkthrough!.steps.length - 1) fail(where, `walkthrough step ${i + 1} needs a hotspot to reach the next step`)
    })
    c.body?.forEach((b) => {
      if (b.kind === 'figure') pic(where, b.picture)
      if (b.kind === 'video') {
        if (!existsSync(join(process.cwd(), 'public', b.src))) fail(where, `the film ${b.src} is not in public/`)
        pic(`${where} film poster`, b.poster)
      }
      if (b.kind === 'embed') {
        if (!existsSync(join(process.cwd(), 'public', b.src))) fail(where, `the prototype ${b.src} is not in public/`)
        pic(`${where} prototype poster`, b.poster)
      }
    })
    c.impact?.forEach((i) => i.kind === 'measured' && !i.source && fail(where, 'a measured impact needs its source'))
  }
  pic('content/about.ts photo', about.photo)
  about.home.photos.forEach((p, i) => pic(`content/about.ts home photo ${i + 1}`, p))

  // A reel's slide must exist, if its case is on this build. A reel that
  // points at a draft is fine on the public build: the slide just isn't there.
  const cases = Object.fromEntries(work.map((w) => [w.work.id, w.work]))
  for (const { file, reel } of reels) {
    const where = `content/reels/${file}.ts`
    if (reel.id !== file) fail(where, `id "${reel.id}" must match its file name`)
    const keys = new Set(Object.values(cases).flatMap((c) => slidesOf(c).map((s) => s.key)))
    reel.slides.forEach((s, i) => {
      if (s.kind !== 'from') return
      const caseId = s.key.split('/')[0]
      if (cases[caseId] && !keys.has(s.key)) fail(where, `slide ${i + 1} points at "${s.key}", which ${caseId} doesn't have. Rebuild it in /reel/sort/`)
    })
  }
  contrastProblems().forEach((p) => fail('content/themes.ts', p))
  if (problems.length) throw new Error(`Content check failed:\n  ${problems.join('\n  ')}`)
}
