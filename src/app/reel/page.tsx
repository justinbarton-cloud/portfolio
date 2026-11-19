import type { Metadata } from 'next'
import Link from 'next/link'
import { chapters } from '../../../content/about'
import { allReels, caseById, type Talk } from '../../../content/site'

export const metadata: Metadata = { title: 'Talks', robots: { index: false, follow: false } }

/** Every talk the site can give: the saved ones first, then every case as slides, by chapter. */
export default function Talks() {
  const saved = allReels.filter((r) => !r.fromCase)
  const row = (r: Talk, sub?: string) => (
    <li key={r.id} className="grid gap-x-8 gap-y-1 border-t border-rule py-5 sm:grid-cols-[1fr_auto] sm:items-baseline">
      <div className="min-w-0">
        <Link href={`/reel/${r.id}/`} className="text-[20px] text-ink underline decoration-rule underline-offset-4 hover:decoration-accent">
          {r.title}
        </Link>
        {sub ? <p className="mt-1 text-[15px] text-ink-faint">{sub}</p> : null}
      </div>
      <div className="flex items-baseline gap-5 text-[15px]">
        <span className="text-ink-faint tabular-nums">{r.slides.length} slides</span>
        <Link href={`/reel/${r.id}/arrange/`} className="text-ink-soft underline decoration-rule underline-offset-4 hover:text-ink">
          Arrange
        </Link>
      </div>
    </li>
  )
  return (
    <main className="mx-auto max-w-[1240px] px-6 pt-16 sm:px-10 sm:pt-24">
      <p className="kicker">Talks</p>
      <h1 className="display mt-4 max-w-[18ch] text-[44px] text-ink sm:text-[60px]">Every case is also a talk.</h1>
      <p className="mt-6 max-w-[40em] text-[20px] leading-relaxed text-ink-soft">
        Each one plays full screen in the theme you&rsquo;ve chosen, with a presenter view for the notes, the next slide and a timer. Arrange any of them,
        or build a new one from every slide on the site.
      </p>
      <Link href="/reel/sort/" className="press mt-8 inline-flex rounded-full bg-action px-6 py-3 text-[16px] font-semibold text-on-action">
        Build a new talk
      </Link>
      {saved.length ? (
        <section className="mt-16">
          <h2 className="display text-[28px] text-ink">Talks</h2>
          <ul className="mt-6">{saved.map((r) => row(r, r.case ? `Presents ${caseById[r.case].title}` : undefined))}</ul>
        </section>
      ) : null}
      {chapters.map((ch) => {
        const talks = allReels.filter((r) => r.fromCase && caseById[r.fromCase].chapter === ch.id)
        return talks.length ? (
          <section key={ch.id} className="mt-16">
            <h2 className="display text-[28px] text-ink">{ch.name}</h2>
            <p className="mt-1 text-[16px] text-ink-faint">Each case, slide by slide, in its own words.</p>
            <ul className="mt-6">{talks.map((r) => row(r))}</ul>
          </section>
        ) : null
      })}
    </main>
  )
}
