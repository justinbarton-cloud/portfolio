'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { Picture } from '../../content/types'
import { Pic } from './Pic'
import { Padlock } from './vault/Locked'

export type ReelCard =
  | { kind: 'case'; id: string; href: string; title: string; summary: string; company: string; cover?: Picture; live?: boolean }
  | { kind: 'locked'; id: string; href: string; title: string; summary: string; company: string }

/*
 * Selected work, as a strip you move through sideways. It sits on a band in
 * the theme's dark palette, so the home page stops being one long scroll for
 * a moment and the work reads as a wall of prints. Arrows, a swipe, a drag,
 * a trackpad or the arrow keys all move it a card at a time, the cards snap
 * into place, and the private work comes last, locked.
 */
export function WorkCarousel({ cards, total, all, vault }: { cards: ReelCard[]; total: number; all: string; vault?: string }) {
  const track = useRef<HTMLUListElement>(null)
  const [at, setAt] = useState({ index: 0, start: true, end: false, thumb: 0.3, left: 0 })
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null)

  const step = () => {
    const t = track.current
    const first = t?.querySelector('li')
    if (!t || !first) return 0
    return first.getBoundingClientRect().width + parseFloat(getComputedStyle(t).columnGap || '24')
  }

  const measure = useCallback(() => {
    const t = track.current
    if (!t) return
    const max = t.scrollWidth - t.clientWidth
    const s = step() || 1
    setAt({
      // At the far end, the count lands on the last card rather than the first one still in view.
      index: t.scrollLeft > max - 4 ? cards.length - 1 : Math.min(cards.length - 1, Math.round(t.scrollLeft / s)),
      start: t.scrollLeft < 4,
      end: t.scrollLeft > max - 4,
      thumb: Math.min(1, t.clientWidth / t.scrollWidth),
      left: max > 0 ? (t.scrollLeft / max) * (1 - t.clientWidth / t.scrollWidth) : 0,
    })
  }, [cards.length])

  useEffect(() => {
    measure()
    const t = track.current
    if (!t) return
    const ro = new ResizeObserver(measure)
    ro.observe(t)
    return () => ro.disconnect()
  }, [measure])

  const go = (dir: 1 | -1) => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    track.current?.scrollBy({ left: dir * step(), behavior: still ? 'auto' : 'smooth' })
  }

  // A mouse can drag the strip like a touch can. A drag never counts as a click.
  const down = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !track.current) return
    drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false }
  }
  const move = (e: React.PointerEvent) => {
    const d = drag.current
    const t = track.current
    if (!d || !t) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true
      t.style.scrollSnapType = 'none'
      t.setPointerCapture(e.pointerId)
    }
    if (d.moved) t.scrollLeft = d.left - dx
  }
  const up = (e: React.PointerEvent) => {
    const d = drag.current
    const t = track.current
    drag.current = null
    if (!d?.moved || !t) return
    t.releasePointerCapture(e.pointerId)
    const s = step()
    t.style.scrollSnapType = ''
    t.scrollTo({ left: Math.round(t.scrollLeft / s) * s, behavior: 'smooth' })
    const stop = (ev: MouseEvent) => {
      ev.preventDefault()
      ev.stopPropagation()
    }
    t.addEventListener('click', stop, { capture: true, once: true })
    setTimeout(() => t.removeEventListener('click', stop, { capture: true }), 0)
  }

  const btn =
    'press grid size-11 place-items-center rounded-full text-ink ring-1 ring-rule transition hover:ring-ink disabled:pointer-events-none disabled:opacity-30'
  const n = (i: number) => String(i + 1).padStart(2, '0')

  return (
    <section aria-labelledby="selected-work" className="band mt-32 py-20 sm:py-24">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-end justify-between gap-x-10 gap-y-6 px-6 sm:px-10">
        <div>
          <p className="kicker">Selected work</p>
          <h2 id="selected-work" className="display mt-3 max-w-[20ch] text-[32px] text-ink sm:text-[40px]">
            The problems I&rsquo;ve led design through.
          </h2>
        </div>
        <div className="flex items-center gap-5">
          <p className="text-[15px] text-ink-faint tabular-nums" aria-live="polite">
            <span className="text-ink">{n(at.index)}</span> / {n(cards.length - 1)}
          </p>
          <div className="flex gap-2">
            <button type="button" onClick={() => go(-1)} disabled={at.start} aria-label="Previous case" className={btn}>
              <span aria-hidden>←</span>
            </button>
            <button type="button" onClick={() => go(1)} disabled={at.end} aria-label="Next case" className={btn}>
              <span aria-hidden>→</span>
            </button>
          </div>
        </div>
      </div>

      <ul
        ref={track}
        role="region"
        aria-label="Selected work, one case per card"
        tabIndex={0}
        onScroll={measure}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') go(1)
          else if (e.key === 'ArrowLeft') go(-1)
          else return
          e.preventDefault()
        }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        style={{ ['--fade-l' as string]: at.start ? '0px' : '56px', ['--fade-r' as string]: at.end ? '0px' : '72px' }}
        className="reel-track mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-[var(--gutter)] pb-4 outline-none [--gutter:24px] [scroll-padding-inline:var(--gutter)] focus-visible:ring-2 focus-visible:ring-accent sm:[--gutter:40px] xl:[--gutter:calc((100vw-1240px)/2+40px)]"
      >
        {cards.map((c, i) => (
          <li key={c.id} className="w-[80vw] max-w-[400px] shrink-0 snap-start sm:w-[44vw] lg:w-[340px] xl:w-[356px]">
            {c.kind === 'case' ? (
              <Link href={c.href} draggable={false} className="group block select-none">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius)] bg-raised ring-1 ring-rule">
                  {c.cover ? (
                    <Pic
                      p={c.cover}
                      sizes="360px"
                      priority={i < 2}
                      className="pointer-events-none absolute inset-0 h-full object-cover transition duration-700 group-hover:scale-[1.04]"
                    />
                  ) : null}
                  <span className="absolute top-3 left-3 rounded-full bg-paper/80 px-2.5 py-0.5 text-[13px] font-semibold text-ink tabular-nums ring-1 ring-rule backdrop-blur-sm">{n(i)}</span>
                </div>
                <p className="mt-5 text-[15px] text-ink-faint">
                  {c.company}
                  {c.live ? <span className="text-accent"> · Click through it</span> : null}
                </p>
                <h3 className="display mt-1 text-[22px] text-ink transition group-hover:text-accent sm:text-[24px]">{c.title}</h3>
                <p className="mt-3 line-clamp-2 text-[16px] leading-relaxed text-ink-soft">{c.summary}</p>
              </Link>
            ) : (
              <a href={c.href} draggable={false} className="group block select-none">
                <div className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[var(--radius)] bg-raised ring-1 ring-rule transition group-hover:ring-accent">
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_58%,color-mix(in_oklab,var(--glow)_30%,transparent),transparent_68%)]"
                  />
                  <Padlock className="relative size-12 text-accent transition duration-500 group-hover:scale-110" />
                  <span className="absolute top-3 left-3 rounded-full bg-paper/80 px-2.5 py-0.5 text-[13px] font-semibold text-ink tabular-nums ring-1 ring-rule backdrop-blur-sm">{n(i)}</span>
                </div>
                <p className="mt-5 flex items-center gap-2 text-[15px] text-ink-faint">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-raised px-2.5 py-0.5 text-[13px] font-semibold text-accent ring-1 ring-rule">
                    <Padlock className="size-3.5" />
                    Password
                  </span>
                  {c.company}
                </p>
                <h3 className="display mt-2 text-[22px] text-ink transition group-hover:text-accent sm:text-[24px]">{c.title}</h3>
                <p className="mt-3 line-clamp-2 text-[16px] leading-relaxed text-ink-soft">{c.summary}</p>
              </a>
            )}
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-8 flex max-w-[1240px] items-center gap-8 px-6 sm:px-10">
        <div aria-hidden className="relative h-0.5 flex-1 overflow-hidden rounded-full bg-rule">
          <span
            className="absolute inset-y-0 rounded-full bg-accent transition-[left] duration-150"
            style={{ width: `${at.thumb * 100}%`, left: `${at.left * 100}%` }}
          />
        </div>
        <Link href={all} className="shrink-0 text-[16px] whitespace-nowrap text-ink-soft underline hover:text-ink">
          All {total} cases
        </Link>
      </div>
      {vault ? (
        <p className="mx-auto mt-6 flex max-w-[1240px] items-start gap-3 px-6 text-[16px] leading-relaxed text-ink-soft sm:px-10">
          <Padlock className="mt-1 size-4 shrink-0 text-accent" />
          <span>
            My newest work is Toast work that isn&rsquo;t public yet, so it&rsquo;s behind a password. If I sent you a link, it opens on its own.{' '}
            <a href={vault} className="text-ink underline decoration-accent underline-offset-4">
              Ask me for the password
            </a>
            .
          </span>
        </p>
      ) : null}
    </section>
  )
}
