import Link from 'next/link'
import { about } from '../../content/about'
import { pageHref } from '../../content/base'
import { deepCases, listedCases } from '../../content/site'
import { teasers } from '../../content/teasers'
import { CaseCard } from '../components/Cards'
import { Pic } from '../components/Pic'
import { Stage } from '../components/Stage'
import { ThemeStrip } from '../components/ThemeStrip'
import { Padlock } from '../components/vault/Locked'
import { customizeThemes } from '../components/customizeData'

/*
 * The home page answers a reader's questions in the order they ask them:
 * who is this, what has he done, how does he work, where has he been, and
 * what do the people he led say. One idea per section, and space between
 * them rather than rules. Until deep cases are chosen, the newest three
 * stand in.
 */
export default function Home() {
  const played0 = listedCases.find((c) => c.walkthrough)
  const pool = (deepCases.length ? deepCases : listedCases).filter((c) => c !== played0)
  const locked = teasers()
  const vault = pageHref('/private/')
  const lead = pool.slice(0, 3)
  const quotes = about.testimonials.slice(0, 2)
  const played = played0
  return (
    <main>
      <section className="mx-auto grid max-w-[1240px] items-center gap-12 px-6 pt-16 sm:px-10 sm:pt-24 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="kicker rise">
            {about.role} at {about.company}
          </p>
          <h1 className="display hero-display rise rise-2 mt-5 text-ink">{about.headline}</h1>
          <p className="rise rise-3 mt-8 max-w-[34em] text-[20px] leading-relaxed text-ink-soft">{about.intro}</p>
          <Link
            href="/work/"
            className="press rise rise-4 mt-10 inline-flex items-center gap-2 rounded-[min(var(--radius),999px)] bg-action px-6 py-3 text-[16px] font-semibold text-on-action hover:brightness-110"
          >
            See the work <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="rise rise-3 w-full max-w-[360px] lg:col-span-4 lg:col-start-9 lg:justify-self-end">
          <div className="overflow-hidden rounded-[var(--radius)]">
            <Pic p={about.photo} sizes="(min-width: 1024px) 360px, 70vw" priority />
          </div>
        </div>
      </section>

      {played?.walkthrough ? (
        <section className="mx-auto mt-32 max-w-[1240px] px-6 sm:px-10">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="kicker">{played.company}</p>
              <h2 className="display mt-3 text-[32px] text-ink sm:text-[40px]">{played.title}</h2>
            </div>
            <p className="text-[18px] leading-relaxed text-ink-soft lg:col-span-5">{played.walkthrough.intro}</p>
          </div>
          <div className="mt-10">
            <Stage w={played.walkthrough} label={played.title} />
          </div>
          <Link href={`/work/${played.id}/`} className="mt-6 inline-block text-[16px] text-ink-soft underline hover:text-ink">
            Read the whole case
          </Link>
        </section>
      ) : null}

      <section className="mx-auto mt-32 max-w-[1240px] px-6 sm:px-10">
        <div className="flex items-baseline justify-between gap-6">
          <h2 className="display text-[32px] text-ink sm:text-[40px]">Selected work</h2>
          <Link href="/work/" className="text-[16px] whitespace-nowrap text-ink-soft underline hover:text-ink">
            All {listedCases.length + locked.length} cases
          </Link>
        </div>
        <div className="mt-10 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {lead.map((c, i) => (
            <CaseCard key={c.id} c={c} priority={i === 0} />
          ))}
        </div>
        {locked.length ? (
          <div className="mt-16 grid gap-8 rounded-[var(--radius)] bg-raised p-7 ring-1 ring-rule sm:p-9 lg:grid-cols-12 lg:items-center">
            <div className="flex gap-5 lg:col-span-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-paper text-accent ring-1 ring-rule">
                <Padlock className="size-6" />
              </span>
              <div>
                <h3 className="display text-[24px] text-ink sm:text-[28px]">My newest work is behind a password.</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-ink-soft">
                  It&rsquo;s Toast work that isn&rsquo;t public yet. If I sent you a link, it opens on its own. If not, ask me and I&rsquo;ll send the password.
                </p>
              </div>
            </div>
            <ul className="lg:col-span-5">
              {locked.map((t) => (
                <li key={t.id} className="border-t border-rule first:border-t-0 lg:first:border-t">
                  <a href={`${vault}#${t.id}`} className="group flex items-center gap-3 py-3 text-[17px] text-ink">
                    <Padlock className="size-4 shrink-0 text-accent" />
                    <span className="underline decoration-rule underline-offset-4 group-hover:decoration-accent">{t.title}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="lg:col-span-2 lg:justify-self-end">
              <a href={vault} className="press inline-flex items-center gap-2 rounded-[min(var(--radius),999px)] bg-action px-5 py-3 text-[16px] font-semibold whitespace-nowrap text-on-action">
                Open it <span aria-hidden>→</span>
              </a>
            </div>
          </div>
        ) : null}
      </section>

      <section className="mx-auto mt-32 max-w-[1240px] px-6 sm:px-10">
        <div className="rounded-[var(--radius)] bg-raised px-6 py-12 sm:px-12 sm:py-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="display text-[32px] text-ink sm:text-[40px]">This site runs on design tokens.</h2>
              <p className="mt-5 text-[18px] leading-relaxed text-ink-soft">
                I built it the way I&rsquo;d build a product. Every page asks for its color, type, corners and motion by
                name, and each look answers differently, in light and in dark. Three borrow from products whose design
                I admire. Pick the one that feels like yours. The whole site follows.
              </p>
            </div>
            <div className="lg:col-span-7">
              <ThemeStrip themes={customizeThemes()} />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-32 max-w-[1240px] px-6 sm:px-10">
        <div className="flex items-baseline justify-between gap-6">
          <h2 className="display text-[32px] text-ink sm:text-[40px]">Experience</h2>
          <Link href="/about/" className="text-[16px] whitespace-nowrap text-ink-soft underline hover:text-ink">
            About me
          </Link>
        </div>
        <ol className="mt-8">
          {about.experience.map((e) => (
            <li
              key={e.company + e.title}
              className="grid gap-1 border-t border-rule py-5 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_8rem] sm:gap-8"
            >
              <span className="text-[18px] font-semibold text-ink">{e.company}</span>
              <span className="text-[17px] text-ink-soft">{e.title}</span>
              <span className="text-[16px] text-ink-faint sm:text-right">{e.years}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto mt-32 max-w-[1240px] px-6 sm:px-10">
        <div className="flex items-baseline justify-between gap-6">
          <h2 className="display text-[32px] text-ink sm:text-[40px]">From people I&rsquo;ve led</h2>
          <Link href="/about/#testimonials" className="text-[16px] whitespace-nowrap text-ink-soft underline hover:text-ink">
            All {about.testimonials.length}
          </Link>
        </div>
        <div className="mt-10 grid gap-12 md:grid-cols-2">
          {quotes.map((q) => (
            <figure key={q.who}>
              <blockquote className="text-[22px] leading-[1.5] text-ink sm:text-[24px]">&ldquo;{q.text}&rdquo;</blockquote>
              <figcaption className="mt-5 text-[16px] text-ink-faint">
                {q.who}, {q.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  )
}
