import type { Metadata } from 'next'
import { allReels, reelById, talkData, talkLibrary } from '../../../../../content/site'
import { ReelSorter } from '../../../../components/reel/ReelSorter'

export const dynamicParams = false
export const generateStaticParams = () => allReels.map((r) => ({ id: r.id }))

export async function generateMetadata({ params }: PageProps<'/reel/[id]/arrange'>): Promise<Metadata> {
  const { id } = await params
  return { title: `Arrange: ${reelById[id].title}`, robots: { index: false, follow: false } }
}

/** One talk's sorter. */
export default async function Arrange({ params }: PageProps<'/reel/[id]/arrange'>) {
  const { id } = await params
  const r = reelById[id]
  const { library, starts } = talkLibrary()
  return <ReelSorter id={r.id} title={r.title} {...talkData(r.id)} library={library} starts={starts.filter((s) => s.id !== r.id)} play={`/reel/${r.id}/`} />
}
