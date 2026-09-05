import {defineType, defineArrayMember, defineField} from 'sanity'
import {CodeIcon, DocumentTextIcon, ImageIcon, InfoOutlineIcon, PlayIcon, ThListIcon} from '@sanity/icons'

/**
 * This is the schema type for block content used in the post and tutorial document types
 * Importing this type into the studio configuration's `schema` property
 * lets you reuse it in other document types with:
 *  {
 *    name: 'someName',
 *    title: 'Some title',
 *    type: 'blockContent'
 *  }
 */

export const blockContentType = defineType({
  title: 'Block Content',
  name: 'blockContent',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      // Styles let you define what blocks can be marked up as.
      styles: [
        {title: 'Normal', value: 'normal'},
        {title: 'H1', value: 'h1'},
        {title: 'H2', value: 'h2'},
        {title: 'H3', value: 'h3'},
        {title: 'H4', value: 'h4'},
        {title: 'Quote', value: 'blockquote'},
      ],
      lists: [
        {title: 'Bullet', value: 'bullet'},
        {title: 'Numbered', value: 'number'},
      ],
      // Marks let you mark up inline text in the Portable Text Editor
      marks: {
        decorators: [
          {title: 'Strong', value: 'strong'},
          {title: 'Emphasis', value: 'em'},
          {title: 'Code', value: 'code'},
          {title: 'Underline', value: 'underline'},
          {title: 'Strike', value: 'strike-through'},
        ],
        annotations: [
          {
            title: 'URL',
            name: 'link',
            type: 'object',
            fields: [
              {
                title: 'URL',
                name: 'href',
                type: 'url',
              },
            ],
          },
        ],
      },
    }),
    defineArrayMember({
      type: 'image',
      icon: ImageIcon,
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          type: 'string',
          title: 'Alternative Text',
        }),
        defineField({
          name: 'caption',
          type: 'string',
          title: 'Caption',
        }),
      ],
    }),
    defineArrayMember({
      type: 'code',
      title: 'Code Block',
      icon: CodeIcon,
      options: {
        withFilename: true,
      },
    }),
    defineArrayMember({
      type: 'object',
      name: 'callout',
      title: 'Callout / Alert Box',
      icon: InfoOutlineIcon,
      options: {
        modal: {
          type: 'popover',
          width: 'auto',
        },
      },
      fields: [
        defineField({
          name: 'type',
          title: 'Callout Type',
          type: 'string',
          options: {
            list: [
              {title: '💡 Tip', value: 'tip'},
              {title: 'ℹ️ Note / Info', value: 'info'},
              {title: '⚠️ Warning', value: 'warning'},
              {title: '🚨 Caution / Critical', value: 'caution'},
              {title: '✅ Success', value: 'success'},
            ],
            layout: 'radio',
          },
          initialValue: 'info',
        }),
        defineField({
          name: 'title',
          title: 'Title (Optional)',
          type: 'string',
          description: 'e.g., "Pro Tip", "Important Security Note"',
        }),
        defineField({
          name: 'content',
          title: 'Content',
          type: 'text',
          rows: 3,
          validation: (Rule) => Rule.required(),
        }),
      ],
      preview: {
        select: {
          title: 'title',
          type: 'type',
          content: 'content',
        },
        prepare({title, type, content}) {
          const typeIcons: Record<string, string> = {
            tip: '💡 Tip',
            info: 'ℹ️ Info',
            warning: '⚠️ Warning',
            caution: '🚨 Caution',
            success: '✅ Success',
          }
          return {
            title: title || typeIcons[type] || 'Callout',
            subtitle: content,
          }
        },
      },
    }),
    defineArrayMember({
      type: 'table',
      name: 'table',
      title: 'Table',
      icon: ThListIcon,
      options: {
        modal: {
          type: 'popover',
          width: 'auto',
        },
      },
    }),
    defineArrayMember({
      type: 'object',
      name: 'youtube',
      title: 'YouTube Video Embed',
      icon: PlayIcon,
      options: {
        modal: {
          type: 'popover',
          width: 'auto',
        },
      },
      fields: [
        defineField({
          name: 'url',
          title: 'YouTube URL',
          type: 'url',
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
          name: 'caption',
          title: 'Caption (Optional)',
          type: 'string',
        }),
      ],
      preview: {
        select: {
          url: 'url',
          caption: 'caption',
        },
        prepare({url, caption}) {
          return {
            title: caption || 'YouTube Video',
            subtitle: url,
          }
        },
      },
    }),
    defineArrayMember({
      type: 'object',
      name: 'markdown',
      title: 'Markdown',
      icon: DocumentTextIcon,
      options: {
        modal: {
          type: 'popover',
          width: 'auto',
        },
      },
      fields: [
        defineField({
          name: 'markdown',
          title: 'Markdown Content',
          type: 'markdown',
          description: 'Write GitHub Flavored Markdown',
          validation: (Rule) => Rule.required(),
        }),
      ],
      preview: {
        select: {
          markdown: 'markdown',
        },
        prepare({markdown}) {
          return {
            title: 'Markdown Block',
            subtitle: markdown ? markdown.slice(0, 80) : 'Empty markdown content',
          }
        },
      },
    }),
  ],
})
