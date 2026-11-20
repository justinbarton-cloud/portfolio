import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { VAULT_DIR, type Teaser } from './vault'

/**
 * The locked cases, read at build time from the teasers.json the last seal
 * wrote. Server only. Empty until a seal writes one, so the open site never
 * shows a lock it can't open.
 */
export function teasers(): Teaser[] {
  const p = join(process.cwd(), 'public', VAULT_DIR, 'teasers.json')
  if (!existsSync(p) || !existsSync(join(process.cwd(), 'public', VAULT_DIR, 'vault.json'))) return []
  return JSON.parse(readFileSync(p, 'utf8'))
}
