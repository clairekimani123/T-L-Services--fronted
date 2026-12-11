import {defineField, defineType} from 'sanity'

export const product = defineType({
  name: 'product',
  title: 'Product',
  type: 'document',
  fields: [
    defineField({name: 'name', type: 'string', validation: (r) => r.required()}),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {source: 'name', maxLength: 96},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'category',
      type: 'reference',
      to: [{type: 'category'}],
      validation: (r) => r.required(),
    }),
    defineField({name: 'summary', type: 'text', rows: 2, validation: (r) => r.max(200)}),
    defineField({name: 'description', type: 'array', of: [{type: 'block'}]}),
    defineField({
      name: 'specs',
      title: 'Specifications',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'spec',
          fields: [
            defineField({name: 'label', type: 'string', validation: (r) => r.required()}),
            defineField({name: 'value', type: 'string', validation: (r) => r.required()}),
          ],
          preview: {select: {title: 'label', subtitle: 'value'}},
        },
      ],
    }),
    defineField({
      name: 'images',
      type: 'array',
      of: [
        {
          type: 'image',
          options: {hotspot: true},
          fields: [
            defineField({
              name: 'alt',
              type: 'string',
              title: 'Alt text',
              validation: (r) => r.required(),
            }),
          ],
        },
      ],
    }),
    defineField({name: 'datasheet', title: 'Datasheet (PDF)', type: 'file', options: {accept: '.pdf'}}),
    defineField({name: 'sds', title: 'Safety Data Sheet (PDF)', type: 'file', options: {accept: '.pdf'}}),
    defineField({name: 'featured', type: 'boolean', initialValue: false}),
  ],
  preview: {select: {title: 'name', subtitle: 'category.name', media: 'images.0'}},
})