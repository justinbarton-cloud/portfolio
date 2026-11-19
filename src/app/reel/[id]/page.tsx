import type { Metadata } from 'next'
import { allReels, reelById, talkData } from '../../../../content/site'
import { ReelPlayer } from '../../../components/reel/ReelPlayer'

export const dynamicParams = false
export const generateStaticParams = () => allReels.map((r) => ({ id: r.id }))

export async function generateMetadata({ params }: PageProps<'/reel/[id]'>): Promise<Metadata> {
  const { id } = await params
  return { title: reelById[id].title, robots: { index: false, follow: false } }
}

/** One talk, playing: this browser's arrangement of it, or the talk as saved. */
export default async function TalkPage({ params }: PageProps<'/reel/[id]'>) {
  const { id } = await params
  const r = reelById[id]
  const home = r.fromCase ?? r.case
  return <ReelPlayer id={r.id} title={r.title} {...talkData(r.id)} back={home ? `/work/${home}/` : '/reel/'} arrange={`/reel/${r.id}/arrange/`} />
}
