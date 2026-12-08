import type { Art as ArtName } from '../../../content/types'
import { europe } from './art/europe'

/*
 * A quiet shape behind a slide or a section, for place: drawn in the theme's
 * rule and accent colors at low strength, so it reads in every theme, light
 * or dark, and never competes with the words over it.
 */
const shapes = { europe }

export function Art({ name, className = '' }: { name: ArtName; className?: string }) {
  const s = shapes[name]
  return (
    <svg aria-hidden viewBox={`0 0 ${s.w} ${s.h}`} preserveAspectRatio="xMaxYMid meet" className={`pointer-events-none ${className}`}>
      <path d={s.d} fill="var(--accent)" fillOpacity={0.05} stroke="var(--accent)" strokeOpacity={0.22} strokeWidth={1.6} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
