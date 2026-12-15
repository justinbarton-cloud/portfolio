import { embedSrc } from '../../content/base'
import type { Block } from '../../content/types'
import { Art } from './reel/Art'
import { Diagram } from './Diagram'
import { Embed } from './Embed'
import { FullSize } from './FullSize'
import { Icon } from './Icon'
import { Logos } from './Logos'
import { Pic } from './Pic'

/*
 * A case's body, set to be scanned before it's read. Sections come in a few
 * shapes, picked from what each one holds, so a long case never turns into
 * a wall of text:
 *
 *   - Runs of one-paragraph sections (a problem, then a solution) sit side
 *     by side as short cards.
 *   - A section with one picture puts its text on the left and the picture
 *     on the right, every time.
 *   - Lists with a lead on every item become cards; numbered lists become
 *     big numbered steps; stats become large numbers.
 *   - Figures, films and live prototypes run the full width of the page.
 *
 * Every word starts on one left edge, the same one as the case's title, and
 * every picture spans the page from that edge. Nothing is centered, so the
 * eye never has to find where the next line begins.
 */
type Section = { h?: string; blocks: Block[] }

const sectionsOf = (blocks: Block[]) => {
  const out: Section[] = [{ blocks: [] }]
  for (const b of blocks) {
    if (b.kind === 'h') out.push({ h: b.text, blocks: [] })
    else out[out.length - 1].blocks.push(b)
  }
  return out.filter((s) => s.h || s.blocks.length)
}
const isBrief = (s: Section) => !!s.h && s.blocks.length === 1 && s.blocks[0].kind === 'p'
const isVisual = (b: Block) => b.kind === 'figure' || b.kind === 'diagram' || b.kind === 'art' || b.kind === 'embed' || b.kind === 'video' || (b.kind === 'logos' && b.items.length > 1)
/** One picture, and some words to set beside it. */
const isPaired = (s: Section) => {
  const vis = s.blocks.filter(isVisual)
  const wide = vis[0]?.kind === 'diagram' && vis[0].diagram.kind === 'phases'
  return vis.length === 1 && !wide && (vis[0].kind === 'figure' || vis[0].kind === 'diagram' || vis[0].kind === 'art') && s.blocks.some((b) => b.kind === 'p' || b.kind === 'list') && s.blocks.length <= 6
}
/** Cards run three to a row unless pairs fill every row, so none is left alone. */
const inThrees = (n: number) => !(n % 2 === 0 && n % 3 !== 0)
const isCards = (b: Block) => b.kind === 'list' && !b.ordered && b.items.length > 1 && b.items.every((it) => it.lead)
const clean = (t: string) => t.replace(/[\u200B-\u200D\uFEFF]/g, '').replace(/:\s*$/, '').trim()

/** "2. Teaching accessibility" splits into its step number and its words. */
const stepOf = (t: string) => {
  const m = clean(t).match(/^(\d{1,2})\.\s+(.+)$/)
  return m ? { n: m[1].padStart(2, '0'), text: m[2] } : null
}

/** A heading's words, with a step number in the accent color when it has one. */
const HeadText = ({ text }: { text: string }) => {
  const step = stepOf(text)
  return step ? (
    <>
      <span className="mr-3 text-accent tabular-nums">{step.n}</span>
      {step.text}
    </>
  ) : (
    <>{clean(text)}</>
  )
}

const Heading = ({ text, wide }: { text: string; wide?: boolean }) => (
  <h2 className={`display pt-12 text-[28px] text-ink first:pt-0 sm:text-[34px] ${wide ? 'max-w-[1160px]' : 'max-w-[40rem]'}`}>
    <HeadText text={text} />
  </h2>
)

