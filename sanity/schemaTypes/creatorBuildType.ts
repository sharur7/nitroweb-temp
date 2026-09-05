import {defineField, defineType} from 'sanity'

export const creatorBuildType = defineType({
  name: 'creatorBuild',
  title: 'Creator Build',
  type: 'document',
  fields: [
    defineField({
      name: 'mongoId',
      title: 'MongoDB Build ID',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'mongoCreatorId',
      title: 'MongoDB Creator ID',
      type: 'string',
    }),
    defineField({
      name: 'mongoIdeaId',
      title: 'MongoDB Idea ID',
      type: 'string',
    }),
    defineField({
      name: 'creator',
      title: 'Creator',
      type: 'reference',
      to: [{type: 'creator'}],
    }),
    defineField({name: 'creatorName', title: 'Creator Name', type: 'string'}),
    defineField({name: 'creatorEmail', title: 'Creator Email', type: 'string'}),
    defineField({name: 'creatorPictureUrl', title: 'Creator Picture URL', type: 'url'}),
    defineField({name: 'ideaText', title: 'Idea (plain text)', type: 'text'}),
    defineField({name: 'domain', title: 'Domain', type: 'string'}),
    defineField({
      name: 'ideaType',
      title: 'Idea Type',
      type: 'string',
      options: {list: ['app', 'server']},
    }),
    defineField({
      name: 'descriptionMd',
      title: 'Description (Markdown)',
      type: 'markdown',
    }),
    defineField({
      name: 'deploymentStatus',
      title: 'Deployment Status',
      type: 'string',
      options: {
        list: ['draft', 'deploying', 'deployed', 'failed'],
      },
    }),
    defineField({name: 'deployedLink', title: 'Deployed Link', type: 'url'}),
    defineField({name: 'repositoryLink', title: 'Repository Link', type: 'url'}),
    defineField({name: 'socialLink', title: 'Social Link', type: 'url'}),
    defineField({name: 'upvoteCount', title: 'Upvote Count', type: 'number'}),
    defineField({
      name: 'images',
      title: 'Images',
      type: 'array',
      of: [{type: 'url'}],
    }),
  ],
  preview: {
    select: {
      title: 'ideaText',
      subtitle: 'creatorName',
    },
  },
})
