import { useEffect, type RefObject } from 'react'

/**
 * Gives a stepper on a slide the keyboard as soon as it shows, so a clicker
 * steps it without anyone clicking into it first. A slide starts hidden while
 * it scales to fit, and a hidden element can't take focus, so this tries again
 * for a few frames until it can.
 */
export function useTakeKeys(ref: RefObject<HTMLElement | null>, on: boolean | undefined) {
  useEffect(() => {
    if (!on) return
    let frame = 0
    let tries = 0
    const take = () => {
      const el = ref.current
      if (!el) return
      el.focus({ preventScroll: true })
      if (document.activeElement !== el && !el.contains(document.activeElement) && ++tries < 30) frame = requestAnimationFrame(take)
    }
    take()
    return () => cancelAnimationFrame(frame)
  }, [ref, on])
}
