import {UserIcon} from '@sanity/icons'
import {defineField, defineType} from 'sanity'

export const developerTestimonialType = defineType({
  name: 'developerTestimonial',
  title: 'Developer Testimonial',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'authorName',
      title: 'Author Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'authorHandle',
      title: 'Author Handle',
      type: 'string',
      description: 'Social media handle, e.g. @emmaai',
    }),
    defineField({
      name: 'authorAvatar',
      title: 'Author Avatar',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'text',
      title: 'Testimonial Text',
      type: 'text',
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'link',
      title: 'Link',
      type: 'url',
      description: 'Optional link to original post or profile',
    }),
    defineField({
      name: 'pages',
      title: 'Display on Pages',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'Home', value: 'home'},
          {title: 'Cloud', value: 'cloud'},
          {title: 'Studio', value: 'studio'},
        ],
      },
      description: 'Select which pages this testimonial should appear on',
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
      title: 'authorName',
      subtitle: 'authorHandle',
      media: 'authorAvatar',
    },
  },
})
