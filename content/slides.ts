/**
 * Cases as slides. Every case already reads top to bottom as a talk, so it
 * becomes one: a cover, a slide per section, a slide per picture, list and
 * quote, the walkthrough and any prototype playing live, then the team and what changed. A
 * section's own paragraphs become the presenter's notes for it, so the case
 * text and the talk never drift apart.
 *
 * Keys are stable across edits: `<case id>/<part>`, where the part names its
 * heading or its picture, not its position. A reel that points at
 * `global-accessibility-hpe/section:the-problem` keeps working when a
 * paragraph is added above it.
 */
import type { Art, Case, Diagram, Impact, Logo, Picture, Point, Reel, ReelSlide, SlideParts, Walkthrough } from './types'

export type SlideKind = 'cover' | 'section' | 'figure' | 'list' | 'quote' | 'stage' | 'embed' | 'video' | 'logos' | 'team' | 'impact' | 'title' | 'context'

export type Slide = {
  key: string
  kind: SlideKind
  /** Its name in the sorter. */
  label: string
  caseId?: string
  caseTitle?: string
  eyebrow?: string
  headline?: string
  lede?: string
  points?: Point[]
  meta?: [string, string][]
  picture?: Picture
  /** A picture drawn in code, in place of a captured one. */
  diagram?: Diagram
  /** A shape behind the words, for place. */
  art?: Art
  /** A line under the picture or diagram, from a talk. */
  caption?: string
  walkthrough?: Walkthrough
  /** A working prototype, live on stage. */
  embed?: { src: string; w: number; h: number; title: string }
  /** A short film, playing on stage. */
  video?: { src: string; w: number; h: number; title: string }
  quote?: { text: string; attribution: string }
  /** A logo wall, each logo with its source. */
  logos?: Logo[]
  team?: NonNullable<Case['team']>
  impact?: Impact[]
  /** Big numbers, from a stats block. */
  stats?: { value: string; label: string }[]
  notes: string
  /** The case's own paragraphs, kept apart from notes so a talk's reading page reads as the case does even where the talk rewrites the notes. */
  prose?: string[]
  /** The section's points came from its list, so paragraphs don't add more. */
  fromList?: boolean
  /** Its list was numbered. */
  numbered?: boolean
  /** A slide written in a reel file rather than drawn from a case, kept so the sorter can write it back. */
  custom?: ReelSlide
  /** The talk wrote this slide's lede, so it shows beside the points rather than giving way to them. */
  ownLede?: true
  /** A case's slide as a talk changed it, kept so Copy as code keeps the change. */
  from?: Extract<ReelSlide, { kind: 'from' }>
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48)
const fileOf = (src: string) => (src.split('/').pop() ?? src).replace(/\.[a-z]+$/i, '')
/** Imported headings can carry invisible joiners and a trailing colon. A slide wants neither. */
const clean = (t: string) => t.replace(/[\u200B-\u200D\uFEFF]/g, '').replace(/:\s*$/, '').trim()
const firstSentence = (t: string) => (t.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? t).trim()

