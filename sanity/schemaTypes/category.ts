import {defineField, defineType} from 'sanity'

// Families (Mining Chemicals) and categories (Flocculants) are the same type;
// a category points to its parent family via `parent`.
export const category = defineType({
  name: 'category',
  title: 'Category',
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
      name: 'parent',
      title: 'Parent category',
      type: 'reference',
      to: [{type: 'category'}],
      description: 'Leave empty for a top-level family (e.g. Mining Chemicals).',
    }),
    defineField({name: 'summary', type: 'text', rows: 3}),
    defineField({
      name: 'image',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', type: 'string', title: 'Alt text'})],
    }),
    defineField({name: 'order', type: 'number', initialValue: 100}),
  ],
  orderings: [{title: 'Display order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  preview: {select: {title: 'name', subtitle: 'parent.name', media: 'image'}},
})