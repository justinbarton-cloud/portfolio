'use client'

import type { Slide } from '../../../content/slides'
import type { Block, Point } from '../../../content/types'
import { CaseBody } from '../CaseBody'
import { Diagram } from '../Diagram'
import { Pic } from '../Pic'
import { Stage } from '../Stage'

/*
 * A sealed talk as a page to read, which is where its link lands. The slides
 * carry everything the cases do, so the page reads each one the way its case
 * page would: a case's cover opens a chapter, its sections, pictures, films
 * and the live demo run through the same layout as a case, and the talk's own
 * title and context slides join them in order. Sections read from the case's
 * own paragraphs, never the talk track, so "live demo, right here" stays in
 * the presenter's notes. A picture the talk shows twice shows once, where it
 * sits beside its words.
 */
type Props = { title: string; slides: Slide[]; onPresent: () => void }

const textCol = 'max-w-[40rem]'

/** "A team of leads: a design lead close to..." becomes a card led by "A team of leads", when every point reads that way. */
const pointsOf = (points: Point[]): Point[] => {
  const split = points.map((p) => {
    if (p.lead) return p
    const m = p.text.match(/^([^:]{3,60}):\s+(.+)$/)
    return m ? { lead: m[1], text: m[2].replace(/^./, (c) => c.toUpperCase()) } : null
  })
  return split.every((p): p is Point => !!p) ? split : points
}

/** Every picture a slide shows, by address. */
const picsOf = (s: Slide) => [s.picture?.src, ...(s.walkthrough?.steps.map((x) => x.screen.src) ?? [])].filter(Boolean) as string[]

/** What a slide shows beside its words, as a block: its picture, else its diagram, else its art. */
const visualOf = (s: Slide, pic: Slide['picture']): Block[] =>
  pic ? [{ kind: 'figure', picture: pic }] : s.diagram ? [{ kind: 'diagram', diagram: s.diagram }] : s.art ? [{ kind: 'art', art: s.art }] : []

/** A case's slide as the blocks its case page would show, leaving out pictures already shown. */
function blocksOf(s: Slide, shown: Set<string>): Block[] {
  const pic = s.picture && !shown.has(s.picture.src) ? s.picture : undefined
  if (pic) shown.add(pic.src)
  switch (s.kind) {
    case 'section':
      return [
        { kind: 'h', text: s.headline ?? s.label },
        ...(s.logos?.length === 1 ? [{ kind: 'logos' as const, title: s.logos[0].name, items: s.logos }] : []),
        ...(s.prose ?? []).map((text) => ({ kind: 'p' as const, text })),
        ...(s.fromList && s.points?.length ? [{ kind: 'list' as const, ...(s.numbered ? { ordered: true as const } : {}), items: s.points }] : []),
        ...(s.stats?.length ? [{ kind: 'stats' as const, items: s.stats }] : []),
        ...visualOf(s, pic),
      ]
    case 'figure':
      return pic ? [{ kind: 'figure', picture: pic }] : []
    case 'embed':
      return s.embed ? [{ kind: 'embed', ...s.embed, caption: s.lede, poster: s.picture }] : []
    case 'video':
      return s.video && s.picture ? [{ kind: 'video', ...s.video, caption: s.lede, poster: s.picture }] : []
    case 'quote':
      return s.quote ? [{ kind: 'quote', ...s.quote }] : []
    case 'logos':
      return s.logos?.length ? [{ kind: 'logos', title: s.headline ?? s.label, caption: s.lede, items: s.logos }] : []
    case 'list':
      return s.points?.length ? [{ kind: 'list', items: s.points }] : []
    case 'impact':
      return s.impact?.length
        ? [{ kind: 'h', text: 'What changed' }, { kind: 'list', items: s.impact.map((i) => ({ text: i.kind === 'measured' ? `${i.text} (${i.source})` : i.text })) }]
        : []
    default:
      return []
  }
}

