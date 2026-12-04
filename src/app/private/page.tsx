import type { Metadata } from 'next'
import { about } from '../../../content/about'
import { teasers } from '../../../content/teasers'
import { isPreviewVault, PREVIEW_PASSWORD } from '../../../content/vault'
import { PrivateEntry } from '../../components/vault/PrivateEntry'

export const metadata: Metadata = { title: 'Private work', robots: { index: false, follow: false } }

/** Toast work sealed with a password. Everything readable happens in the browser. */
export default function Private() {
  // The preview password reaches the page only in a preview, so the public bundle never carries it.
  return <PrivateEntry teasers={teasers()} ask={about.linkedin} preview={isPreviewVault ? PREVIEW_PASSWORD : undefined} />
}
