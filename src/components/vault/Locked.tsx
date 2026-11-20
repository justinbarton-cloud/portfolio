import type { Teaser } from '../../../content/vault'

/** A padlock, drawn to sit in the accent color. */
export const Padlock = ({ className = 'size-5' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
    <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
  </svg>
)

/**
 * A private case as the open site shows it: only the teaser Justin wrote to
 * be public, a lock where the cover would be, and the way in. Same rhythm as
 * a case row, so it reads as part of the work, not an ad for it.
 */
export function LockedRow({ t, href, current, compact }: { t: Teaser; href: string; current?: boolean; compact?: boolean }) {
  return (
    <a
      href={href}
      aria-current={current ? 'true' : undefined}
      className={`group grid items-start gap-5 border-t border-rule py-7 ${compact ? 'grid-cols-[88px_1fr] sm:grid-cols-[140px_1fr] sm:gap-7' : 'grid-cols-[88px_1fr] sm:grid-cols-[200px_1fr_auto] sm:gap-10'}`}
    >
      <div
        className={`relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[calc(var(--radius)*0.6)] bg-raised ring-1 transition ${current ? 'ring-2 ring-accent' : 'ring-rule group-hover:ring-accent'}`}
      >
        <span aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,color-mix(in_oklab,var(--glow)_28%,transparent),transparent_70%)]" />
        <Padlock className="relative size-8 text-accent sm:size-10" />
      </div>
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-[14px] text-ink-faint">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-raised px-2.5 py-0.5 text-[13px] font-semibold text-accent ring-1 ring-rule">
            <Padlock className="size-3.5" />
            Password
          </span>
          {t.company}
          {compact ? <span className="hidden sm:inline">· {t.timeframe}</span> : null}
        </p>
        <h3 className="display mt-2 text-[22px] text-ink transition group-hover:text-accent sm:text-[26px]">{t.title}</h3>
        <p className="mt-2 line-clamp-2 max-w-[60ch] text-[17px] leading-relaxed text-ink-soft">{t.line}</p>
      </div>
      {compact ? null : <div className="hidden pt-1.5 text-[15px] whitespace-nowrap text-ink-faint sm:block">{t.timeframe}</div>}
    </a>
  )
}