/** A title slide's notes, unless they open the way its deck does, so the page doesn't say the same line twice. */
const notesBeyond = (notes?: string, deck?: string) => {
  const first = deck?.split(/(?<=[.?!])\s/)[0]?.trim()
  return notes && !(first && notes.trim().startsWith(first)) ? notes : undefined
}

const Paras = ({ text }: { text?: string }) =>
  text
    ? text
        .split(/\n+/)
        .filter(Boolean)
        .map((t, i) => (
          <p key={i} className="text-[19px] leading-[1.7] text-ink-soft">
            {t}
          </p>
        ))
    : null

export function TalkPage({ title, slides, onPresent }: Props) {
  const onPage = slides.filter((s) => !(s.custom && 'page' in s.custom && s.custom.page === false))
  const opener = onPage[0]?.kind === 'title' ? onPage[0] : null
  const rest = opener ? onPage.slice(1) : onPage

  // A cover's picture waits for the section that shows it with its words, if one follows.
  const later = rest.map((_, i) => new Set(rest.slice(i + 1).flatMap(picsOf)))
  const shown = new Set<string>()
  const out: React.ReactNode[] = []
  let run: Block[] = []
  const flush = (key: string) => {
    if (run.length) out.push(<CaseBody key={`run-${key}`} blocks={run} />)
    run = []
  }

  rest.forEach((s, i) => {
    if (s.kind === 'cover') {
      flush(s.key)
      const pic = s.picture && !later[i].has(s.picture.src) && !shown.has(s.picture.src) ? s.picture : undefined
      if (pic) shown.add(pic.src)
      out.push(
        <header key={s.key} className="border-t border-rule pt-14">
          <p className="kicker">{s.eyebrow}</p>
          <h2 className="display mt-3 max-w-[22ch] text-[36px] text-ink sm:text-[48px]">{s.headline}</h2>
          {s.lede ? <p className="mt-5 max-w-[38em] text-[20px] leading-relaxed text-ink-soft">{s.lede}</p> : null}
          {s.meta?.length ? (
            <dl className="mt-8 grid max-w-[760px] grid-cols-2 gap-6">
              {s.meta.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[15px] text-ink-faint">{k}</dt>
                  <dd className="mt-1 text-[17px] font-semibold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          ) : null}
          {s.prose?.length ? (
            <div className="mt-8 max-w-[40rem] space-y-5">
              {s.prose.map((t, j) => (
                <p key={j} className="text-[19px] leading-[1.7] text-ink-soft">
                  {t}
                </p>
              ))}
            </div>
          ) : null}
          {s.diagram ? (
            <div className="mt-10 max-w-[44rem]">
              <Diagram d={s.diagram} />
            </div>
          ) : pic ? (
            // At its own proportions, never cropped, and never taller than the window.
            <div className="mt-10 overflow-hidden rounded-[var(--radius)] bg-raised ring-1 ring-rule" style={{ maxWidth: `min(100%, calc(72vh * ${pic.w / pic.h}))` }}>
              <Pic p={pic} sizes="(min-width: 1240px) 1160px, 100vw" />
            </div>
          ) : null}
        </header>,
      )
    } else if (s.kind === 'stage' && s.walkthrough) {
      flush(s.key)
      s.walkthrough.steps.forEach((x) => shown.add(x.screen.src))
      // Never taller than the window, so a screen and its caption read without scrolling.
      out.push(
        <div key={s.key} style={{ maxWidth: 'min(100%, calc((100vh - 280px) * 16 / 9))' }}>
          <Stage w={s.walkthrough} label={s.headline ?? title} />
        </div>,
      )
    } else if (s.kind === 'title') {
      flush(s.key)
      out.push(
        // A chapter opens the way its slide does: the warm bar, its kicker, then the headline.
        <section key={s.key} className="border-t border-rule pt-14">
          <span aria-hidden className="block h-1.5 w-16 rounded-full bg-accent-2" />
          {s.eyebrow ? <p className="kicker mt-6">{s.eyebrow}</p> : null}
          <h2 className={`display max-w-[22ch] text-[36px] text-ink sm:text-[48px] ${s.eyebrow ? 'mt-3' : 'mt-6'}`}>{s.headline}</h2>
          {s.lede ? <p className="mt-5 max-w-[38em] text-[20px] leading-relaxed text-pretty text-ink-soft">{s.lede}</p> : null}
          {notesBeyond(s.notes, s.lede) ? <div className="mt-8 max-w-[40rem] space-y-5"><Paras text={notesBeyond(s.notes, s.lede)} /></div> : null}
        </section>,
      )
    } else if (s.kind === 'context') {
      flush(s.key)
      const pic = s.picture && !shown.has(s.picture.src) ? s.picture : undefined
      if (pic) shown.add(pic.src)
      // The lede, the notes and the points read beside the slide's picture, as a case section would.
      const blocks: Block[] = [
        ...(s.lede ? [{ kind: 'p' as const, text: s.lede }] : []),
        ...(s.notes ? s.notes.split(/\n+/).filter(Boolean).map((text) => ({ kind: 'p' as const, text })) : []),
        ...(s.points?.length ? [{ kind: 'list' as const, items: pointsOf(s.points) }] : []),
        ...(s.stats?.length ? [{ kind: 'stats' as const, items: s.stats }] : []),
        ...visualOf(s, pic),
      ]
      out.push(
        <section key={s.key} className="space-y-6 pt-6">
          <div className={textCol}>
            {s.eyebrow ? <p className="kicker">{s.eyebrow}</p> : null}
            <h2 className="display mt-3 text-[28px] text-ink sm:text-[34px]">{s.headline}</h2>
          </div>
          <CaseBody blocks={blocks} />
        </section>,
      )
    } else if (s.kind === 'team' && s.team?.length) {
      flush(s.key)
      out.push(
        <section key={s.key} className={textCol}>
          <h2 className="display text-[28px] text-ink sm:text-[32px]">The team</h2>
          <ul className="mt-6">
            {s.team.map((m) => (
              <li key={m.name} className="border-t border-rule py-4">
                <p className="text-[18px] text-ink">
                  <span className="font-semibold">{m.name}</span>
                  <span className="text-ink-faint">, {m.role}</span>
                </p>
                <p className="mt-1 text-[17px] leading-relaxed text-ink-soft">{m.did}</p>
              </li>
            ))}
          </ul>
        </section>,
      )
    } else {
      const blocks = blocksOf(s, shown)
      // Two cases in a row that both end on "What changed" read as one section, under one heading.
      const lastH = run.findLast((b) => b.kind === 'h')
      if (blocks[0]?.kind === 'h' && lastH?.kind === 'h' && lastH.text === blocks[0].text) blocks.shift()
      run.push(...blocks)
    }
  })
  flush('end')

  return (
    <main className="pt-16 sm:pt-24">
      <header className="mx-auto max-w-[1240px] px-6 sm:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="kicker">{title}</p>
          <button
            type="button"
            onClick={onPresent}
            className="press inline-flex items-center gap-2 rounded-[min(var(--radius),999px)] bg-action px-5 py-2.5 text-[16px] font-semibold text-on-action"
          >
            <svg aria-hidden viewBox="0 0 24 24" className="size-4" fill="currentColor">
              <path d="M7 4.5v15l13-7.5z" />
            </svg>
            Present it
          </button>
        </div>
        <h1 className="display mt-6 max-w-[20ch] text-[40px] text-ink sm:text-[56px] lg:text-[68px]">{opener?.headline ?? title}</h1>
        {opener?.lede ? <p className="mt-6 max-w-[38em] text-[21px] leading-relaxed text-ink-soft">{opener.lede}</p> : null}
        {opener?.notes ? <div className="mt-8 max-w-[40rem] space-y-5"><Paras text={opener.notes} /></div> : null}
      </header>
      <article className="mx-auto mt-16 max-w-[1240px] space-y-16 px-6 sm:px-10">{out}</article>
    </main>
  )
}
