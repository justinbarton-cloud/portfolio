'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { pageHref } from '../../../content/base'
import { toReelSlides, type Slide } from '../../../content/slides'
import { isOff, keyOf, OFF, orderParam, saveArrangement, useArrangement } from './arrangement'
import { Fit, SlideView } from './SlideView'

type Group = { id: string; title: string; keys: string[] }

/*
 * Arrange a talk. The running order is the real slides, numbered as they'll
 * play; drag them to reorder, or select one and use the arrow keys. The eye
 * (or H) hides a slide but keeps its place, and Delete takes it out. Below
 * is the library: every slide on this build, grouped by case, ready to add.
 *
 * Every change saves in this browser and the talk plays it straight away,
 * marked as your arrangement, with Reset to go back to the talk as saved.
 * Copy link carries the order to anyone; Copy as code gives the talk file,
 * which is what makes an arrangement the saved talk for everyone.
 */
type Props = {
  id: string
  title: string
  /** The talk as saved. Empty for a new talk. */
  official: string[]
  byKey: Record<string, Slide>
  library: Group[]
  /** Other talks to start from. */
  starts: Group[]
  /** Where Play goes. */
  play: string
}

export function ReelSorter({ id, title, official, byKey, library, starts, play }: Props) {
  const { order: raw, custom } = useArrangement(id, official)
  // Only slides that are still on this build. A slide whose case is gone just drops out.
  const order = useMemo(() => raw.filter((k) => byKey[keyOf(k)]), [raw, byKey])
  const [sel, setSel] = useState<number | null>(null)
  const [over, setOver] = useState<number | null>(null)
  const [copied, setCopied] = useState('')

  const set = (next: string[]) => saveArrangement(id, next)
  const insert = (key: string, at = order.length) => {
    const without = order.filter((k) => keyOf(k) !== key)
    const i = Math.min(at, without.length)
    set([...without.slice(0, i), key, ...without.slice(i)])
  }
  const move = (from: number, to: number) => {
    if (to < 0 || to >= order.length) return
    const next = [...order]
    const [k] = next.splice(from, 1)
    next.splice(to, 0, k)
    set(next)
    setSel(to)
  }
  const toggle = (i: number) => set(order.map((k, n) => (n === i ? (isOff(k) ? keyOf(k) : OFF + k) : k)))
  const remove = (i: number) => {
    set(order.filter((_, n) => n !== i))
    setSel(null)
  }
  const flash = (what: string) => {
    setCopied(what)
    setTimeout(() => setCopied(''), 1800)
  }
  const copyLink = async () => {
    await navigator.clipboard.writeText(`${location.origin}${pageHref(play)}?order=${orderParam(order)}`)
    flash('link')
  }
  const copyCode = async () => {
    const live = order.filter((k) => !isOff(k))
    const code = `import type { Reel } from '../types'

const reel: Reel = {
  id: '${id === 'new' ? 'my-talk' : id}',
  title: '${(id === 'new' ? 'My talk' : title).replace(/'/g, '’')}',
  slides: ${JSON.stringify(toReelSlides(live, byKey), null, 2).replace(/\n/g, '\n  ')},
}

export default reel
`
    await navigator.clipboard.writeText(code)
    flash('code')
  }
  const startFrom = (from: string) => {
    const g = starts.find((s) => s.id === from)
    if (!g) return
    if (order.length && !confirm(`Replace this running order with ${g.title}?`)) return
    set(g.keys.filter((k) => byKey[k]))
    setSel(null)
  }

  let n = 0
  const numbers = order.map((k) => (isOff(k) ? null : ++n))
  const present = new Set(order.map(keyOf))
  const btn = 'press rounded-full px-4 py-2 text-[15px] ring-1 ring-rule transition hover:ring-ink'

  return (
    <main className="mx-auto max-w-[1440px] px-6 pt-12 pb-24 sm:px-10">
      <Link href="/reel/" className="text-[15px] text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink">
        ← All talks
      </Link>
      <p className="kicker mt-8">Arrange</p>
      <h1 className="display mt-3 max-w-[24ch] text-[40px] text-ink sm:text-[52px]">{id === 'new' ? 'Build a talk from the work.' : title}</h1>
      <p className="mt-4 max-w-[46em] text-[18px] leading-relaxed text-ink-soft">
        {custom
          ? 'You’re editing your own arrangement, saved in this browser. The talk plays it until you reset.'
          : id === 'new'
            ? 'Every case is already a set of slides, and its own words are the presenter notes. Pull slides into a running order, then play it.'
            : 'This is the talk as saved. Any change here becomes your own arrangement, and the talk plays it straight away.'}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Link
          href={play}
          aria-disabled={!n}
          className={`press rounded-full bg-action px-5 py-2 text-[15px] font-semibold text-on-action ${n ? '' : 'pointer-events-none opacity-40'}`}
        >
          Play
        </Link>
        <button type="button" onClick={copyLink} disabled={!n} className={`${btn} disabled:opacity-40`}>
          {copied === 'link' ? 'Link copied' : 'Copy link'}
        </button>
        <button type="button" onClick={copyCode} disabled={!n} className={`${btn} disabled:opacity-40`}>
          {copied === 'code' ? 'Code copied' : 'Copy as code'}
        </button>
        {custom && id !== 'new' ? (
          <button type="button" onClick={() => confirm('Go back to the talk as saved?') && saveArrangement(id, null)} className={btn}>
            Reset to saved
          </button>
        ) : null}
        {id === 'new' && order.length ? (
          <button type="button" onClick={() => confirm('Clear the running order?') && saveArrangement(id, null)} className={btn}>
            Clear
          </button>
        ) : null}
        <span className="ml-auto" />
        <label className="text-[15px] text-ink-soft" htmlFor="start">
          Start from
        </label>
        <select
          id="start"
          value=""
          onChange={(e) => startFrom(e.target.value)}
          className="max-w-[22rem] rounded-[min(var(--radius),12px)] bg-raised px-3 py-2 text-[15px] text-ink ring-1 ring-rule"
        >
          <option value="">Another talk or a case</option>
          {starts.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      <section className="mt-8 rounded-[var(--radius)] bg-raised p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-[17px] font-semibold text-ink">
            Running order <span className="font-normal text-ink-faint">({n} playing{order.length > n ? `, ${order.length - n} hidden` : ''})</span>
          </h2>
          <p className="text-[14px] text-ink-faint">Drag to reorder, or select a slide and use ← → to move it, H to hide it, Delete to take it out.</p>
        </div>
        <ol
          className="mt-4 grid min-h-[140px] grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6"
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            const k = e.dataTransfer.getData('text/talk-key')
            if (k && over === null) insert(keyOf(k))
            setOver(null)
          }}
        >
          {order.map((k, i) => {
            const s = byKey[keyOf(k)]
            const off = isOff(k)
            return (
              <li
                key={keyOf(k)}
                draggable
                tabIndex={0}
                onDragStart={(e) => e.dataTransfer.setData('text/talk-key', keyOf(k))}
                onDragOver={(e) => {
                  e.preventDefault()
                  setOver(i)
                }}
                onDragLeave={() => setOver(null)}
                onDrop={(e) => {
                  e.preventDefault()
                  e.stopPropagation()
                  const dragged = e.dataTransfer.getData('text/talk-key')
                  setOver(null)
                  if (!dragged) return
                  const from = order.findIndex((x) => keyOf(x) === dragged)
                  if (from >= 0) move(from, i)
                  else insert(dragged, i)
                }}
                onClick={() => setSel(i)}
                onFocus={() => setSel(i)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') move(i, i + 1)
                  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') move(i, i - 1)
                  else if (e.key === 'h' || e.key === 'H') toggle(i)
                  else if (e.key === 'Delete' || e.key === 'Backspace') remove(i)
                  else return
                  e.preventDefault()
                }}
                className={`group relative cursor-grab rounded-[calc(var(--radius)*0.6)] outline-none transition ${sel === i ? 'ring-2 ring-accent ring-offset-4 ring-offset-raised' : ''} ${over === i ? 'translate-x-1' : ''}`}
              >
                <Fit className={`pointer-events-none aspect-video w-full rounded-[calc(var(--radius)*0.6)] ring-1 ring-rule ${off ? 'opacity-35 grayscale' : ''}`}>
                  <SlideView s={s} still />
                </Fit>
                <div className="absolute top-2 right-2 flex gap-1 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      toggle(i)
                    }}
                    aria-label={off ? 'Show this slide' : 'Hide this slide'}
                    title={off ? 'Show (H)' : 'Hide (H)'}
                    className="grid size-7 place-items-center rounded-full bg-paper/90 text-[13px] text-ink ring-1 ring-rule"
                  >
                    {off ? '◌' : '◉'}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      remove(i)
                    }}
                    aria-label="Take this slide out"
                    title="Take out (Delete)"
                    className="grid size-7 place-items-center rounded-full bg-paper/90 text-[15px] text-ink ring-1 ring-rule"
                  >
                    ×
                  </button>
                </div>
                <p className={`mt-1.5 truncate text-[13px] ${off ? 'text-ink-faint' : 'text-ink-soft'}`}>
                  <span className="text-ink-faint tabular-nums">{off ? 'Hidden' : `${numbers[i]}.`}</span> {s.label}
                </p>
              </li>
            )
          })}
          {!order.length ? (
            <li className="col-span-full grid place-items-center rounded-[calc(var(--radius)*0.6)] border-2 border-dashed border-rule p-8 text-[15px] text-ink-faint">
              Drag slides here, or press Add on any slide below.
            </li>
          ) : null}
        </ol>
        {sel !== null && order[sel] ? (
          <div className="mt-5 border-t border-rule pt-4">
            <p className="text-[14px] font-semibold text-ink-faint">
              {isOff(order[sel]) ? 'Hidden slide' : `Slide ${numbers[sel]}`}: presenter notes
            </p>
            <p className="mt-1 max-w-[70ch] text-[16px] leading-relaxed whitespace-pre-line text-ink-soft">
              {byKey[keyOf(order[sel])].notes || 'No notes on this slide.'}
            </p>
            <div className="mt-3 flex gap-5 text-[14px] text-ink-soft">
              <button type="button" onClick={() => toggle(sel)} className="underline hover:text-ink">
                {isOff(order[sel]) ? 'Show it' : 'Hide it'}
              </button>
              <button type="button" onClick={() => remove(sel)} className="underline hover:text-ink">
                Take it out
              </button>
            </div>
          </div>
        ) : null}
      </section>

      <section className="mt-12">
        <h2 className="display text-[28px] text-ink">Library</h2>
        <p className="mt-2 text-[16px] text-ink-soft">Every slide on this build. Dimmed ones are already in the running order.</p>
        {library.map((g) => (
          <details key={g.id} className="mt-4 border-t border-rule pt-4" open={g.keys.some((k) => present.has(k)) || library.length < 4}>
            <summary className="cursor-pointer text-[17px] font-semibold text-ink">
              {g.title} <span className="font-normal text-ink-faint">({g.keys.length})</span>
            </summary>
            <ul className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6">
              {g.keys.map((k) => {
                const s = byKey[k]
                const used = present.has(k)
                return (
                  <li key={k} draggable onDragStart={(e) => e.dataTransfer.setData('text/talk-key', k)} className="cursor-grab">
                    <Fit className={`pointer-events-none aspect-video w-full rounded-[calc(var(--radius)*0.6)] ring-1 ring-rule ${used ? 'opacity-45' : ''}`}>
                      <SlideView s={s} still />
                    </Fit>
                    <div className="mt-1.5 flex items-center gap-2">
                      <p className="min-w-0 flex-1 truncate text-[13px] text-ink-soft">{s.label}</p>
                      <button type="button" onClick={() => insert(k)} className="shrink-0 text-[13px] text-accent underline">
                        {used ? 'Move to end' : 'Add'}
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
          </details>
        ))}
      </section>
    </main>
  )
}
