'use server'

import {Resend} from 'resend'

export type FormState = {
  ok: boolean
  message: string
  errors?: Partial<Record<'name' | 'email' | 'message', string>>
  values?: Record<string, string>
}

const clean = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? '')
    .replace(/[\r\n]+/g, ' ')
    .trim()
    .slice(0, max)

export async function sendInquiry(_prev: FormState, formData: FormData): Promise<FormState> {
  // Honeypot: real people never fill this hidden field. Bots do.
 if (String(formData.get('hp_check') ?? '').trim() !== '') {
  console.warn('Contact form: honeypot triggered, value:', String(formData.get('hp_check')).slice(0, 40))
  return {ok: true, message: 'Thank you. We will get back to you shortly.'}
}

  const name = clean(formData.get('name'), 100)
  const company = clean(formData.get('company'), 120)
  const email = clean(formData.get('email'), 150)
  const phone = clean(formData.get('phone'), 40)
  const subject = clean(formData.get('subject'), 150)
  const message = String(formData.get('message') ?? '').trim().slice(0, 4000)
  const values = {name, company, email, phone, subject, message}

  const errors: NonNullable<FormState['errors']> = {}
  if (name.length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Please enter a valid email address.'
  if (message.length < 10) errors.message = 'Please tell us a little more (at least 10 characters).'
  if (Object.keys(errors).length > 0) {
    return {ok: false, message: 'Please fix the highlighted fields.', errors, values}
  }

  const apiKey = process.env.RESEND_API_KEY
  const from = process.env.CONTACT_FROM
  const to = (process.env.CONTACT_TO ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)

  if (!apiKey || !from || to.length === 0) {
    console.error('Contact form: RESEND_API_KEY, CONTACT_FROM or CONTACT_TO is missing')
    return {ok: false, message: 'Sorry, the form is not available right now. Please call or email us.', values}
  }

  const resend = new Resend(apiKey)
  const {error} = await resend.emails.send({
    from: 'T&L Website <website@tandlservice.com>',
    to: ['tlservicestz@gmail.com', 'info@tlservices.co.tz'],
    replyTo: email,
    subject: `Website enquiry: ${subject || 'General'} (${name})`,
    text: [
      `Name: ${name}`,
      `Company: ${company || '-'}`,
      `Email: ${email}`,
      `Phone: ${phone || '-'}`,
      `Regarding: ${subject || '-'}`,
      '',
      message,
    ].join('\n'),
  })

  if (error) {
    console.error('Contact form: Resend error', error)
    return {ok: false, message: 'Sorry, we could not send your message. Please try again or call us.', values}
  }

  return {ok: true, message: 'Thank you. We have received your message and will reply shortly.'}
}