/** Every slide a case can give, in reading order. */
export function slidesOf(c: Case): Slide[] {
  const out: Slide[] = []
  const seen = new Set<string>()
  const add = (s: Omit<Slide, 'caseId' | 'caseTitle'>) => {
    let key = s.key
    for (let n = 2; seen.has(key); n++) key = `${s.key}~${n}`
    seen.add(key)
    const slide: Slide = { ...s, key, caseId: c.id, caseTitle: c.title }
    out.push(slide)
    return slide
  }

  const cover = add({
    key: `${c.id}/cover`,
    kind: 'cover',
    label: `Cover: ${c.title}`,
    eyebrow: c.company,
    headline: c.title,
    lede: c.summary,
    meta: [
      ['My role', c.role],
      ['Timeline', c.timeframe],
    ],
    picture: c.cover,
    notes: c.summary,
  })
  if (c.walkthrough)
    add({
      key: `${c.id}/stage`,
      kind: 'stage',
      label: `Walkthrough: ${c.title}`,
      eyebrow: c.company,
      headline: c.title,
      walkthrough: c.walkthrough,
      notes: c.walkthrough.steps.map((s, i) => `${i + 1}. ${s.title}. ${s.caption}`).join('\n'),
    })

  let section: Slide | null = null
  let at = 'intro'
  for (const b of c.body ?? []) {
    if (b.kind === 'h') {
      at = slug(b.text)
      section = add({ key: `${c.id}/section:${at}`, kind: 'section', label: clean(b.text), eyebrow: c.company, headline: clean(b.text), notes: '' })
    } else if (b.kind === 'p') {
      const target = section ?? cover
      target.prose = [...(target.prose ?? []), b.text]
      target.notes = target === cover && target.notes === c.summary ? b.text : `${target.notes}${target.notes ? '\n\n' : ''}${b.text}`
      if (section) {
        // Each paragraph gives the slide one point: its first sentence. A list, if the section has one, wins.
        if (!section.lede) section.lede = firstSentence(b.text)
        else if (!section.fromList && (section.points?.length ?? 0) < 4) section.points = [...(section.points ?? []), { text: firstSentence(b.text) }]
      }
    } else if (b.kind === 'stats') {
      if (section) section.stats = b.items
      else cover.stats = b.items
    } else if (b.kind === 'diagram' && section && !section.picture && !section.diagram) {
      section.diagram = b.diagram
    } else if (b.kind === 'art' && section) {
      section.art = b.art
    } else if (b.kind === 'figure' && section && !section.picture) {
      // A section's first picture sits on its own slide, beside its points.
      section.picture = b.picture
    } else if (b.kind === 'figure') {
      add({
        key: `${c.id}/figure:${fileOf(b.picture.src)}`,
        kind: 'figure',
        label: b.picture.caption ?? b.picture.alt,
        picture: b.picture,
        lede: b.picture.caption,
        notes: b.picture.caption ?? b.picture.alt,
      })
    } else if (b.kind === 'embed') {
      add({
        key: `${c.id}/embed:${slug(b.title)}`,
        kind: 'embed',
        label: `Live: ${b.title}`,
        embed: { src: b.src, w: b.w, h: b.h, title: b.title },
        picture: b.poster,
        lede: b.caption,
        notes: `Live demo. ${b.caption ?? b.title}`,
      })
    } else if (b.kind === 'video') {
      add({
        key: `${c.id}/video:${slug(b.title)}`,
        kind: 'video',
        label: `Film: ${b.title}`,
        video: { src: b.src, w: b.w, h: b.h, title: b.title },
        picture: b.poster,
        lede: b.caption,
        notes: `Play the film. ${b.caption ?? b.title}`,
      })
    } else if (b.kind === 'logos' && b.items.length === 1) {
      // One logo is its section's mark: it rides along so a talk's reading page can show it there.
      if (section) section.logos = b.items
    } else if (b.kind === 'logos' && b.items.length > 1) {
      // One logo is a section's mark and stays on the page; a wall gets its own slide.
      add({
        key: `${c.id}/logos:${slug(b.title)}`,
        kind: 'logos',
        label: `Logos: ${b.title}`,
        eyebrow: c.company,
        headline: b.title,
        lede: b.caption,
        logos: b.items,
        notes: b.caption ?? b.title,
      })
    } else if (b.kind === 'list') {
      const points = b.items.map((i) => ({ lead: i.lead, text: i.text, icon: i.icon }))
      const notes = b.items.map((i) => `${i.lead ? `${i.lead}. ` : ''}${i.text}`).join('\n')
      if (section) {
        section.points = points
        section.fromList = true
        section.numbered = !!b.ordered
        section.notes = `${section.notes}${section.notes ? '\n\n' : ''}${notes}`
      } else
        add({ key: `${c.id}/list:${at}`, kind: 'list', label: `${c.title}, the list`, eyebrow: c.company, headline: c.title, points, notes })
    } else if (b.kind === 'quote') {
      add({
        key: `${c.id}/quote:${at}`,
        kind: 'quote',
        label: `Quote: ${b.attribution}`,
        quote: { text: b.text, attribution: b.attribution },
        notes: b.text,
      })
    }
  }

  if (c.team?.length)
    add({
      key: `${c.id}/team`,
      kind: 'team',
      label: 'The team',
      eyebrow: c.company,
      headline: 'The team',
      team: c.team,
      notes: c.team.map((m) => `${m.name}, ${m.role}. ${m.did}`).join('\n'),
    })
  if (c.impact?.length)
    add({
      key: `${c.id}/impact`,
      kind: 'impact',
      label: 'What changed',
      eyebrow: c.company,
      headline: 'What changed',
      impact: c.impact,
      notes: c.impact.map((i) => (i.kind === 'measured' ? `${i.text} (${i.source})` : i.text)).join('\n'),
    })
  return out
}

