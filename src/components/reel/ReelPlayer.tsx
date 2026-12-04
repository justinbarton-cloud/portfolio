'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { themes, type Mode } from '../../../content/themes'
import type { Slide } from '../../../content/slides'
import { Backdrop } from '../Backdrop'
import { apply, useHtml, type Pref } from '../Customize'
import { MODE_KEY, THEME_KEY } from '../ThemeScript'
import { playing, saveArrangement, useArrangement } from './arrangement'
import { Fit, SlideView } from './SlideView'

/*
 * A talk: one slide at a time, scaled to fill the screen, standing in the
 * theme's own lit room. It plays this browser's arrangement of the talk if
 * there is one, otherwise the talk as saved. Arrows, Page Up and Down and
 * Space step through it, Home and End jump, F goes full screen, P opens the
 * presenter view in a second window, T changes the theme and M the mode.
 * The X in the corner, or Escape, closes it.
 * The two windows stay in step over a BroadcastChannel, and the slide
 * number lives in the address, so a reload or a shared link lands on the
 * same slide.
 */
type Props = {
  id: string
  title: string
  /** The talk as saved: its slide keys in order. */
  official: string[]
  /** Every slide on this build, by key. */
  byKey: Record<string, Slide>
  back: string
  /** Where Arrange goes. A sealed talk in the vault has nowhere to arrange, so it leaves this out. */
  arrange?: string
  /** Closing goes back to a page that's already open (a sealed talk's reading page) instead of following back. */
  onClose?: () => void
}

const looks = themes as unknown as Parameters<typeof apply>[0]

export function ReelPlayer({ id, title, official, byKey, back, arrange, onClose }: Props) {
  const { order, custom, fromLink } = useArrangement(id, official)
  const slides = playing(order, byKey)
  const [index, setIndex] = useState(0)
  const [presenter, setPresenter] = useState(false)
  const [themeId, mode, pref] = useHtml()
  const channel = useRef<BroadcastChannel | null>(null)
  const shell = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const last = slides.length - 1
  const at = Math.max(0, Math.min(index, last))

  const show = useCallback(
    (n: number, tell = true) => {
      const to = Math.max(0, Math.min(last, n))
      setIndex(to)
      history.replaceState(null, '', `${location.pathname}${location.search}#${to + 1}`)
      if (tell) channel.current?.postMessage({ index: to })
    },
    [last],
  )

  useEffect(() => {
    setPresenter(new URLSearchParams(location.search).has('presenter'))
    const n = parseInt(location.hash.slice(1), 10)
    if (n > 0) setIndex(n - 1)
    if (typeof BroadcastChannel === 'undefined') return
    const ch = new BroadcastChannel(`reel:${id}`)
    ch.onmessage = (e) => typeof e.data?.index === 'number' && show(e.data.index, false)
    channel.current = ch
    return () => ch.close()
  }, [id, show])

  // A theme or mode chosen in either window shows in both.
  useEffect(() => {
    const follow = (e: StorageEvent) => {
      if (e.key !== THEME_KEY && e.key !== MODE_KEY) return
      apply(looks, localStorage.getItem(THEME_KEY) ?? themeId, (localStorage.getItem(MODE_KEY) as Pref) ?? 'auto')
    }
    window.addEventListener('storage', follow)
    return () => window.removeEventListener('storage', follow)
  }, [themeId])

  const nextTheme = () => {
    const i = themes.findIndex((t) => t.id === themeId)
    apply(looks, themes[(i + 1) % themes.length].id, pref)
  }
  const flipMode = () => apply(looks, themeId, (mode === 'dark' ? 'light' : 'dark') as Mode)

  const fullscreen = () => (document.fullscreenElement ? document.exitFullscreen() : shell.current?.requestFullscreen())
  const openPresenter = () => {
    const q = new URLSearchParams(location.search)
    q.set('presenter', '')
    window.open(`${location.pathname}?${q}#${at + 1}`, `reel-presenter-${id}`, 'width=1280,height=800')
  }

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.metaKey || e.ctrlKey) return
      const key = e.key
      if (key === 'ArrowRight' || key === 'PageDown' || (key === ' ' && !e.shiftKey)) show(at + 1)
      else if (key === 'ArrowLeft' || key === 'PageUp' || (key === ' ' && e.shiftKey)) show(at - 1)
      else if (key === 'Home') show(0)
      else if (key === 'End') show(last)
      else if ((key === 'f' || key === 'F') && !presenter) fullscreen()
      else if ((key === 'p' || key === 'P') && !presenter) openPresenter()
      else if (key === 'Escape' && !presenter && !document.fullscreenElement) (onClose ? onClose() : router.push(back))
      else if (key === 't' || key === 'T') nextTheme()
      else if (key === 'm' || key === 'M') flipMode()
      else return
      e.preventDefault()
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  })

  if (!slides.length)
    return (
      <div className="fixed inset-0 z-40 grid place-items-center bg-paper p-10 text-center">
        <div>
          <p className="text-[20px] text-ink-soft">Every slide in this talk is hidden or isn&rsquo;t on this build.</p>
          {arrange ? (
            <Link href={arrange} className="mt-4 inline-block text-accent underline">
              Arrange it
            </Link>
          ) : null}
        </div>
      </div>
    )
  if (presenter) return <Presenter slides={slides} index={at} show={show} title={title} />

  return (
    <div ref={shell} className="fixed inset-0 z-40 isolate flex flex-col bg-paper">
      <Backdrop />
      <CloseTo
        back={back}
        onClose={onClose}
        aria-label="Close the talk"
        title="Close (Esc)"
        className="press absolute top-4 right-4 z-10 grid size-11 place-items-center rounded-full bg-raised/80 text-ink-soft ring-1 ring-rule backdrop-blur transition hover:bg-raised hover:text-ink"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </CloseTo>
      <Fit className="min-h-0 flex-1">
        <SlideView s={slides[at]} />
      </Fit>
      <Chrome
        title={title}
        index={at}
        count={slides.length}
        back={back}
        onClose={onClose}
        arrange={arrange}
        custom={custom && !fromLink}
        shared={fromLink}
        reset={() => saveArrangement(id, null)}
        theme={themes.find((t) => t.id === themeId)?.name ?? ''}
        mode={mode}
        nextTheme={nextTheme}
        flipMode={flipMode}
        show={show}
        fullscreen={fullscreen}
        openPresenter={openPresenter}
      />
    </div>
  )
}

