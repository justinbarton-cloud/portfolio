import { chapters } from './about'
import { reels as reelFiles, work } from './registry.generated'
import { buildPool, resolveReel, slidesOf, type Slide } from './slides'
import type { Case, ChapterId, Reel } from './types'

/**
 * The Pages build is the public site, so it only ever holds cases marked
 * `share: 'public'`. Local dev and `npm run check` show everything, with
 * internal cases marked.
 */
export const publicOnly = !!process.env.PAGES_BASE_PATH

/** Every case, newest first, deep cases ahead of light ones on the same date. */
export const allCases: Case[] = work
  .map((w) => w.work)
  .filter((c) => !publicOnly || c.share === 'public')
  .sort((a, b) => (a.date === b.date ? Number(!!b.deep) - Number(!!a.deep) || a.id.localeCompare(b.id) : a.date < b.date ? 1 : -1))

export const caseById: Record<string, Case> = Object.fromEntries(allCases.map((c) => [c.id, c]))

/**
 * The cases the open lists show. A protected case is only ever reached
 * through the vault, where the open site shows its teaser instead, so a
 * preview with drafts reads the way a visitor will see it.
 */
export const listedCases = allCases.filter((c) => c.share !== 'protected')

/** The few cases told in full, which lead the home page. */
export const deepCases = listedCases.filter((c) => c.deep)

export const casesIn = (chapter: ChapterId) => listedCases.filter((c) => c.chapter === chapter)

export const chapterOf = (id: ChapterId) => chapters.find((c) => c.id === id)!

export const tagLabels: Record<Case['tags'][number], string> = {
  'design-leadership': 'Design leadership',
  'product-design': 'Product design',
  systems: 'Systems',
  'ux-architecture': 'UX architecture',
  innovation: 'Innovation',
  accessibility: 'Accessibility',
  ai: 'AI and agents',
  strategy: 'Strategy',
}

/** The next case in reading order, for the foot of a case page. */
export const nextCase = (id: string) => {
  const i = listedCases.findIndex((c) => c.id === id)
  return listedCases[(i + 1) % listedCases.length]
}

// ---------------------------------------------------------------- reels

/** Every slide on this build, from the cases it holds and the reels' own slides. */
export const pool = buildPool(
  allCases,
  reelFiles.map((r) => r.reel),
)

/** A talk that can play here: its saved order of slide keys, and the slides it can draw on. */
export type Talk = {
  id: string
  title: string
  /** The slides as saved, in order. */
  slides: Slide[]
  /** Set on a saved talk that presents one case. */
  case?: string
  /** Set on the talk every case gets from its own slides. */
  fromCase?: string
}

/**
 * The talks that can play here: each saved talk with at least one slide on
 * this build (so a talk built from drafts never shows on the public site),
 * then one for every case, made from the case itself.
 */
export const allReels: Talk[] = [
  ...reelFiles
    .map(({ reel }: { reel: Reel }) => ({
      id: reel.id,
      title: reel.title,
      slides: resolveReel(reel, pool.byKey),
      ...(reel.case && caseById[reel.case] ? { case: reel.case } : {}),
    }))
    .filter((r) => r.slides.some((s) => s.caseId)),
  ...allCases.map((c) => ({ id: `case-${c.id}`, title: c.title, slides: slidesOf(c), fromCase: c.id })),
]
export const reelById: Record<string, Talk> = Object.fromEntries(allReels.map((r) => [r.id, r]))

/** The saved talks that present a case, for its page. */
export const talksFor = (caseId: string) => allReels.filter((r) => r.case === caseId)

/**
 * Everything a talk's player and sorter need: its saved order, and every
 * slide on this build by key, with this talk's own notes in place of a
 * case's where the talk file wrote its own.
 */
export function talkData(id: string) {
  const r = reelById[id]
  const byKey: Record<string, Slide> = { ...pool.byKey }
  for (const s of r?.slides ?? []) byKey[s.key] = s
  return { official: (r?.slides ?? []).map((s) => s.key), byKey }
}

/** The sorter's library (every slide, by case) and the talks it can start from. */
export function talkLibrary() {
  const custom = pool.slides.filter((s) => s.custom).map((s) => s.key)
  const library = [
    ...allCases.map((c) => ({ id: c.id, title: c.title, keys: slidesOf(c).map((s) => s.key) })),
    ...(custom.length ? [{ id: 'custom', title: 'Title and context slides from saved talks', keys: custom }] : []),
  ]
  const starts = allReels.map((r) => ({ id: r.id, title: r.fromCase ? `Case: ${r.title}` : `Talk: ${r.title}`, keys: r.slides.map((s) => s.key) }))
  return { library, starts }
}
