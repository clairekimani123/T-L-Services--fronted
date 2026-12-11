import {defineField, defineType} from 'sanity'

export const service = defineType({
  name: 'service',
  title: 'Service',
  type: 'document',
  fields: [
    defineField({name: 'title', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (r) => r.required(),
    }),
    defineField({name: 'summary', type: 'text', rows: 3}),
    defineField({name: 'body', type: 'array', of: [{type: 'block'}]}),
    defineField({name: 'order', type: 'number', initialValue: 100}),
  ],
})