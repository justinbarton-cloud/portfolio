import type { Metadata } from 'next'
import { pool } from '../../../../content/site'
import { ReelPlayer } from '../../../components/reel/ReelPlayer'

export const metadata: Metadata = { title: 'A new talk', robots: { index: false, follow: false } }

/** The talk being built in the sorter, or a running order from a shared link. */
export default function Play() {
  return <ReelPlayer id="new" title="A new talk" official={[]} byKey={pool.byKey} back="/reel/sort/" arrange="/reel/sort/" />
}