function Text({ b, narrow }: { b: Block; narrow?: boolean }) {
  switch (b.kind) {
    case 'p':
      return <p className="text-[19px] leading-[1.7] text-ink-soft">{b.text}</p>
    case 'list': {
      const cards = !b.ordered && b.items.length > 1 && b.items.every((it) => it.lead)
      if (b.ordered)
        return (
          <ol className="space-y-6">
            {b.items.map((it, j) => (
              <li key={j} className="grid grid-cols-[3.25rem_1fr] gap-4">
                <span className="display text-[34px] leading-none text-accent tabular-nums">{String(j + 1).padStart(2, '0')}</span>
                <p className="text-[18px] leading-[1.65] text-ink-soft">
                  {it.lead ? <span className="block text-[19px] font-semibold text-ink">{it.lead}</span> : null}
                  {it.text}
                </p>
              </li>
            ))}
          </ol>
        )
      if (cards)
        return (
          <ul className={`grid gap-4 ${narrow ? '' : inThrees(b.items.length) ? 'md:grid-cols-3' : 'sm:grid-cols-2'}`}>
            {b.items.map((it, j) => (
              <li key={j} className="rounded-[var(--radius)] bg-raised p-5 ring-1 ring-rule">
                {it.icon ? (
                  <span className="mb-4 grid size-10 place-items-center rounded-full bg-paper text-accent ring-1 ring-rule">
                    <Icon name={it.icon} size={22} />
                  </span>
                ) : null}
                <p className="text-[18px] font-semibold leading-snug text-ink">{it.lead}</p>
                <p className="mt-2 text-[16px] leading-[1.6] text-ink-soft">{it.text}</p>
              </li>
            ))}
          </ul>
        )
      return (
        <ul className="space-y-3">
          {b.items.map((it, j) => (
            <li key={j} className={`grid gap-2 ${it.icon ? 'grid-cols-[2rem_1fr] gap-3' : 'grid-cols-[1.25rem_1fr]'}`}>
              {it.icon ? (
                <span className="mt-[0.2em] text-accent">
                  <Icon name={it.icon} size={24} />
                </span>
              ) : (
                <span aria-hidden className="mt-[0.7em] size-2 rounded-full bg-accent" />
              )}
              <p className="text-[19px] leading-[1.65] text-ink-soft">
                {it.lead ? <span className="font-semibold text-ink">{it.lead}. </span> : null}
                {it.text}
              </p>
            </li>
          ))}
        </ul>
      )
    }
    case 'stats':
      return (
        <dl className={`grid gap-x-8 gap-y-6 ${b.items.length === 3 ? 'grid-cols-3' : b.items.length > 2 && !narrow ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2'}`}>
          {b.items.map((it, j) => (
            <div key={j} className="border-t-2 border-accent pt-3">
              <dt className="sr-only">{it.label}</dt>
              <dd>
                <span className={`display block leading-none text-accent-2 ${narrow ? 'text-[34px] sm:text-[40px]' : 'text-[44px] sm:text-[52px]'}`}>{it.value}</span>
                <span className="mt-2 block text-[15px] leading-snug text-ink-soft">{it.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      )
    case 'logos':
      // One logo is the mark of the customer the section is about, so it sits with the words.
      return <Logos items={b.items} caption={b.caption} />
    case 'quote':
      return (
        <blockquote className="border-l-2 border-accent pl-6">
          <p className="text-[24px] leading-[1.5] text-ink">&ldquo;{b.text}&rdquo;</p>
          <footer className="mt-3 text-[14px] text-ink-faint">{b.attribution}</footer>
        </blockquote>
      )
    default:
      return null
  }
}

function Visual({ b }: { b: Block }) {
  switch (b.kind) {
    case 'figure':
      return (
        <figure className="py-2">
          <div className="overflow-hidden rounded-[var(--radius)] bg-raised ring-1 ring-rule">
            <Pic p={b.picture} sizes="(min-width: 1240px) 1160px, 100vw" />
          </div>
          {b.picture.caption ? <figcaption className="mt-3 max-w-[40rem] text-[15px] leading-relaxed text-ink-faint">{b.picture.caption}</figcaption> : null}
        </figure>
      )
    case 'diagram':
      return (
        <div className="max-w-[52rem] py-2">
          <Diagram d={b.diagram} />
        </div>
      )
    case 'art':
      return <Art name={b.art} className="h-auto w-full max-w-[40rem]" />
    case 'video':
      return (
        <figure className="py-2">
          <video
            src={embedSrc(b.src)}
            poster={embedSrc(b.poster.src)}
            controls
            playsInline
            preload="metadata"
            aria-label={b.title}
            className="block w-full rounded-[var(--radius)] bg-raised ring-1 ring-rule"
            style={{ aspectRatio: `${b.w} / ${b.h}` }}
          />
          {b.caption ? <figcaption className="mt-3 max-w-[40rem] text-[15px] leading-relaxed text-ink-faint">{b.caption}</figcaption> : null}
        </figure>
      )
    case 'logos':
      return <Logos items={b.items} caption={b.caption} />
    case 'embed':
      return (
        <figure className="py-2">
          <Embed src={b.src} w={b.w} h={b.h} title={b.title} className="rounded-[var(--radius)] bg-raised ring-1 ring-rule" />
          <figcaption className="mt-3 flex max-w-[40rem] flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[15px] leading-relaxed text-ink-faint">
            <span className="min-w-0 flex-1">{b.caption}</span>
            <FullSize src={b.src} title={b.title} />
          </figcaption>
        </figure>
      )
    default:
      return null
  }
}

/** A section's blocks in order: words in the reading column, visuals wider. */
function Flow({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) =>
        isVisual(b) ? (
          <Visual key={i} b={b} />
        ) : (
          // A card keeps about the same width either way: a row of three spans the page, a pair doesn't.
          <div key={i} className={isCards(b) && b.kind === 'list' && inThrees(b.items.length) ? '' : isCards(b) || b.kind === 'stats' ? 'max-w-[52rem]' : 'max-w-[40rem]'}>
            <Text b={b} />
          </div>
        ),
      )}
    </>
  )
}

export function CaseBody({ blocks }: { blocks: Block[] }) {
  const sections = sectionsOf(blocks)
  const out: React.ReactNode[] = []
  for (let i = 0; i < sections.length; i++) {
    const s = sections[i]
    // A run of one-paragraph sections: short cards, side by side.
    if (isBrief(s) && sections[i + 1] && isBrief(sections[i + 1])) {
      const run: Section[] = []
      while (sections[i] && isBrief(sections[i])) run.push(sections[i++])
      i--
      out.push(
        <div key={`brief-${i}`} className={`grid gap-5 pt-6 ${run.length > 2 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
          {run.map((r, j) => (
            <section key={j} className="rounded-[var(--radius)] bg-raised p-7 ring-1 ring-rule">
              <h2 className="kicker">{clean(r.h!)}</h2>
              <p className="mt-3 text-[18px] leading-[1.65] text-ink-soft">{(r.blocks[0] as { text: string }).text}</p>
            </section>
          ))}
        </div>,
      )
      continue
    }
    // One picture: the words on the left, the picture on the right, always.
    if (isPaired(s)) {
      const vis = s.blocks.find(isVisual) as Extract<Block, { kind: 'figure' | 'diagram' | 'art' }>
      const words = s.blocks.filter((b) => !isVisual(b))
      out.push(
        <section key={i} className="grid items-start gap-x-12 gap-y-6 pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="space-y-5">
            {s.h ? (
              <h2 className="display text-[28px] text-ink sm:text-[34px]">
                <HeadText text={s.h} />
              </h2>
            ) : null}
            {words.map((b, j) => (
              <Text key={j} b={b} narrow />
            ))}
          </div>
          {vis.kind === 'diagram' ? (
            <div className="lg:sticky lg:top-24">
              <Diagram d={vis.diagram} />
            </div>
          ) : vis.kind === 'art' ? (
            <Art name={vis.art} className="h-auto w-full" />
          ) : (
            <figure className="lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-[var(--radius)] bg-raised ring-1 ring-rule">
                <Pic p={vis.picture} sizes="(min-width: 1080px) 620px, 100vw" />
              </div>
              {vis.picture.caption ? <figcaption className="mt-3 text-[15px] leading-relaxed text-ink-faint">{vis.picture.caption}</figcaption> : null}
            </figure>
          )}
        </section>,
      )
      continue
    }
    // A heading with nothing under it ("Approach") introduces the steps after it.
    if (s.h && !s.blocks.length) {
      out.push(
        <div key={i} className="flex items-center gap-4 pt-10">
          <h2 className="kicker shrink-0">{clean(s.h)}</h2>
          <span aria-hidden className="h-px flex-1 bg-rule" />
        </div>,
      )
      continue
    }
    out.push(
      <section key={i} className="space-y-6">
        {s.h ? <Heading text={s.h} /> : null}
        <Flow blocks={s.blocks} />
      </section>,
    )
  }
  return <div className="space-y-10">{out}</div>
}
