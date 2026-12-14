'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { embedSrc } from '../../content/base'

/*
 * A working prototype, live. It runs at its own size (say 1440 by 900, the
 * screen it was designed for) and is scaled to whatever holds it, so it
 * looks exactly as designed and every tap still lands where it should.
 */
export function Embed({ src, w, h, title, className = '' }: { src: string; w: number; h: number; title: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [scale, setScale] = useState(0)
  const [loaded, setLoaded] = useState(false)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setScale(Math.min(e.contentRect.width / w, (e.contentRect.height || Infinity) / h)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [w, h])
  // Until its page has loaded, a frame shows the browser's blank page, and a
  // browser that disagrees with this site's dark color scheme paints that
  // blank page white. So the frame stays invisible until it has loaded (its
  // load waits for any frames inside it too), and appears whole.
  useLayoutEffect(() => {
    setLoaded(false)
    const f = frame.current
    if (f && done(f)) setLoaded(true)
    const t = setTimeout(() => setLoaded(true), 5000)
    return () => clearTimeout(t)
  }, [src])
  return (
    <div ref={box} className={`relative overflow-hidden ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
      <iframe
        ref={frame}
        src={embedSrc(src)}
        title={title}
        loading="lazy"
        allow="autoplay; fullscreen"
        onLoad={(e) => done(e.currentTarget) && setLoaded(true)}
        className="absolute top-0 left-0 origin-top-left border-0"
        style={{ width: w, height: h, transform: `scale(${scale})`, visibility: scale && loaded ? 'visible' : 'hidden' }}
      />
    </div>
  )
}

/** Whether a frame holds its real page, loaded, rather than the blank page it starts on. */
function done(f: HTMLIFrameElement) {
  let doc: Document | null = null
  try {
    doc = f.contentDocument
  } catch {
    return true
  }
  // A page on another site hides its document, so its load event is the only word.
  if (!doc) return true
  return doc.URL !== 'about:blank' && doc.readyState === 'complete'
}
