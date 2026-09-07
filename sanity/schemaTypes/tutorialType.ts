import {VideoIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const tutorialType = defineType({
  name: 'tutorial',
  title: 'Tutorial',
  type: 'document',
  icon: VideoIcon,
  fields: [
    defineField({
      name: 'title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      options: {
        source: 'title',
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'author',
      type: 'reference',
      to: {type: 'author'},
    }),
    defineField({
      name: 'coAuthors',
      title: 'Co-Authors',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: {type: 'author'}})],
      description: 'Optional co-authors or contributors for this tutorial',
    }),
    defineField({
      name: 'mainImage',
      title: 'Thumbnail Image',
      type: 'image',
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative text',
        })
      ]
    }),
    defineField({
      name: 'categories',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: {type: 'category'}})],
    }),
    defineField({
      name: 'tags',
      title: 'Tags',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: {type: 'tag'}})],
      options: {
        layout: 'tags',
      },
    }),
    defineField({
      name: 'excerpt',
      title: 'Excerpt',
      type: 'text',
      description: 'Short description of the tutorial',
      rows: 3,
    }),
    defineField({
      name: 'youtubeUrl',
      title: 'YouTube Video URL',
      type: 'url',
      description: 'Full YouTube video URL (e.g., https://www.youtube.com/watch?v=VIDEO_ID)',
      validation: (Rule) => 
        Rule.required().custom((url) => {
          if (!url) return 'YouTube URL is required'
          if (!url.includes('youtube.com') && !url.includes('youtu.be')) {
            return 'Must be a valid YouTube URL'
          }
          return true
        }),
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'body',
      type: 'blockContent',
      description: 'Additional content or description for the tutorial',
    }),
    defineField({
      name: 'seo',
      title: 'SEO',
      type: 'object',
      fields: [
        defineField({
          name: 'metaTitle',
          title: 'Meta Title',
          type: 'string',
        }),
        defineField({
          name: 'metaDescription',
          title: 'Meta Description',
          type: 'text',
          rows: 3,
        }),
        defineField({
          name: 'keywords',
          title: 'Keywords',
          type: 'array',
          of: [{type: 'string'}],
        }),
        defineField({
          name: 'ogImage',
          title: 'Open Graph Image',
          type: 'image',
          options: {
            hotspot: true,
          },
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      author: 'author.name',
      coAuthor0: 'coAuthors.0.name',
      coAuthor1: 'coAuthors.1.name',
      media: 'mainImage',
      youtubeUrl: 'youtubeUrl',
    },
    prepare(selection) {
      const {author, coAuthor0, coAuthor1, youtubeUrl} = selection
      const authors = [author, coAuthor0, coAuthor1].filter(Boolean)
      const authorsText = authors.length > 0 ? `by ${authors.join(', ')}` : ''
      return {
        ...selection,
        subtitle: authorsText ? `${authorsText}${youtubeUrl ? ' • Video' : ''}` : youtubeUrl ? 'Video Tutorial' : 'Tutorial'
      }
    },
  },
})



