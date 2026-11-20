import type { Metadata } from 'next'
import { chapters } from '../../../content/about'
import { pageHref } from '../../../content/base'
import { casesIn, listedCases } from '../../../content/site'
import { teasers } from '../../../content/teasers'
import { CaseRow } from '../../components/Cards'
import { LockedRow, Padlock } from '../../components/vault/Locked'

export const metadata: Metadata = { title: 'Work' }

/** Every case, by chapter, newest first, with the private ones locked in their chapter. */
export default function Work() {
  const locked = teasers()
  return (
    <main className="mx-auto max-w-[1240px] px-6 pt-16 sm:px-10 sm:pt-24">
      <p className="kicker">Work</p>
      <h1 className="display mt-4 max-w-[18ch] text-[44px] text-ink sm:text-[64px]">
        {listedCases.length + locked.length} cases across twenty years of design.
      </h1>
      {locked.length ? (
        <p className="mt-6 flex max-w-[40em] items-start gap-3 text-[18px] leading-relaxed text-ink-soft">
          <Padlock className="mt-1 size-5 shrink-0 text-accent" />
          <span>
            {locked.length === 1 ? 'One of them is' : `${locked.length} of them are`} Toast work that isn&rsquo;t public yet, behind a password.{' '}
            <a href={pageHref('/private/')} className="text-ink underline decoration-accent underline-offset-4">
              Open the private work
            </a>
            .
          </span>
        </p>
      ) : null}
      {chapters.map((ch) => {
        const cases = casesIn(ch.id)
        const privates = locked.filter((t) => ch.id === 'toast' && t.company === 'Toast')
        if (!cases.length && !privates.length) return null
        return (
          <section key={ch.id} className="mt-20">
            <h2 className="display flex items-baseline justify-between gap-6 pb-4 text-[28px] text-ink sm:text-[32px]">
              {ch.name}
              <span className="text-[16px] font-normal tracking-normal text-ink-faint">{ch.span}</span>
            </h2>
            {cases.map((c) => (
              <CaseRow key={c.id} c={c} />
            ))}
            {privates.map((t) => (
              <LockedRow key={t.id} t={t} href={`${pageHref('/private/')}#${t.id}`} />
            ))}
          </section>
        )
      })}
    </main>
  )
}
