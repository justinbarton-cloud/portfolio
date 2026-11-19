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
  const [scale, setScale] = useState(0)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setScale(Math.min(e.contentRect.width / w, (e.contentRect.height || Infinity) / h)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [w, h])
  return (
    <div ref={box} className={`relative overflow-hidden ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
      <iframe
        src={embedSrc(src)}
        title={title}
        loading="lazy"
        allow="autoplay; fullscreen"
        className="absolute top-0 left-0 origin-top-left border-0"
        style={{ width: w, height: h, transform: `scale(${scale})`, visibility: scale ? 'visible' : 'hidden' }}
      />
    </div>
  )
}
