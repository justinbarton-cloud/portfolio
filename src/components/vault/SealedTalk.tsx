'use client'

import { useCallback, useEffect, useState } from 'react'
import type { Slide } from '../../../content/slides'
import { ReelPlayer } from '../reel/ReelPlayer'
import { Padlock } from './Locked'
import { TalkPage } from './TalkPage'
import { deriveKey, forget, openAll, openJson, recall, remember, talkMeta, talkSlot, type TalkMeta } from './crypto'

type Bundle = { id: string; title: string; official: string[]; byKey: Record<string, Slide> }

/*
 * A talk sealed with its own password, at /private/?talk=<id>. The link that
 * carries the password (#pass=) opens it once; after that this browser keeps
 * the talk's key in its own slot, apart from the vault's, so the presenter
 * window and a reload open without asking. A different password from the
 * vault's means the people who can open the vault can't open this.
 *
 * It opens as a page to read, with Present it for the slides. Presenting puts
 * &present in the address, so a reload stays in the slides, and the presenter
 * window (?presenter) goes straight to them. Closing the slides comes back to
 * the page where the reader left it.
 */
export function SealedTalk({ id }: { id: string }) {
  const [state, setState] = useState<'loading' | 'none' | 'locked' | 'open'>('loading')
  const [talk, setTalk] = useState<Bundle | null>(null)
  const [pw, setPw] = useState('')
  const [busy, setBusy] = useState(false)
  const [wrong, setWrong] = useState(false)
  const [presenting, setPresenting] = useState(false)
  const [readAt, setReadAt] = useState(0)

  const unlock = useCallback(
    async (meta: TalkMeta, k: CryptoKey) => {
      try {
        const sealed = await openJson<Bundle>(k, meta.bundle)
        setTalk(await openAll(k, sealed))
        await remember(k, talkSlot(id))
        setState('open')
        return true
      } catch {
        return false
      }
    },
    [id],
  )

  useEffect(() => {
    ;(async () => {
      const q = new URLSearchParams(location.search)
      setPresenting(q.has('present') || q.has('presenter'))
      const meta = await talkMeta(id).catch(() => null)
      if (!meta) return setState('none')
      // The password rides after the # once. Take it, then clear it from the address bar.
      const given = location.hash.startsWith('#pass=') ? decodeURIComponent(location.hash.slice(6)) : null
      if (given !== null) {
        history.replaceState(null, '', location.pathname + location.search)
        if (await unlock(meta, await deriveKey(given, meta))) return
        setWrong(true)
      }
      const k = await recall(talkSlot(id))
      if (k && (await unlock(meta, k))) return
      forget(talkSlot(id))
      setState('locked')
    })()
  }, [id, unlock])

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setWrong(false)
    const meta = await talkMeta(id)
    if (!meta) return setState('none')
    if (!(await unlock(meta, await deriveKey(pw, meta)))) setWrong(true)
    setBusy(false)
  }

  // The address says which view is showing, so a reload or a shared link lands in the same one.
  const view = (present: boolean) => {
    const q = new URLSearchParams(location.search)
    if (present) q.set('present', '')
    else q.delete('present')
    history.replaceState(null, '', `${location.pathname}?${q.toString().replace(/=(&|$)/g, '$1')}`)
  }
  const present = () => {
    setReadAt(scrollY)
    view(true)
    setPresenting(true)
  }
  const read = () => {
    view(false)
    setPresenting(false)
    requestAnimationFrame(() => scrollTo(0, readAt))
  }

  if (state === 'open' && talk)
    return presenting ? (
      <ReelPlayer id={`talk-${id}`} title={talk.title} official={talk.official} byKey={talk.byKey} back={`/private/?talk=${id}`} onClose={read} />
    ) : (
      <TalkPage title={talk.title} slides={talk.official.map((k) => talk.byKey[k]).filter(Boolean)} onPresent={present} />
    )

  return (
    <main className="mx-auto max-w-[1240px] px-6 pt-16 sm:px-10 sm:pt-24">
      <p className="kicker">Private talk</p>
      <h1 className="display mt-4 max-w-[18ch] text-[44px] text-ink sm:text-[64px]">A talk I’m giving, behind its own password.</h1>
      {state === 'none' ? (
        <p className="mt-8 max-w-[38em] text-[20px] leading-relaxed text-ink-soft">This talk isn’t here. The link may be from an older version, so ask me for the current one.</p>
      ) : state === 'locked' ? (
        <form onSubmit={submit} className="mt-10 max-w-[30rem] rounded-[var(--radius)] bg-raised p-7 ring-1 ring-rule">
          <span className="grid size-12 place-items-center rounded-full bg-paper text-accent ring-1 ring-rule">
            <Padlock className="size-6" />
          </span>
          <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">The link I sent you opens it on its own. If you have the password, it works here too.</p>
          <label className="sr-only" htmlFor="talk-pw">
            Password
          </label>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input
              id="talk-pw"
              type="password"
              autoComplete="current-password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              placeholder="Password"
              aria-invalid={wrong}
              aria-describedby={wrong ? 'talk-wrong' : undefined}
              className="min-w-0 flex-1 rounded-[min(var(--radius),999px)] bg-paper px-5 py-3 text-[17px] text-ink ring-1 ring-rule outline-none placeholder:text-ink-faint focus:ring-2 focus:ring-accent"
            />
            <button
              type="submit"
              disabled={!pw || busy}
              className="press rounded-[min(var(--radius),999px)] bg-action px-6 py-3 text-[16px] font-semibold text-on-action disabled:opacity-50"
            >
              {busy ? 'Opening' : 'Open'}
            </button>
          </div>
          {wrong ? (
            <p id="talk-wrong" role="alert" className="mt-3 text-[16px] text-accent">
              That password doesn’t open this talk.
            </p>
          ) : null}
        </form>
      ) : (
        <p className="mt-8 text-[17px] text-ink-faint">Opening&hellip;</p>
      )}
    </main>
  )
}
