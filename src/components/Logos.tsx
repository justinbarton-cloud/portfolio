import { embedSrc } from '../../content/base'
import type { Logo } from '../../content/types'

/*
 * A logo wall. Each logo sits on a white tile in its own colors, at one
 * height, and the tile links to the public page that names the customer, so
 * a reader can check every claim. The name and a few words sit under it,
 * because a logo alone doesn't tell you the country or the year. One logo
 * alone is a mark for the section it sits in, so it draws small.
 */
export function LogoTile({ l, size = 'wall', bare }: { l: Logo; size?: 'wall' | 'slide'; bare?: boolean }) {
  const big = size === 'slide'
  return (
    <a href={l.source} target="_blank" rel="noopener noreferrer" className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
      <span className={`grid place-items-center rounded-[min(var(--radius),16px)] bg-white ring-1 ring-rule transition group-hover:ring-ink ${big ? 'h-[150px] px-8' : 'h-24 px-5'}`}>
        {l.src ? (
          <img src={embedSrc(l.src)} alt={l.name} loading="lazy" className={`w-auto max-w-full object-contain ${big ? 'max-h-[86px]' : 'max-h-12'}`} />
        ) : (
          <span className={`text-center font-semibold leading-tight tracking-tight text-[#1b1d22] ${big ? 'text-[34px]' : 'text-[20px]'}`}>{l.name}</span>
        )}
      </span>
      {bare ? null : (
        <span className={`mt-2 block leading-snug ${big ? 'text-[22px]' : 'text-[14px]'}`}>
          <span className="text-ink">{l.name}</span>
          {l.note ? <span className="text-ink-faint">, {l.note}</span> : null}
        </span>
      )}
    </a>
  )
}

export function Logos({ items, caption }: { items: Logo[]; caption?: string }) {
  if (items.length === 1)
    return (
      <div className="w-44">
        <LogoTile l={items[0]} bare />
      </div>
    )
  return (
    <figure className="mx-auto max-w-[1160px] py-2">
      <ul className="grid grid-cols-2 gap-x-5 gap-y-6 sm:grid-cols-3 lg:grid-cols-5">
        {items.map((l) => (
          <li key={l.name}>
            <LogoTile l={l} />
          </li>
        ))}
      </ul>
      {caption ? <figcaption className="mx-auto mt-5 max-w-[40rem] text-[15px] leading-relaxed text-ink-faint">{caption}</figcaption> : null}
    </figure>
  )
}
