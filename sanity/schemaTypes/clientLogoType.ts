import {ImageIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const clientLogoType = defineType({
  name: 'clientLogo',
  title: 'Client Logo',
  type: 'document',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'name',
      title: 'Company Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logo Image',
      type: 'image',
      description: 'Upload the company logo (SVG preferred)',
      options: {
        accept: 'image/*',
      },
    }),
    defineField({
      name: 'logoUrl',
      title: 'External Logo URL',
      type: 'url',
      description: 'Alternative: provide an external URL for the logo (e.g. for SVGs hosted elsewhere)',
    }),
    defineField({
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first',
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'logo',
    },
  },
})
