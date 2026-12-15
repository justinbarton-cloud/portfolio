'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import type { Diagram } from '../../content/types'
import { useTakeKeys } from './takeKeys'

type Plan = Extract<Diagram, { kind: 'phases' }>

/*
 * A plan in phases, stepped through like the stage: the phases down the
 * left, the open one showing what happens in it, and a scorecard on the right
 * that changes with each phase. Every scorecard carries its own label, so a
 * target never reads as a measured score.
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
  const label = slide ? { fontSize: 'calc(var(--label-size, 15px) * 1.45)' } : undefined

  return (
    <figure>
      <div
        ref={root}
        tabIndex={still ? undefined : -1}
        role="region"
        aria-roledescription="stepper"
        aria-label={`${phase.label} of ${d.phases.length}: ${phase.title}`}
        className={`grid items-start outline-none ${slide ? 'grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]' : 'md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]'}`}
        // The open phase shows where you are, so the region itself draws no focus ring.
        style={{ gap: px(28), outline: 'none' }}
      >
        <div>
          <ol className="flex flex-col" style={{ gap: px(10) }}>
            {d.phases.map((p, n) => {
              const on = n === i
              return (
                <li key={n} className={`rounded-[var(--radius)] ring-1 transition ${on ? 'bg-raised ring-accent' : 'ring-rule'}`}>
                  <button
                    type="button"
                    onClick={() => go(n)}
                    disabled={still}
                    aria-current={on ? 'step' : undefined}
                    className="press flex w-full items-baseline text-left"
                    style={{ gap: px(12), padding: `${px(12)} ${px(16)}` }}
                  >
                    <span className="shrink-0 text-ink-faint tabular-nums" style={{ fontSize: px(13) }}>
                      {p.label}
                    </span>
                    <span className={`font-semibold leading-snug ${on ? 'text-ink' : 'text-ink-soft'}`} style={{ fontSize: px(18) }}>
                      {p.title}
                    </span>
                  </button>
                  {on ? (
                    <ul className="flex flex-col" style={{ gap: px(6), padding: `0 ${px(16)} ${px(14)}` }}>
                      {p.points.map((t) => (
                        <li key={t} className="flex items-baseline leading-snug text-ink-soft" style={{ gap: px(10), fontSize: px(15) }}>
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
            <div className="flex items-center" style={{ gap: px(10), marginTop: px(16) }}>
              <div aria-hidden className="flex" style={{ gap: px(5), marginRight: px(6) }}>
                {d.phases.map((_, n) => (
                  <span
                    key={n}
                    className={`rounded-full transition-all ${n === i ? 'bg-accent' : 'bg-rule'}`}
                    style={{ height: px(6), width: n === i ? px(24) : px(6) }}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(i - 1)}
                disabled={i === 0}
                aria-label="Previous phase"
                className="press grid place-items-center rounded-full text-ink ring-1 ring-rule transition hover:ring-ink disabled:opacity-35"
                style={{ width: px(40), height: px(40), fontSize: px(15) }}
              >
                <span aria-hidden>←</span>
              </button>
              <button
                type="button"
                onClick={() => go(i + 1)}
                disabled={i === last}
                aria-label="Next phase"
                className="press grid place-items-center rounded-full bg-action text-on-action disabled:opacity-35"
                style={{ width: px(40), height: px(40), fontSize: px(15) }}
              >
                <span aria-hidden>→</span>
              </button>
            </div>
          )}
        </div>

        <div aria-live="polite">
          <p className="kicker" style={label}>
            {phase.card.label}
          </p>
          <table className="w-full overflow-hidden rounded-[var(--radius)] bg-raised ring-1 ring-rule" style={{ marginTop: px(10) }}>
            <tbody>
              {d.criteria.map((c, r) => {
                const v = phase.card.scores[r] ?? 0
                return (
                  <tr key={c} className="border-b border-rule">
                    <th scope="row" className="text-left font-normal text-ink" style={{ fontSize: px(15), padding: `${px(8)} ${px(14)}` }}>
                      {c}
                    </th>
                    <td className="text-right text-ink tabular-nums" style={{ fontSize: px(15), padding: `${px(8)} 0` }}>
                      {v === 0 ? '0.0' : v === 1 ? '1.0' : String(v)}
                    </td>
                    <td style={{ padding: `${px(8)} ${px(14)}`, width: px(52) }}>
                      <Pie v={v} size={Math.round(22 * u)} />
                    </td>
                  </tr>
                )
              })}
              <tr>
                <th scope="row" className="text-left font-semibold text-ink" style={{ fontSize: px(15), padding: `${px(10)} ${px(14)}` }}>
                  Overall
                </th>
                <td colSpan={2} className="text-right" style={{ padding: `${px(10)} ${px(14)}` }}>
                  <span
                    className={`inline-block rounded-full font-semibold tabular-nums ${phase.card.target ? 'bg-action text-on-action' : 'bg-paper text-ink ring-1 ring-rule'}`}
                    style={{ fontSize: px(15), padding: `${px(4)} ${px(12)}` }}
                  >
                    {phase.card.grade}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      {d.caption ? <figcaption className={`mt-4 leading-relaxed text-ink-faint ${slide ? 'text-[22px]' : 'text-[15px]'}`}>{d.caption}</figcaption> : null}
    </figure>
  )
}

/** A score from 0 to 1 as a filled share of a circle, easing to its new size when the phase changes. */
function Pie({ v, size }: { v: number; size: number }) {
  const c = 2 * Math.PI * 7.5
  return (
    <svg aria-hidden viewBox="0 0 32 32" width={size} height={size} className="block">
      <circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-rule" />
      <circle
        cx="16"
        cy="16"
        r="7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="15"
        strokeDasharray={`${(v * c).toFixed(2)} ${c.toFixed(2)}`}
        transform="rotate(-90 16 16)"
        className="text-accent transition-[stroke-dasharray] duration-500 motion-reduce:transition-none"
      />
    </svg>
  )
}
