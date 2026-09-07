import {defineField, defineType} from 'sanity'

export const creatorIdeaType = defineType({
  name: 'creatorIdea',
  title: 'Creator Idea',
  type: 'document',
  fields: [
    defineField({
      name: 'mongoId',
      title: 'MongoDB Idea ID',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'idea', title: 'Idea', type: 'text'}),
    defineField({name: 'domain', title: 'Domain', type: 'string'}),
    defineField({
      name: 'type',
      title: 'Type',
      type: 'string',
      options: {list: ['app', 'server']},
    }),
    defineField({
      name: 'descriptionMd',
      title: 'Description (Markdown)',
      type: 'markdown',
    }),
    defineField({name: 'usedCount', title: 'Used Count', type: 'number'}),
    defineField({name: 'createdByUserId', title: 'Created By User ID', type: 'string'}),
    defineField({name: 'isPublic', title: 'Is Public', type: 'boolean'}),
  ],
  preview: {
    select: {title: 'idea', subtitle: 'domain'},
  },
})