/** A way out of the talk: a button back to the page that opened it, or a link to back. */
function CloseTo({ back, onClose, ...rest }: { back: string; onClose?: () => void; className?: string; title?: string; 'aria-label'?: string; children: React.ReactNode }) {
  return onClose ? <button type="button" onClick={onClose} {...rest} /> : <Link href={back} {...rest} />
}

/** The bar under the slide. It fades when the mouse rests, so the room sees only the slide. */
function Chrome({
  title,
  index,
  count,
  back,
  onClose,
  arrange,
  custom,
  shared,
  reset,
  theme,
  mode,
  nextTheme,
  flipMode,
  show,
  fullscreen,
  openPresenter,
}: {
  title: string
  index: number
  count: number
  back: string
  onClose?: () => void
  arrange?: string
  custom: boolean
  shared: boolean
  reset: () => void
  theme: string
  mode: Mode
  nextTheme: () => void
  flipMode: () => void
  show: (n: number) => void
  fullscreen: () => void
  openPresenter: () => void
}) {
  const [awake, setAwake] = useState(true)
  useEffect(() => {
    let t = setTimeout(() => setAwake(false), 2500)
    const wake = () => {
      setAwake(true)
      clearTimeout(t)
      t = setTimeout(() => setAwake(false), 2500)
    }
    window.addEventListener('mousemove', wake)
    window.addEventListener('keydown', wake)
    return () => {
      clearTimeout(t)
      window.removeEventListener('mousemove', wake)
      window.removeEventListener('keydown', wake)
    }
  }, [])
  const btn = 'press rounded-full px-3 py-1.5 text-[14px] text-ink-soft transition hover:bg-raised hover:text-ink'
  return (
    <div
      className={`flex items-center gap-2 border-t border-rule px-4 py-2 transition-opacity duration-500 ${awake ? 'opacity-100' : 'opacity-0'}`}
    >
      <CloseTo back={back} onClose={onClose} className={btn}>
        ← Back
      </CloseTo>
      <span className="mx-2 truncate text-[14px] text-ink-faint">{title}</span>
      {custom ? (
        <span className="flex shrink-0 items-center gap-1 rounded-full bg-raised px-3 py-1 text-[13px] text-ink-soft">
          Your arrangement
          <button type="button" onClick={reset} className="underline hover:text-ink">
            Reset
          </button>
        </span>
      ) : shared ? (
        <span className="shrink-0 rounded-full bg-raised px-3 py-1 text-[13px] text-ink-soft">A shared order</span>
      ) : null}
      {arrange ? (
        <Link href={arrange} className={btn}>
          Arrange
        </Link>
      ) : null}
      <span className="ml-auto text-[14px] text-ink-faint tabular-nums">
        {index + 1} / {count}
      </span>
      <button type="button" onClick={() => show(index - 1)} aria-label="Previous slide" className={btn}>
        ←
      </button>
      <button type="button" onClick={() => show(index + 1)} aria-label="Next slide" className={btn}>
        →
      </button>
      <button type="button" onClick={openPresenter} className={btn}>
        Presenter view <span className="text-ink-faint">P</span>
      </button>
      <button type="button" onClick={nextTheme} className={btn} title="Change the theme (T)">
        {theme} <span className="text-ink-faint">T</span>
      </button>
      <button type="button" onClick={flipMode} className={btn} title="Light or dark (M)">
        {mode === 'dark' ? 'Dark' : 'Light'} <span className="text-ink-faint">M</span>
      </button>
      <button type="button" onClick={fullscreen} className={btn}>
        Full screen <span className="text-ink-faint">F</span>
      </button>
    </div>
  )
}

