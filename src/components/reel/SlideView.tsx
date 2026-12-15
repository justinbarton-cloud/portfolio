'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import type { Slide } from '../../../content/slides'
import type { IconName } from '../../../content/types'
import { embedSrc } from '../../../content/base'
import { Diagram } from '../Diagram'
import { Embed } from '../Embed'
import { Icon } from '../Icon'
import { LogoTile } from '../Logos'
import { Pic } from '../Pic'
import { Stage } from '../Stage'
import { Art } from './Art'

/*
 * A slide, laid out once on a 1600 by 900 canvas and scaled to whatever holds
 * it: the full screen, the presenter's previews, or a thumbnail in the
 * sorter. Everything is drawn from the theme's tokens, so a talk changes look
 * with the site. On stage the slide is see-through, so the theme's light and
 * motif show behind it; a thumbnail gets the page colour instead.
 */
export const W = 1600
export const H = 900

/** Scales a fixed canvas to fit its box, centred, keeping 16:9. */
export function Fit({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setScale(Math.min(e.contentRect.width / W, e.contentRect.height / H)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  return (
    <div ref={box} className={`relative overflow-hidden ${className}`}>
      <div
        className="absolute top-1/2 left-1/2"
        style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})`, visibility: scale ? 'visible' : 'hidden' }}
      >
        {children}
      </div>
    </div>
  )
}

const Eyebrow = ({ children }: { children?: React.ReactNode }) =>
  children ? (
    <p className="kicker" style={{ fontSize: 'calc(var(--label-size) * 1.9)' }}>
      {children}
    </p>
  ) : null

/** One slide at canvas size. `still` turns off anything interactive, for previews. */
export function SlideView({ s, still }: { s: Slide; still?: boolean }) {
  return (
    <div className={`relative h-full w-full overflow-hidden text-ink ${still ? 'bg-paper' : ''}`} style={{ padding: 96 }}>
      {s.art ? <Art name={s.art} className="absolute inset-y-0 right-0 h-full w-[62%]" /> : null}
      <div className="relative h-full">{render(s, still)}</div>
    </div>
  )
}

function render(s: Slide, still?: boolean) {
  switch (s.kind) {
    case 'title':
      // Every title slide opens in the same place, low on the left under a warm bar, so a chapter starts where the last one did whatever its length.
      return (
        <div className="flex h-full flex-col justify-end pb-4">
          <span aria-hidden className="block h-2 w-28 rounded-full bg-accent-2" />
          {s.eyebrow ? (
            <div className="mt-9">
              <Eyebrow>{s.eyebrow}</Eyebrow>
            </div>
          ) : null}
          <h1 className={`display max-w-[15ch] text-[112px] leading-[1.02] ${s.eyebrow ? 'mt-5' : 'mt-9'}`}>{s.headline}</h1>
          {s.lede ? <p className="mt-9 max-w-[34ch] text-[36px] leading-snug text-pretty text-ink-soft">{s.lede}</p> : null}
        </div>
      )
    case 'cover': {
      const wide = s.picture && s.picture.w / s.picture.h > 1.1
      return (
        <div className={`grid h-full items-center gap-16 ${s.diagram || wide ? 'grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]' : 'grid-cols-[1fr_auto]'}`}>
          <div>
            <Eyebrow>{s.eyebrow}</Eyebrow>
            <h1 className={`display mt-6 max-w-[16ch] leading-[1.04] ${s.diagram || wide ? 'text-[64px]' : 'text-[80px]'}`}>{s.headline}</h1>
            {s.lede ? <p className={`mt-8 max-w-[34ch] leading-snug text-pretty text-ink-soft ${s.diagram || wide ? 'text-[26px]' : 'text-[32px]'}`}>{s.lede}</p> : null}
            {s.meta ? (
              <dl className="mt-12 flex gap-16">
                {s.meta.map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[22px] text-ink-faint">{k}</dt>
                    <dd className="mt-1 max-w-[18ch] text-[26px] font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
          {s.diagram ? (
            <Diagram d={s.diagram} slide still={still} />
          ) : s.picture ? (
            <Framed s={s} still={still} max={wide ? 700 : 640} />
          ) : null}
        </div>
      )
    }
    case 'section':
    case 'context':
    case 'list':
      return <Content s={s} still={still} />
    case 'figure':
      return (
        <div className="absolute inset-[48px] flex flex-col">
          <div className="relative min-h-0 flex-1 overflow-hidden rounded-[var(--radius)] bg-raised">
            {s.picture ? <Pic p={s.picture} sizes={still ? '400px' : '1500px'} className="absolute inset-0 h-full object-contain" /> : null}
          </div>
          {s.lede ? <p className="mt-6 max-w-[60ch] text-[26px] leading-snug text-pretty text-ink-soft">{s.lede}</p> : null}
        </div>
      )
    case 'logos':
      return (
        <div className="flex h-full flex-col justify-center">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h2 className="display mt-4 max-w-[26ch] text-[56px] leading-[1.06]">{s.headline}</h2>
          {s.lede ? <p className="mt-6 max-w-[48ch] text-[28px] leading-snug text-pretty text-ink-soft">{s.lede}</p> : null}
          <ul className={`mt-12 grid gap-x-8 gap-y-8 ${(s.logos?.length ?? 0) > 10 ? 'grid-cols-6' : 'grid-cols-5'}`}>
            {s.logos?.map((l) => (
              <li key={l.name}>
                <LogoTile l={l} size="slide" />
              </li>
            ))}
          </ul>
        </div>
      )
    case 'quote':
      return (
        <div className="flex h-full flex-col justify-center">
          <blockquote className="display max-w-[24ch] text-[60px] leading-[1.15]">&ldquo;{s.quote?.text}&rdquo;</blockquote>
          <p className="mt-10 text-[28px] text-ink-faint">{s.quote?.attribution}</p>
        </div>
      )
    case 'stage':
      return (
        <div className="absolute inset-[40px] flex flex-col justify-center">
          <div className={`mx-auto w-[960px] ${still ? 'pointer-events-none' : ''}`}>
            {s.walkthrough ? <Stage w={s.walkthrough} label={s.headline ?? 'Walkthrough'} live={!still} slide /> : null}
          </div>
        </div>
      )
    case 'embed':
      // A live prototype is the slide, so it takes the whole canvas but a thin margin, past the padding words need.
      return (
        <div className="absolute -inset-[72px] flex items-center justify-center">
          {still || !s.embed ? (
            s.picture ? (
              <div className="relative h-full w-full overflow-hidden rounded-[var(--radius)] bg-raised">
                <Pic p={s.picture} sizes="400px" className="absolute inset-0 h-full object-contain" />
                <span className="absolute top-4 left-4 rounded-full bg-action px-4 py-1.5 text-[22px] font-semibold text-on-action">Live</span>
              </div>
            ) : (
              <p className="text-[40px] text-ink-soft">{s.embed?.title}</p>
            )
          ) : (
            <div className="h-full max-w-full" style={{ aspectRatio: `${s.embed.w} / ${s.embed.h}` }}>
              <Embed src={s.embed.src} w={s.embed.w} h={s.embed.h} title={s.embed.title} className="w-full rounded-[var(--radius)] ring-1 ring-rule" />
            </div>
          )}
        </div>
      )
    case 'video':
      return (
        <div className="absolute inset-[40px] flex items-center justify-center">
          {still || !s.video ? (
            <div className="relative h-full w-full overflow-hidden rounded-[var(--radius)] bg-raised">
              {s.picture ? <Pic p={s.picture} sizes="400px" className="absolute inset-0 h-full object-contain" /> : null}
              <span className="absolute top-4 left-4 rounded-full bg-action px-4 py-1.5 text-[22px] font-semibold text-on-action">Film</span>
            </div>
          ) : (
            <video
              src={embedSrc(s.video.src)}
              poster={s.picture ? embedSrc(s.picture.src) : undefined}
              controls
              playsInline
              preload="auto"
              aria-label={s.video.title}
              className="h-full max-w-full rounded-[var(--radius)] bg-raised ring-1 ring-rule"
              style={{ aspectRatio: `${s.video.w} / ${s.video.h}` }}
            />
          )}
        </div>
      )
    case 'team':
      return (
        <div className="flex h-full flex-col justify-center">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h2 className="display mt-4 text-[72px] leading-[1.05]">{s.headline}</h2>
          <ul className="mt-12 grid grid-cols-2 gap-x-14 gap-y-8">
            {s.team?.map((m) => (
              <li key={m.name} className="border-t-2 border-rule pt-5">
                <p className="text-[30px] font-semibold">
                  {m.name}
                  <span className="font-normal text-ink-faint">, {m.role}</span>
                </p>
                <p className="mt-2 text-[22px] leading-snug text-ink-soft">{m.did}</p>
              </li>
            ))}
          </ul>
        </div>
      )
    case 'impact':
      return (
        <div className="flex h-full flex-col justify-center">
          <Eyebrow>{s.eyebrow}</Eyebrow>
          <h2 className="display mt-4 text-[72px] leading-[1.05]">{s.headline}</h2>
          <ul className="mt-12 space-y-8">
            {s.impact?.map((i, n) => (
              <li key={n} className="max-w-[56ch] border-t-2 border-rule pt-5">
                <p className="text-[32px] leading-snug">{i.text}</p>
                {i.kind === 'measured' ? <p className="mt-2 text-[20px] text-ink-faint">{i.source}</p> : null}
              </li>
            ))}
          </ul>
        </div>
      )
  }
}

/**
 * A picture at its own proportions, never cropped: the box takes the
 * picture's shape and fits the room it's given.
 */
function Framed({ s, still, max = 700 }: { s: Slide; still?: boolean; max?: number }) {
  if (!s.picture) return null
  const r = s.picture.w / s.picture.h
  return (
    <div
      className="relative mx-auto w-full overflow-hidden rounded-[var(--radius)] bg-raised ring-1 ring-rule"
      style={{ aspectRatio: `${s.picture.w} / ${s.picture.h}`, maxHeight: max, maxWidth: `${Math.round(max * r)}px` }}
    >
      <Pic p={s.picture} sizes={still ? '320px' : '900px'} className="absolute inset-0 h-full object-contain" />
    </div>
  )
}

const words = (t: string) => t.split(/\s+/).length

/** A point's marker: its icon, its step number, or a dot. */
function Marker({ p, i, numbered, size }: { p: { icon?: IconName }; i: number; numbered: boolean; size: number }) {
  if (p.icon)
    return (
      <span className="grid shrink-0 place-items-center rounded-full bg-accent/15 text-accent" style={{ width: size * 1.9, height: size * 1.9 }}>
        <Icon name={p.icon} size={Math.round(size * 1.1)} />
      </span>
    )
  if (numbered)
    return (
      <span className="display text-accent tabular-nums" style={{ fontSize: size * 1.5 }}>
        {String(i + 1).padStart(2, '0')}
      </span>
    )
  return <span aria-hidden className="size-3.5 translate-y-[-0.2em] rounded-full bg-accent" />
}

/**
 * A section, or a talk's own context slide: the same layout either way,
 * picked from what it holds. A picture or a diagram puts the words on the
 * left and it on the right. Numbers without one stand large. Points without
 * one run as cards when every point has a lead, or as numbered steps.
 */
function Content({ s, still }: { s: Slide; still?: boolean }) {
  const visual = s.diagram || s.picture
  const pts = (s.points ?? []).slice(0, visual ? 4 : 6)
  const cards = !visual && pts.length > 1 && pts.every((p) => p.lead)
  const logo = s.logos?.length === 1 ? s.logos[0] : null
  const head = (size: number, width = '22ch') => (
    <>
      <div className="flex items-center gap-6">
        <Eyebrow>{s.eyebrow}</Eyebrow>
        {logo ? (
          <span className="w-[150px]">
            <LogoTile l={logo} bare />
          </span>
        ) : null}
      </div>
      <h2 className="display mt-5 leading-[1.05]" style={{ fontSize: size, maxWidth: width }}>
        {s.headline}
      </h2>
    </>
  )
  const Points = ({ size, numbered }: { size: number; numbered: boolean }) => (
    <ol className={`mt-10 grid gap-x-12 gap-y-7 ${!visual && pts.length > 3 ? 'grid-cols-2' : 'grid-cols-1'}`}>
      {pts.map((p, i) => (
        <li key={i} className={`grid grid-cols-[auto_1fr] gap-5 ${p.icon ? 'items-start' : 'items-baseline'}`}>
          <Marker p={p} i={i} numbered={numbered} size={size} />
          <p className="leading-snug text-pretty text-ink-soft" style={{ fontSize: size }}>
            {p.lead ? (
              <>
                <span className="font-semibold text-ink">{p.lead}</span>
                {words(p.text) <= 18 ? <span className="block text-[0.82em]">{p.text}</span> : null}
              </>
            ) : (
              p.text
            )}
          </p>
        </li>
      ))}
    </ol>
  )
  const long = (s.stats ?? []).some((x) => x.value.length > 6)
  const Stats = ({ big }: { big: boolean }) =>
    s.stats ? (
      <dl className={`grid gap-x-12 gap-y-8 ${big ? 'mt-16' : 'mt-10'} ${s.stats.length > 2 ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {s.stats.map((st, i) => (
          <div key={i} className="border-t-4 border-accent pt-5">
            {/* .display balances its lines, which outranks a nowrap utility, so the figure holds one line inline. A long figure steps down a size so a narrow face still fits its column. */}
            <dd
              className={`display leading-none text-accent-2 ${big ? (long ? 'text-[80px]' : 'text-[104px]') : long || s.stats?.some((x) => x.value.length > 4) ? 'text-[46px]' : 'text-[64px]'}`}
              style={{ whiteSpace: 'nowrap' }}
            >
              {st.value}
            </dd>
            <dt className={`mt-3 leading-snug text-pretty text-ink-soft ${big ? 'text-[26px]' : 'text-[20px]'}`}>{st.label}</dt>
          </div>
        ))}
      </dl>
    ) : null
  // A case's section shows its first sentence only when it has no points; a talk's own slide shows both.
  const showLede = !pts.length || s.kind !== 'section' || !!s.ownLede
  const lede = (size: number) => (s.lede ? <p className="mt-7 max-w-[40ch] leading-snug text-pretty text-ink-soft" style={{ fontSize: size }}>{s.lede}</p> : null)

  // A plan in phases needs the width, so it runs under the headline instead of beside it.
  if (s.diagram?.kind === 'phases')
    return (
      <div className="flex h-full flex-col justify-center">
        {head(52, '30ch')}
        {s.lede ? lede(26) : null}
        <div className="mt-10">
          <Diagram d={s.diagram} slide still={still} />
        </div>
      </div>
    )
  if (visual)
    return (
      <div className="grid h-full grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] items-center gap-16">
        <div>
          {head(pts.length > 2 || s.stats ? 54 : 60)}
          {showLede ? lede(pts.length || s.stats ? 26 : 30) : null}
          {pts.length ? <Points size={pts.length > 3 || (pts.length === 3 && showLede && s.lede) ? 24 : 27} numbered={!!s.numbered} /> : null}
          <Stats big={false} />
        </div>
        {s.caption ? (
          <figure className="min-w-0">
            {s.diagram ? <Diagram d={s.diagram} slide still={still} /> : <Framed s={s} still={still} max={620} />}
            <figcaption className="mt-5 max-w-[48ch] text-[20px] leading-snug text-pretty text-ink-faint">{s.caption}</figcaption>
          </figure>
        ) : s.diagram ? (
          <Diagram d={s.diagram} slide still={still} />
        ) : (
          <Framed s={s} still={still} />
        )}
      </div>
    )
  if (s.stats)
    return (
      <div className="flex h-full flex-col justify-center">
        {head(68)}
        {lede(28)}
        <Stats big />
      </div>
    )
  // More than three cards run two rows deep (four as two by two, more as three across).
  const two = pts.length > 3
  const stacked = !two && pts.every((q) => q.icon)
  if (cards)
    return (
      <div className="flex h-full flex-col justify-center">
        {head(62)}
        {showLede ? lede(30) : null}
        {/*
          * Each card spans the same rows on a subgrid, so a lead that wraps doesn't push its text out of line with its neighbours'.
          * Three cards or fewer stand their icon above the lead; more cards sit two rows deep, so the icon moves beside the lead to keep the slide inside its margins.
          */}
        <ul className={`grid gap-x-12 ${two ? 'mt-10 gap-y-8' : 'mt-12 gap-y-10'} ${pts.length === 4 ? 'grid-cols-2' : pts.length > 2 ? 'grid-cols-3' : 'grid-cols-2'}`}>
          {pts.map((p, i) => (
            <li key={i} className={`relative grid grid-rows-subgrid border-t-2 border-rule ${two ? 'row-span-2 gap-y-2 pt-6' : stacked ? 'row-span-3 gap-y-3 pt-7' : 'row-span-2 gap-y-3 pt-7'}`}>
              <span aria-hidden className="absolute -top-[2px] left-0 h-[2px] w-20 bg-accent" />
              {stacked ? (
                <span className="mb-2 grid size-[60px] place-items-center rounded-full bg-accent/15 text-accent">
                  <Icon name={p.icon!} size={32} />
                </span>
              ) : null}
              <p className="flex items-center gap-4 self-end text-[28px] leading-tight font-semibold text-balance">
                {two && p.icon ? (
                  <span className="grid size-[48px] shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                    <Icon name={p.icon} size={26} />
                  </span>
                ) : null}
                <span>{p.lead}</span>
              </p>
              <p className="text-[22px] leading-snug text-pretty text-ink-soft">{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    )
  if (pts.length)
    return (
      <div className="flex h-full flex-col justify-center">
        {head(64, '24ch')}
        {showLede ? lede(28) : null}
        <Points size={pts.length > 3 ? 24 : 28} numbered={s.kind === 'section' || !!s.numbered} />
      </div>
    )
  return (
    <div className="flex h-full flex-col justify-center">
      {head(96, '18ch')}
      {s.lede ? <p className="mt-10 max-w-[36ch] text-[38px] leading-snug text-ink-soft">{s.lede}</p> : null}
    </div>
  )
}
