import {DocumentTextIcon} from '@sanity/icons'
import {defineArrayMember, defineField, defineType} from 'sanity'

export const postType = defineType({
  name: 'post',
  title: 'Post',
  type: 'document',
  icon: DocumentTextIcon,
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
      description: 'Optional co-authors or contributors for this post',
    }),
    defineField({
      name: 'mainImage',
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
      description: 'Short description of the post',
      rows: 3,
    }),
    defineField({
      name: 'tldr',
      title: 'TL;DR',
      type: 'text',
      rows: 3,
      description:
        'Answer the main question of this post directly — what it is and why it matters. Aim for about 40–60 words so AI answer engines can quote it; longer is fine, there is no limit. Shown in a highlighted box at the top of the article (falls back to the excerpt if empty).',
      validation: (Rule) =>
        Rule.custom((value?: string) => {
          if (!value) return true
          const words = value.trim().split(/\s+/).length
          return words >= 40 || `About 40–60 words works best for AI answers (this has ${words}). Longer is fine.`
        }).warning(),
    }),
    defineField({
      name: 'faqs',
      title: 'FAQs',
      type: 'array',
      description: 'Optional questions & answers shown at the bottom of the post (also added as FAQ structured data).',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'faq',
          fields: [
            defineField({name: 'question', title: 'Question', type: 'string', validation: (Rule) => Rule.required()}),
            defineField({
              name: 'answer',
              title: 'Answer',
              type: 'text',
              rows: 4,
              description: 'Start with the direct answer in the first sentence. About 40–60 words works best.',
              validation: (Rule) => [
                Rule.required(),
                Rule.custom((value?: string) => {
                  if (!value) return true
                  const words = value.trim().split(/\s+/).length
                  return words <= 90 || `Long answers get quoted less by AI answer engines (${words} words). Consider leading with a 40–60 word answer.`
                }).warning(),
              ],
            }),
          ],
          preview: {select: {title: 'question', subtitle: 'answer'}},
        }),
      ],
    }),
    defineField({
      name: 'faqText',
      title: 'FAQs (paste)',
      type: 'text',
      rows: 12,
      description:
        'Paste all your FAQs at once instead of adding them one by one. Start each question with "Q:" and each answer with "A:" (or use "### Question?" headings). They appear in the FAQ section and in the FAQ structured data together with the items above. Question headings inside the article body (e.g. "### What is Code Mode?") are also picked up automatically for structured data.',
      placeholder: 'Q: What is Code Mode?\nA: Code Mode lets an agent write one small program that calls several tools…\n\nQ: Does Code Mode always cost less?\nA: …',
      validation: (Rule) =>
        Rule.custom((value?: string) => {
          if (!value || !value.trim()) return true
          const questions = value.split('\n').filter((l) => /^\s*((q|question)\s*[:.)-]|#{1,6}\s|\*\*.+\?\*\*\s*$)/i.test(l)).length
          return questions > 0 || 'No questions found. Start each question with "Q:" and each answer with "A:".'
        }).warning(),
    }),
    defineField({
      name: 'isTutorial',
      title: 'Is Tutorial',
      type: 'boolean',
      description: 'Mark this post as a tutorial',
      initialValue: false,
    }),
    defineField({
      name: 'isQuickGuide',
      title: 'Is Quick Guide',
      type: 'boolean',
      description: 'Mark this post as a quick guide',
      initialValue: false,
    }),
    defineField({
      name: 'rating',
      title: 'Rating',
      type: 'number',
      description: 'Rating from 1 to 5',
      validation: (Rule) => Rule.min(1).max(5),
    }),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
    }),
    defineField({
      name: 'body',
      type: 'blockContent',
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
    },
    prepare(selection) {
      const {author, coAuthor0, coAuthor1} = selection
      const authors = [author, coAuthor0, coAuthor1].filter(Boolean)
      let subtitle = ''
      if (authors.length === 1) {
        subtitle = `by ${authors[0]}`
      } else if (authors.length > 1) {
        subtitle = `by ${authors.join(', ')}`
      }
      return {...selection, subtitle}
    },
  },
})




