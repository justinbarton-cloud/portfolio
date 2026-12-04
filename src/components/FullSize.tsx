'use client'

import { useEffect, useRef, useState } from 'react'
import { Embed } from './Embed'

/*
 * A prototype at full size, without leaving the page: an overlay with the
 * prototype as large as the window allows at its own proportions, and a close
 * button in the top right. Escape closes it too. It works the same for a
 * sealed prototype in the vault, which only exists in this page's memory.
 */
export function FullSize({ src, w, h, title }: { src: string; w: number; h: number; title: string }) {
  const [open, setOpen] = useState(false)
  const close = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', k)
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    close.current?.focus()
    return () => {
      removeEventListener('keydown', k)
      document.documentElement.style.overflow = overflow
    }
  }, [open])
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="shrink-0 text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink">
        Open it full size
      </button>
      {open ? (
        <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-50 grid place-items-center bg-paper/95 px-6 pt-20 pb-6 backdrop-blur-sm">
          <button
            ref={close}
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close the full size view"
            title="Close (Esc)"
            className="press absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-raised text-ink ring-1 ring-rule transition hover:ring-ink"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <p className="absolute top-6 left-6 max-w-[60%] truncate text-[15px] text-ink-faint">{title}</p>
          <div style={{ width: `min(100%, calc((100vh - 104px) * ${w} / ${h}))` }}>
            <Embed src={src} w={w} h={h} title={title} className="rounded-[var(--radius)] bg-raised ring-1 ring-rule" />
          </div>
        </div>
      ) : null}
    </>
  )
}
