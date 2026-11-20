/*
 * Where the vault lives, read by the browser and the build alike. The real
 * vault is public/vault/, sealed with Justin's password. npm run preview
 * points at public/vault-preview/ instead: the same drafts, sealed with a
 * password anyone can read, gitignored and never published.
 */
export const VAULT_DIR = process.env.NEXT_PUBLIC_VAULT_DIR === 'vault-preview' ? 'vault-preview' : 'vault'
export const isPreviewVault = VAULT_DIR === 'vault-preview'

/** Also in scripts/seal.mjs, which refuses it for the real vault. */
export const PREVIEW_PASSWORD = 'preview the vault here'

/** What a locked case shows on the open site: words Justin wrote to be public. */
export type Teaser = { id: string; title: string; line: string; company: string; timeframe: string }

/**
 * A link that opens the vault: the password rides after the #, which a
 * browser never sends to the server, and the vault reads it, opens, and
 * wipes it from the address bar. Add a case id to land on that case.
 */
export const passLink = (password: string, caseId?: string) => `#${caseId ? `${caseId}&` : ''}pass=${encodeURIComponent(password)}`
