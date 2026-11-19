'use client'

import { useSyncExternalStore } from 'react'
import type { Slide } from '../../../content/slides'

/*
 * A talk's running order, shared by its player and its sorter, so what you
 * arrange is exactly what plays.
 *
 * An order is a list of slide keys. A key starting with "~" is hidden: it
 * keeps its place in the order but doesn't play, so a slide can sit out one
 * talk without being lost. The order comes from a shared link (?order=)
 * first, then what this browser saved for the talk, then the talk file.
 */
export const OFF = '~'
export const isOff = (k: string) => k.startsWith(OFF)
export const keyOf = (k: string) => (isOff(k) ? k.slice(OFF.length) : k)

const storeKey = (id: string) => `jb-portfolio:talk:${id}`
const CHANGED = 'talk-arrangement'
const SEP = '|'

const subscribe = (cb: () => void) => {
  window.addEventListener('storage', cb)
  window.addEventListener(CHANGED, cb)
  return () => {
    window.removeEventListener('storage', cb)
    window.removeEventListener(CHANGED, cb)
  }
}

/** The order to play or edit, and whether it's this browser's own. */
export function useArrangement(id: string, official: string[]) {
  const saved = official.join(SEP)
  const read = () => {
    const link = new URLSearchParams(location.search).get('order')
    if (link) return link
    try {
      return localStorage.getItem(storeKey(id)) ?? saved
    } catch {
      return saved
    }
  }
  const value = useSyncExternalStore(subscribe, read, () => saved)
  const fromLink = typeof window !== 'undefined' && new URLSearchParams(location.search).has('order')
  return { order: value ? value.split(SEP) : [], custom: value !== saved, fromLink }
}

/** Save this browser's order for a talk, or pass null to go back to the file. */
export function saveArrangement(id: string, order: string[] | null) {
  try {
    if (order) localStorage.setItem(storeKey(id), order.join(SEP))
    else localStorage.removeItem(storeKey(id))
  } catch {}
  window.dispatchEvent(new Event(CHANGED))
}

/** The slides that play: the order's keys that exist on this build and aren't hidden. */
export const playing = (order: string[], byKey: Record<string, Slide>) =>
  order.filter((k) => !isOff(k) && byKey[k]).map((k) => byKey[k])

export const orderParam = (order: string[]) => encodeURIComponent(order.join(SEP))
