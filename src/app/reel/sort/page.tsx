import type { Metadata } from 'next'
import { pool, talkLibrary } from '../../../../content/site'
import { ReelSorter } from '../../../components/reel/ReelSorter'

export const metadata: Metadata = { title: 'Build a talk', robots: { index: false, follow: false } }

/** A new talk, built from any slide on this build. */
export default function Sort() {
  const { library, starts } = talkLibrary()
  return <ReelSorter id="new" title="A new talk" official={[]} byKey={pool.byKey} library={library} starts={starts} play="/reel/play/" />
}
