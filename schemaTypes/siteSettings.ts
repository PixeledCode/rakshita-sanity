import {defineType, defineField, defineArrayMember} from 'sanity'
import {CogIcon} from '@sanity/icons'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({
      name: 'hero',
      title: 'Hero Section',
      type: 'object',
      fields: [
        defineField({
          name: 'headline',
          title: 'Headline',
          type: 'string',
          description: 'e.g. "Hi, I am Rakshita, and I\'m a Filmmaker."',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'topbar',
      title: 'Topbar',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'topbarText',
              title: 'Topbar Text',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'about',
      title: 'About Section',
      type: 'object',
      fields: [
        defineField({
          name: 'name',
          title: 'Name',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'bio',
          title: 'Bio',
          type: 'array',
          of: [defineArrayMember({type: 'block'})],
        }),
        defineField({
          name: 'quote',
          title: 'Quote',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'photo',
          title: 'Photo',
          type: 'image',
          options: {hotspot: true},
        }),
      ],
    }),
    defineField({
      name: 'archive',
      title: 'Archive Section',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          description: 'e.g. "An Archive of my Creative Experiments"',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'archiveSubtitle',
          title: 'Archit Subtitle',
          type: 'string',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'images',
          title: 'Images',
          description: 'Images shown in the marquee loop',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'image',
              options: {hotspot: true},
              fields: [
                defineField({
                  name: 'alt',
                  title: 'Alt text',
                  type: 'string',
                }),
              ],
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'bottomBar',
      title: 'Bottombar',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          fields: [
            defineField({
              name: 'bottombarText',
              title: 'Bottombar Text',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'contact',
      title: 'Contact Section',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Heading',
          type: 'string',
          description: 'e.g. "Let\'s Talk..."',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'subtext',
          title: 'Subtext',
          type: 'string',
          description: 'Short line next to the heading',
        }),
        defineField({
          name: 'email',
          title: 'Email',
          type: 'string',
          validation: (rule) => rule.email(),
        }),
        defineField({
          name: 'phone',
          title: 'Phone',
          type: 'string',
        }),

        defineField({
          name: 'socials',
          title: 'Social Links',
          type: 'array',
          of: [
            defineArrayMember({
              type: 'object',
              fields: [
                defineField({
                  name: 'platform',
                  title: 'Platform',
                  type: 'string',
                  description: 'e.g. Instagram, LinkedIn, YouTube',
                  validation: (rule) => rule.required(),
                }),
                defineField({
                  name: 'url',
                  title: 'URL',
                  type: 'url',
                  validation: (rule) => rule.required(),
                }),
              ],
              preview: {
                select: {title: 'platform', subtitle: 'url'},
              },
            }),
          ],
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({title: 'Site Settings'}),
  },
})
