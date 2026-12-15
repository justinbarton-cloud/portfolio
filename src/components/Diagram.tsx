import type { Diagram as D } from '../../content/types'
import { Icon } from './Icon'
import { Phases } from './Phases'
import { Pic } from './Pic'

/*
 * A picture drawn in code: a flow of steps, a platform and what it holds,
 * the people on a team, close crops of real screens, or a plan in phases.
 * Everything comes from the theme's tokens, so it sits in the theme's own
 * colors in every mode, and one drawing serves a slide (at canvas size, where
 * `u` is 1.6) and a page (where it's 1).
 */
export function Diagram({ d, slide, still }: { d: D; slide?: boolean; still?: boolean }) {
  const u = slide ? 1.6 : 1
  const px = (n: number) => `${Math.round(n * u)}px`
  switch (d.kind) {
    case 'flow':
      return (
        <figure>
          {/* Steps stack top to bottom, so each keeps room for its words beside a picture or on a phone. */}
          <ol className="flex flex-col" style={{ gap: px(10) }}>
            {d.steps.map((st, i) => (
              <li key={i} className="flex">
                <div
                  className="flex flex-1 items-start rounded-[var(--radius)] bg-raised ring-1 ring-rule"
                  style={{ gap: px(12), padding: px(slide ? 14 : 16) }}
                >
                  {st.icon ? (
                    <span className="grid shrink-0 place-items-center rounded-full bg-paper text-accent ring-1 ring-rule" style={{ width: px(40), height: px(40) }}>
                      <Icon name={st.icon} size={Math.round(22 * u)} />
                    </span>
                  ) : null}
                  <span className="min-w-0">
                    <span className="block font-semibold leading-snug text-ink" style={{ fontSize: px(17) }}>
                      {st.label}
                    </span>
                    {st.note ? (
                      <span className="mt-1 block leading-snug text-ink-soft" style={{ fontSize: px(14.5) }}>
                        {st.note}
                      </span>
                    ) : null}
                  </span>
                </div>
              </li>
            ))}
          </ol>
          {d.caption ? <Caption text={d.caption} slide={slide} /> : null}
        </figure>
      )
    case 'platform':
      return (
        <figure>
          <div className="overflow-hidden rounded-[var(--radius)] bg-raised ring-1 ring-rule">
            <div className="flex items-center border-b border-rule" style={{ gap: px(8), padding: `${px(10)} ${px(14)}` }}>
              {[0, 1, 2].map((n) => (
                <span key={n} className="rounded-full bg-rule" style={{ width: px(9), height: px(9) }} />
              ))}
              <span className="ml-2 font-semibold text-ink" style={{ fontSize: px(15) }}>
                {d.title}
              </span>
            </div>
            <div style={{ padding: px(16) }}>
              <ul className="grid grid-cols-2" style={{ gap: px(10) }}>
                {d.products.map((p) => (
                  <li key={p} className="flex items-center rounded-[min(var(--radius),12px)] bg-paper ring-1 ring-rule" style={{ gap: px(10), padding: px(12) }}>
                    <span className="shrink-0 text-accent">
                      <Icon name="layers" size={Math.round(18 * u)} />
                    </span>
                    <span className="font-semibold leading-tight text-ink" style={{ fontSize: px(15) }}>
                      {p}
                    </span>
                  </li>
                ))}
              </ul>
              <ul className="flex flex-wrap border-t border-rule" style={{ gap: px(8), marginTop: px(16), paddingTop: px(14) }}>
                {d.chips.map((c) => (
                  <li key={c} className="rounded-full font-semibold text-on-action bg-action tabular-nums" style={{ fontSize: px(14), padding: `${px(5)} ${px(12)}` }}>
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          {d.caption ? <Caption text={d.caption} slide={slide} /> : null}
        </figure>
      )
    case 'people':
      return (
        <figure>
          <ul className={`grid ${d.people.length > 4 ? 'grid-cols-3' : 'grid-cols-2'}`} style={{ gap: `${px(18)} ${px(14)}` }}>
            {d.people.map((p) => (
              <li key={p.name} className="flex items-center" style={{ gap: px(12) }}>
                <span className="relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-raised text-accent ring-1 ring-rule" style={{ width: px(56), height: px(56) }}>
                  {p.photo ? (
                    <Pic p={p.photo} sizes={still ? '40px' : '120px'} className="absolute inset-0 h-full object-cover" />
                  ) : (
                    <span className="display" style={{ fontSize: px(22) }}>
                      {p.name.slice(0, 1)}
                    </span>
                  )}
                </span>
                <span className="min-w-0">
                  <span className="block font-semibold leading-tight text-ink" style={{ fontSize: px(17) }}>
                    {p.name}
                  </span>
                  {p.place ? (
                    <span className="block leading-tight text-ink-faint" style={{ fontSize: px(14) }}>
                      {p.place}
                    </span>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
          {d.caption ? <Caption text={d.caption} slide={slide} /> : null}
        </figure>
      )
    case 'crops':
      return (
        <figure>
          {/* Wide crops (a row of buttons) stack, so each keeps the width it needs to read. */}
          <ul className={`grid ${d.crops.length > 1 && !d.crops.every((c) => c.picture.w / c.picture.h > 2) ? 'grid-cols-2' : ''}`} style={{ gap: px(14) }}>
            {d.crops.map((c) => (
              <li key={c.picture.src}>
                <div className="overflow-hidden rounded-[var(--radius)] bg-raised ring-1 ring-rule">
                  <Pic p={c.picture} sizes={still ? '200px' : slide ? '700px' : '(min-width: 1080px) 560px, 100vw'} />
                </div>
                <p className="mt-2 leading-snug text-ink-soft" style={{ fontSize: px(15) }}>
                  {c.label}
                </p>
              </li>
            ))}
          </ul>
          {d.caption ? <Caption text={d.caption} slide={slide} /> : null}
        </figure>
      )
    case 'phases':
      return <Phases d={d} slide={slide} still={still} />
  }
}

const Caption = ({ text, slide }: { text: string; slide?: boolean }) => (
  <figcaption className={`mt-3 leading-relaxed text-ink-faint ${slide ? 'text-[22px]' : 'text-[15px]'}`}>{text}</figcaption>
)