const pointsOf = (points?: (string | Point)[]) => points?.map((p) => (typeof p === 'string' ? { text: p } : p))

/** A reel's own parts, as a slide's. */
const partsOf = (p: SlideParts) => ({
  lede: p.lede,
  points: pointsOf(p.points),
  picture: p.picture,
  diagram: p.diagram,
  stats: p.stats,
  art: p.art,
  caption: p.caption,
})

/** A slide written in a reel file, as a slide. */
const customSlide = (reelId: string, s: ReelSlide, i: number): Slide | null =>
  s.kind === 'title'
    ? { key: `reel:${reelId}/${i}`, kind: 'title', label: s.headline, eyebrow: s.eyebrow, headline: s.headline, lede: s.deck, notes: s.notes ?? '', custom: s }
    : s.kind === 'context'
      ? { key: `reel:${reelId}/${i}`, kind: 'context', label: s.headline, eyebrow: s.eyebrow, headline: s.headline, ...partsOf(s), notes: s.notes ?? '', custom: s }
      : null

/** A case's slide with a talk's changes laid over it. undefined keeps the case's part; null takes it away. */
function overlay(found: Slide, o: Extract<ReelSlide, { kind: 'from' }>): Slide {
  const out: Slide = { ...found, from: o }
  const set = <K extends keyof Slide>(k: K, v: Slide[K] | null | undefined) => {
    if (v === null) delete out[k]
    else if (v !== undefined) out[k] = v
  }
  set('notes', o.notes)
  set('eyebrow', o.eyebrow)
  set('headline', o.headline)
  set('lede', o.lede)
  set('points', o.points === null ? null : pointsOf(o.points))
  set('picture', o.picture)
  set('diagram', o.diagram)
  set('stats', o.stats)
  set('art', o.art)
  set('caption', o.caption)
  set('walkthrough', o.walkthrough)
  // New points are the talk's own, so they show whatever the case's paragraphs said.
  if (o.points) out.fromList = true
  // A slide's words changed, so the reading page reads them, not the case's paragraphs.
  if (o.lede !== undefined || o.points !== undefined) out.prose = o.lede ? [o.lede] : []
  if (o.lede) out.ownLede = true
  return out
}

/** Every slide there is: each case's, then each reel's own title and context slides. */
export function buildPool(cases: Case[], reels: Reel[]) {
  const slides = [...cases.flatMap(slidesOf), ...reels.flatMap((r) => r.slides.map((s, i) => customSlide(r.id, s, i)).filter((s): s is Slide => !!s))]
  return { slides, byKey: Object.fromEntries(slides.map((s) => [s.key, s])) as Record<string, Slide> }
}

/** A reel's slides, in its order. Slides whose case isn't on this build are skipped. */
export function resolveReel(r: Reel, byKey: Record<string, Slide>): Slide[] {
  return r.slides.flatMap((s, i) => {
    if (s.kind !== 'from') return [byKey[`reel:${r.id}/${i}`]]
    const found = byKey[s.key]
    return found ? [overlay(found, s)] : []
  })
}

/** The running order as a reel file's slides, for the sorter's Copy as code. */
export function toReelSlides(order: string[], byKey: Record<string, Slide>): ReelSlide[] {
  return order.flatMap((k) => {
    const s = byKey[k]
    if (!s) return []
    return [s.custom ?? s.from ?? { kind: 'from' as const, key: k }]
  })
}