/** The presenter's window: this slide, the next one, the notes and a timer. */
function Presenter({ slides, index, show, title }: { slides: Slide[]; index: number; show: (n: number) => void; title: string }) {
  const [start, setStart] = useState(() => Date.now())
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const secs = Math.max(0, Math.floor((now - start) / 1000))
  const clock = `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`
  const next = slides[index + 1]
  return (
    <div className="fixed inset-0 z-40 grid grid-cols-[1.6fr_1fr] gap-6 bg-raised p-6">
      <div className="flex min-h-0 flex-col gap-4">
        <div className="flex items-baseline justify-between">
          <p className="truncate text-[15px] text-ink-faint">{title}</p>
          <p className="text-[15px] text-ink-faint tabular-nums">
            {index + 1} / {slides.length}
          </p>
        </div>
        <Fit className="aspect-video w-full rounded-[var(--radius)] ring-1 ring-rule">
          <SlideView s={slides[index]} still />
        </Fit>
        <div className="flex gap-3">
          <button type="button" onClick={() => show(index - 1)} className="press rounded-full px-5 py-2.5 text-[16px] ring-1 ring-rule">
            ← Back
          </button>
          <button type="button" onClick={() => show(index + 1)} className="press rounded-full bg-action px-6 py-2.5 text-[16px] font-semibold text-on-action">
            Next →
          </button>
        </div>
      </div>
      <div className="flex min-h-0 flex-col gap-4">
        <div className="flex items-center justify-between">
          <p className="text-[44px] font-semibold tabular-nums">{clock}</p>
          <button type="button" onClick={() => setStart(Date.now())} className="text-[15px] text-ink-soft underline hover:text-ink">
            Reset timer
          </button>
        </div>
        <div>
          <p className="text-[14px] font-semibold text-ink-faint">Next</p>
          {next ? (
            <Fit className="mt-2 aspect-video w-full rounded-[calc(var(--radius)*0.6)] opacity-80 ring-1 ring-rule">
              <SlideView s={next} still />
            </Fit>
          ) : (
            <p className="mt-2 text-[16px] text-ink-soft">That&rsquo;s the last slide.</p>
          )}
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto rounded-[var(--radius)] bg-paper p-5">
          <p className="text-[14px] font-semibold text-ink-faint">Notes</p>
          <p className="mt-2 text-[22px] leading-relaxed whitespace-pre-line">{slides[index].notes || 'No notes on this slide.'}</p>
        </div>
      </div>
    </div>
  )
}
