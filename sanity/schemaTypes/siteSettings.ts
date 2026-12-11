import {defineField, defineType} from 'sanity'

// One document holding details that appear on many pages
// (header, footer, contact page). Create exactly ONE of these in Studio.
export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  fields: [
    defineField({name: 'companyName', type: 'string', initialValue: 'T&L Services'}),
    defineField({name: 'tagline', type: 'string'}),
    defineField({name: 'email', type: 'string'}),
    defineField({name: 'salesPhone', title: 'Sales phone / WhatsApp', type: 'string'}),
    defineField({name: 'adminPhone', title: 'Admin phone / WhatsApp', type: 'string'}),
    defineField({name: 'address', type: 'text', rows: 3}),
    defineField({name: 'hours', title: 'Business hours', type: 'text', rows: 3}),
    defineField({name: 'logo', type: 'image', fields: [defineField({name: 'alt', type: 'string'})]}),
  ],
  preview: {prepare: () => ({title: 'Site Settings'})},
})