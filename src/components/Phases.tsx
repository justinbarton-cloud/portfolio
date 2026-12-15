'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { Diagram } from '../../content/types'
import { useTakeKeys } from './takeKeys'

type Plan = Extract<Diagram, { kind: 'phases' }>

/*
 * A plan in phases, stepped through like the stage: the phases down the
 * left, the open one showing what happens in it, and a scorecard on the right
 * that changes with each phase. The grade leads the scorecard, because the
 * grade is the point. A measured grade is set solid and a target is set in
 * outline, with its label saying which, so a goal never reads as a result.
 *
 * Press a phase, use the arrows under it, or the arrow keys. On a slide it
 * takes the keys as soon as it shows, so a clicker walks the phases and the
 * next press after the last one moves on to the next slide.
 */
export function Phases({ d, slide, still }: { d: Plan; slide?: boolean; still?: boolean }) {
  const u = slide ? 1.6 : 1
  const px = (n: number) => `${Math.round(n * u)}px`
  const [i, setI] = useState(0)
  const last = d.phases.length - 1
  const root = useRef<HTMLDivElement>(null)
  const go = useCallback((n: number) => setI(Math.max(0, Math.min(last, n))), [last])
  const live = slide && !still

  useTakeKeys(root, live)

  useEffect(() => {
    const el = root.current
    if (!el || still) return
    // The same keys as the stage: they step while there's somewhere to go, then leave the press to the talk.
    const k = (e: KeyboardEvent) => {
      const fwd = e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)
      const back = e.key === 'ArrowLeft' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)
      const to = fwd ? i + 1 : back ? i - 1 : null
      if (to === null || to < 0 || to > last) return
      e.preventDefault()
      e.stopPropagation()
      go(to)
    }
    el.addEventListener('keydown', k)
    return () => el.removeEventListener('keydown', k)
  }, [i, go, last, still])

  const phase = d.phases[i]
  const card = phase.card
  // "20%, F" reads as a letter with its score beside it; any other grade stands as written.
  const m = /^(\d+%)\s*,\s*(\S+)$/.exec(card.grade)
  const letter = m ? m[2] : card.grade
  const score = m ? m[1] : null
  const kicker = slide ? { fontSize: 'calc(var(--label-size, 15px) * 1.45)' } : undefined
  const round = 'grid place-items-center rounded-full transition disabled:opacity-30'

  return (
    <figure>
      <div
        ref={root}
        tabIndex={still ? undefined : -1}
        role="region"
        aria-roledescription="stepper"
        aria-label={`${phase.label} of ${d.phases.length}: ${phase.title}`}
        className={`grid items-start ${slide ? 'grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]' : 'md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]'}`}
        // The open phase shows where you are, so the region itself draws no focus ring.
        style={{ gap: px(slide ? 40 : 28), outline: 'none' }}
      >
        <div className="flex flex-col">
          <ol className="flex flex-col" style={{ gap: px(6) }}>
            {d.phases.map((p, n) => {
              const on = n === i
              return (
                <li key={n} className={`border-l-[3px] transition-colors ${on ? 'border-accent' : 'border-rule'}`} style={{ paddingLeft: px(18) }}>
                  <button
                    type="button"
                    onClick={() => go(n)}
                    disabled={still}
                    aria-current={on ? 'step' : undefined}
                    className="press flex w-full items-baseline text-left"
                    style={{ gap: px(12), padding: `${px(8)} 0` }}
                  >
                    <span className="kicker shrink-0 tabular-nums" style={{ fontSize: px(13), color: on ? undefined : 'var(--ink-subtle)' }}>
                      {p.label}
                    </span>
                    <span className={`font-semibold leading-snug text-balance ${on ? 'text-ink' : 'text-ink-soft'}`} style={{ fontSize: px(on ? 21 : 18) }}>
                      {p.title}
                    </span>
                  </button>
                  {on ? (
                    <ul className="flex flex-col" style={{ gap: px(8), padding: `${px(4)} 0 ${px(10)}` }}>
                      {p.points.map((t) => (
                        <li key={t} className="flex items-baseline leading-snug text-pretty text-ink-soft" style={{ gap: px(10), fontSize: px(15) }}>
                          <span aria-hidden className="shrink-0 text-accent">
                            →
                          </span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              )
            })}
          </ol>
          {still ? null : (
            <div className="flex items-center" style={{ gap: px(10), paddingTop: px(20) }}>
              <button
                type="button"
                onClick={() => go(i - 1)}
                disabled={i === 0}
                aria-label="Previous phase"
                className={`press ${round} text-ink ring-1 ring-rule hover:ring-ink`}
                style={{ width: px(38), height: px(38), fontSize: px(15) }}
              >
                <span aria-hidden>←</span>
              </button>
              <button
                type="button"
                onClick={() => go(i + 1)}
                disabled={i === last}
                aria-label="Next phase"
                className={`press ${round} text-accent ring-2 ring-accent`}
                style={{ width: px(38), height: px(38), fontSize: px(15) }}
              >
                <span aria-hidden>→</span>
              </button>
              <div aria-hidden className="flex" style={{ gap: px(5), marginLeft: px(8) }}>
                {d.phases.map((_, n) => (
                  <span
                    key={n}
                    className={`rounded-full transition-all ${n === i ? 'bg-accent' : 'bg-rule'}`}
                    style={{ height: px(6), width: n === i ? px(24) : px(6) }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        <div aria-live="polite" className="rounded-[var(--radius)] bg-raised ring-1 ring-rule" style={{ padding: `${px(16)} ${px(20)} ${px(12)}` }}>
          <div className="flex items-start justify-between" style={{ gap: px(16) }}>
            <p className="kicker min-w-0 text-balance" style={kicker}>
              {card.label}
            </p>
            <span
              className={`shrink-0 rounded-full font-semibold ${card.target ? 'text-accent ring-1 ring-accent' : 'bg-paper text-ink-soft'}`}
              style={{ fontSize: px(13), padding: `${px(3)} ${px(12)}` }}
            >
              {card.target ? 'Target' : 'Measured'}
            </span>
          </div>
          {/* The grade stands in its own column beside the parts that make it up. */}
          <div className="grid items-center" style={{ gridTemplateColumns: `${px(92)} minmax(0,1fr)`, gap: px(16), marginTop: px(10) }}>
            <p className="flex flex-col items-start" style={{ gap: px(6) }}>
              <span
                className="display leading-[0.9] text-accent-2"
                // A target is drawn in outline, the shape of a grade not yet earned.
                style={{ fontSize: px(96), ...(card.target ? { color: 'transparent', WebkitTextStroke: `${Math.max(1.5, 1.4 * u)}px var(--accent-alt)` } : {}) }}
              >
                {letter}
              </span>
              {score ? (
                <span className="display leading-none text-ink tabular-nums" style={{ fontSize: px(26) }}>
                  {score}
                </span>
              ) : null}
            </p>
            <ul>
              {d.criteria.map((c, r) => {
                const v = phase.card.scores[r] ?? 0
                return (
                  <li key={c} className="grid items-center border-b border-rule last:border-b-0" style={{ gridTemplateColumns: `minmax(0,1fr) ${px(80)} ${px(32)}`, gap: px(12), padding: `${px(5)} 0` }}>
                    <span className="text-ink" style={{ fontSize: px(14) }}>
                      {c}
                    </span>
                    {/* A bar for how far along each part is: the track is the whole, the fill the score. */}
                    <span aria-hidden className="block overflow-hidden rounded-full bg-rule" style={{ height: px(6) }}>
                      <span className="block h-full rounded-full bg-accent transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${Math.round(v * 100)}%` }} />
                    </span>
                    <span className="text-right text-ink-soft tabular-nums" style={{ fontSize: px(13) }}>
                      {v === 0 ? '0.0' : v === 1 ? '1.0' : String(v)}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>
      {d.caption ? <figcaption className={`mt-4 leading-relaxed text-pretty text-ink-faint ${slide ? 'text-[22px]' : 'text-[15px]'}`}>{d.caption}</figcaption> : null}
    </figure>
  )
}
