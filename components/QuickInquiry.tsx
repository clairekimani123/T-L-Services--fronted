'use client'

import {useActionState} from 'react'
import {sendInquiry, type FormState} from '@/lib/inquiry'

const initial: FormState = {ok: false, message: ''}
const field =
  'w-full rounded border border-white/30 bg-white/10 px-3 py-2.5 text-white placeholder:text-white/70 focus:border-white focus:outline-2 focus:outline-accent'

export default function QuickInquiry() {
  const [state, action, pending] = useActionState(sendInquiry, initial)
  const v = state.values ?? {}
  const err = state.errors ?? {}

  return (
    <form action={action} className="space-y-3" noValidate>
      {state.message && (
        <p
          role={state.ok ? 'status' : 'alert'}
          className={`rounded p-2.5 text-sm ${state.ok ? 'bg-green-100 text-green-900' : 'bg-red-100 text-red-900'}`}
        >
          {state.message}
        </p>
      )}
      <input type="text" name="hp_check" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <input type="hidden" name="subject" value="Quick inquiry (website footer)" />

      <div>
        <label htmlFor="qi-name" className="sr-only">
          Your name
        </label>
        <input id="qi-name" name="name" placeholder="Your Name" autoComplete="name" required defaultValue={v.name} aria-invalid={!!err.name} className={field} />
        {err.name && <p className="mt-1 text-sm text-red-200">{err.name}</p>}
      </div>
      <div>
        <label htmlFor="qi-email" className="sr-only">
          Your email
        </label>
        <input id="qi-email" name="email" type="email" placeholder="Your Email" autoComplete="email" required defaultValue={v.email} aria-invalid={!!err.email} className={field} />
        {err.email && <p className="mt-1 text-sm text-red-200">{err.email}</p>}
      </div>
      <div>
        <label htmlFor="qi-message" className="sr-only">
          Your message
        </label>
        <textarea id="qi-message" name="message" rows={3} placeholder="Your Message" required defaultValue={v.message} aria-invalid={!!err.message} className={field} />
        {err.message && <p className="mt-1 text-sm text-red-200">{err.message}</p>}
      </div>
      <button
        type="submit"
        disabled={pending}
        className="rounded bg-accent-dark px-6 py-2.5 font-semibold text-white hover:brightness-110 disabled:opacity-60"
      >
        {pending ? 'Sending…' : 'Send'}
      </button>
    </form>
  )
}