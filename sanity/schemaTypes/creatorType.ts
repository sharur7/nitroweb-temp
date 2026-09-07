import {defineField, defineType} from 'sanity'

export const creatorType = defineType({
  name: 'creator',
  title: 'Creator',
  type: 'document',
  fields: [
    defineField({
      name: 'mongoId',
      title: 'MongoDB Creator ID',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'name', title: 'Name', type: 'string'}),
    defineField({name: 'email', title: 'Email', type: 'string'}),
    defineField({name: 'pictureUrl', title: 'Picture URL', type: 'url'}),
    defineField({name: 'referralId', title: 'Referral ID', type: 'string'}),
    defineField({name: 'referralCount', title: 'Referral Count', type: 'number'}),
    defineField({name: 'creditsGranted', title: 'Credits Granted', type: 'boolean'}),
  ],
  preview: {
    select: {title: 'name', subtitle: 'email'},
  },
})
