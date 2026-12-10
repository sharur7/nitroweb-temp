import {UserIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const authorType = defineType({
  name: 'author',
  title: 'Author',
  type: 'document',
  icon: UserIcon,
  fields: [
    defineField({
      name: 'name',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {
        source: 'name',
      },
      description: 'Used for the author page URL, e.g. /blog/author/hemant-jadhav. Click "Generate" to create it from the name.',
    }),
    defineField({
      name: 'role',
      title: 'Role / title',
      type: 'string',
      description: 'Shown under the name on the author page, e.g. "Developer Advocate, NitroStack".',
    }),
    defineField({
      name: 'image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'bio',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'block',
          styles: [{title: 'Normal', value: 'normal'}],
          lists: [],
        }),
      ],
    }),
    defineField({
      name: 'social',
      title: 'Social links',
      type: 'object',
      description: 'Shown as icons on the author page. Paste full profile URLs (or a handle for X / GitHub).',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({name: 'x', title: 'X (Twitter)', type: 'string'}),
        defineField({name: 'linkedin', title: 'LinkedIn', type: 'string'}),
        defineField({name: 'github', title: 'GitHub', type: 'string'}),
        defineField({name: 'website', title: 'Website', type: 'string'}),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'name',
      media: 'image',
    },
  },
})




