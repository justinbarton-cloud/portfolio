import type { Block } from '../../content/types'
import { embedSrc } from '../../content/base'
import { Embed } from './Embed'
import { Pic } from './Pic'

/*
 * A case's body, set like an article: a reading column of about 65
 * characters at 19px, headings with room above them, and figures that break
 * out wider than the text so a screen reads as the work. A prototype breaks
 * out wider still, and runs live.
 */
export function CaseBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((b, i) => {
        switch (b.kind) {
          case 'h':
            return (
              <h2 key={i} className="display mx-auto max-w-[40rem] pt-10 text-[28px] text-ink first:pt-0 sm:text-[32px]">
                {b.text}
              </h2>
            )
          case 'p':
            return (
              <p key={i} className="mx-auto max-w-[40rem] text-[19px] leading-[1.7] text-ink-soft">
                {b.text}
              </p>
            )
          case 'list':
            return (
              <ol key={i} className={`mx-auto max-w-[40rem] space-y-5 ${b.ordered ? '' : 'list-none'}`}>
                {b.items.map((it, j) => (
                  <li key={j} className="grid grid-cols-[2.25rem_1fr] gap-3">
                    <span className="pt-0.5 text-[19px] font-bold text-accent">
                      {b.ordered ? String(j + 1).padStart(2, '0') : '·'}
                    </span>
                    <p className="text-[19px] leading-[1.7] text-ink-soft">
                      {it.lead ? <span className="font-semibold text-ink">{it.lead}. </span> : null}
                      {it.text}
                    </p>
                  </li>
                ))}
              </ol>
            )
          case 'figure':
            return (
              <figure key={i} className="mx-auto max-w-[1000px] py-4">
                <div className="overflow-hidden rounded-[var(--radius)] bg-raised">
                  <Pic p={b.picture} sizes="(min-width: 1080px) 1000px, 100vw" />
                </div>
                {b.picture.caption ? (
                  <figcaption className="mx-auto mt-3 max-w-[40rem] text-[15px] leading-relaxed text-ink-faint">{b.picture.caption}</figcaption>
                ) : null}
              </figure>
            )
          case 'embed':
            return (
              <figure key={i} className="mx-auto max-w-[1160px] py-4">
                <Embed src={b.src} w={b.w} h={b.h} title={b.title} className="rounded-[var(--radius)] bg-raised ring-1 ring-rule" />
                <figcaption className="mx-auto mt-3 flex max-w-[40rem] flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[15px] leading-relaxed text-ink-faint">
                  <span className="min-w-0 flex-1">{b.caption}</span>
                  <a href={embedSrc(b.src)} target="_blank" rel="noreferrer" className="shrink-0 text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink">
                    Open it full size
                  </a>
                </figcaption>
              </figure>
            )
          case 'quote':
            return (
              <blockquote key={i} className="mx-auto max-w-[40rem] border-l-2 border-accent pl-6">
                <p className="text-[24px] leading-[1.5] text-ink">&ldquo;{b.text}&rdquo;</p>
                <footer className="mt-3 text-[14px] text-ink-faint">{b.attribution}</footer>
              </blockquote>
            )
        }
      })}
    </div>
  )
}
