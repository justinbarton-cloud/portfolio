/**
 * The theme's light and motif, the two layers behind everything. The page
 * has one, and so does a talk on stage, so a slide sits in the same lit
 * room as the site in whatever theme and mode is chosen.
 */
export function Backdrop() {
  return (
    <>
      <div aria-hidden className="light">
        {Array.from({ length: 3 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <div aria-hidden className="motif">
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
    </>
  )
}
