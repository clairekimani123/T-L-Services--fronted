'use client'

import {useActionState} from 'react'
import {sendInquiry, type FormState} from '@/lib/inquiry'

const initial: FormState = {ok: false, message: ''}

const input =
  'mt-1 w-full rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-brand-blue focus:outline-2 focus:outline-brand-blue'

export default function ContactForm({defaultSubject = ''}: {defaultSubject?: string}) {
  const [state, action, pending] = useActionState(sendInquiry, initial)
  const v = state.values ?? {}
  const err = state.errors ?? {}

  // if (state.ok) {
  //   return (
  //     <div role="status" className="rounded-lg border border-green-300 bg-green-50 p-6 text-green-900">
  //       <p className="font-semibold">{state.message}</p>
  //     </div>
  //   )
  // }

  return (
    <form action={action} className="space-y-4" noValidate>
      {state.message && (
  <p
    role={state.ok ? 'status' : 'alert'}
    className={
      state.ok
        ? 'rounded border border-green-300 bg-green-50 p-3 text-sm font-medium text-green-900'
        : 'rounded border border-red-300 bg-red-50 p-3 text-sm text-red-800'
    }
  >
    {state.message}
  </p>
)}

      {/* Honeypot: hidden from people, bots fill it */}
     <input type="text" name="hp_check" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-medium text-brand-navy">
            Name *
          </label>
          <input
            id="name"
            name="name"
            required
            autoComplete="name"
            defaultValue={v.name}
            aria-invalid={!!err.name}
            aria-describedby={err.name ? 'name-err' : undefined}
            className={input}
          />
          {err.name && (
            <p id="name-err" className="mt-1 text-sm text-red-700">
              {err.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="company" className="font-medium text-brand-navy">
            Company
          </label>
          <input id="company" name="company" autoComplete="organization" defaultValue={v.company} className={input} />
        </div>
        <div>
          <label htmlFor="email" className="font-medium text-brand-navy">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            defaultValue={v.email}
            aria-invalid={!!err.email}
            aria-describedby={err.email ? 'email-err' : undefined}
            className={input}
          />
          {err.email && (
            <p id="email-err" className="mt-1 text-sm text-red-700">
              {err.email}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className="font-medium text-brand-navy">
            Phone / WhatsApp
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" defaultValue={v.phone} className={input} />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="font-medium text-brand-navy">
          Enquiry about
        </label>
        <input id="subject" name="subject" defaultValue={v.subject ?? defaultSubject} className={input} />
      </div>

      <div>
        <label htmlFor="message" className="font-medium text-brand-navy">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          defaultValue={v.message}
          aria-invalid={!!err.message}
          aria-describedby={err.message ? 'message-err' : undefined}
          className={input}
        />
        {err.message && (
          <p id="message-err" className="mt-1 text-sm text-red-700">
            {err.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-accent-dark px-6 py-3 font-semibold text-white hover:brightness-110 disabled:opacity-60"
      >
        {pending ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}