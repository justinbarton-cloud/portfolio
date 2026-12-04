'use client'

import { useEffect, useRef, useState } from 'react'
import { embedSrc } from '../../content/base'

/*
 * A prototype full screen, without leaving the page. It takes the whole
 * screen at the screen's own size, so a live POS grows to fill it instead of
 * sitting scaled down in a box, and the close button sits in the top right.
 * The prototype is told it's full size (#full), so it can leave room for the
 * button. Escape leaves full screen and closes it in one step. Where a browser
 * won't go full screen, the overlay still fills the window. It works the same
 * for a sealed prototype in the vault, which only exists in this page's memory.
 */
export function FullSize({ src, title }: { src: string; title: string }) {
  const [open, setOpen] = useState(false)
  const shell = useRef<HTMLDivElement>(null)
  const close = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const el = shell.current
    el?.requestFullscreen?.().catch(() => {})
    close.current?.focus()
    // Leaving full screen (Escape, or the browser's own control) closes it too.
    const left = () => !document.fullscreenElement && setOpen(false)
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('fullscreenchange', left)
    addEventListener('keydown', k)
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('fullscreenchange', left)
      removeEventListener('keydown', k)
      document.documentElement.style.overflow = overflow
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    }
  }, [open])

  const url = embedSrc(src)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="shrink-0 text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink">
        Open it full size
      </button>
      {open ? (
        <div ref={shell} role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-[60] bg-black">
          <iframe src={url.includes('#') ? url : `${url}#full`} title={title} allow="autoplay; fullscreen" className="absolute inset-0 size-full border-0" />
          <button
            ref={close}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close the full size view"
            title="Close (Esc)"
            className="press absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-raised/90 text-ink shadow-lg ring-1 ring-rule backdrop-blur transition hover:ring-ink"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      ) : null}
    </>
  )
}
