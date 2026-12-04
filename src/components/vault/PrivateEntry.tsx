'use client'

import { useEffect, useState } from 'react'
import type { Teaser } from '../../../content/vault'
import { SealedTalk } from './SealedTalk'
import { Vault } from './Vault'

/*
 * /private/ opens one of two things. ?talk=<id> is a talk sealed with its own
 * password; anything else is the vault. Only one of them mounts, because both
 * read the password a link carries after the #, and the wrong one would take it.
 */
export function PrivateEntry(props: { teasers: Teaser[]; ask: string; preview?: string }) {
  const [talk, setTalk] = useState<string | null | undefined>(undefined)
  useEffect(() => setTalk(new URLSearchParams(location.search).get('talk')), [])
  if (talk === undefined) return null
  return talk ? <SealedTalk id={talk} /> : <Vault {...props} />
}
