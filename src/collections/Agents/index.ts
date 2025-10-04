import type { CollectionConfig } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { authenticated } from '../../access/authenticated'
import { anyone } from '../../access/anyone'
import { slugField } from '@/fields/slug'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Agents: CollectionConfig<'agents'> = {
  slug: 'agents',
  labels: {
    singular: 'Agent',
    plural: 'Agents',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['name', 'title', 'email', 'phone', 'updatedAt'],
    useAsTitle: 'name',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Basic Info',
          fields: [
            {
              name: 'name',
              type: 'text',
              required: true,
              admin: {
                description: 'Full name of the agent',
              },
            },
            {
              name: 'title',
              type: 'text',
              required: true,
              defaultValue: 'Real Estate Agent',
              admin: {
                description: 'Professional title (e.g., "Senior Real Estate Agent", "Broker")',
              },
            },
            {
              name: 'photo',
              type: 'upload',
              relationTo: 'media',
              required: true,
              admin: {
                description: 'Professional headshot photo',
              },
            },
            {
              name: 'bio',
              type: 'richText',
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
                    FixedToolbarFeature(),
                    InlineToolbarFeature(),
                  ]
                },
              }),
              required: true,
              admin: {
                description: 'Agent biography and background',
              },
            },
          ],
        },
        {
          label: 'Contact Info',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'email',
                  type: 'email',
                  required: true,
                  admin: {
                    width: '50%',
                  },
                },
                {
                  name: 'phone',
                  type: 'text',
                  required: true,
                  validate: (value: unknown) => {
                    if (value && typeof value === 'string' && !/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(value)) {
                      return 'Please enter a valid phone number'
                    }
                    return true
                  },
                  admin: {
                    width: '50%',
                    description: 'Phone number (e.g., (555) 123-4567)',
                  },
                },
              ],
            },
            {
              name: 'officeAddress',
              type: 'textarea',
              admin: {
                description: 'Office address for contact page',
              },
            },
            {
              name: 'socialMedia',
              type: 'group',
              label: 'Social Media',
              fields: [
                {
                  name: 'facebook',
                  type: 'text',
                  admin: {
                    description: 'Facebook profile URL',
                  },
                },
                {
                  name: 'instagram',
                  type: 'text',
                  admin: {
                    description: 'Instagram profile URL',
                  },
                },
                {
                  name: 'linkedin',
                  type: 'text',
                  admin: {
                    description: 'LinkedIn profile URL',
                  },
                },
                {
                  name: 'twitter',
                  type: 'text',
                  admin: {
                    description: 'Twitter profile URL',
                  },
                },
                {
                  name: 'youtube',
                  type: 'text',
                  admin: {
                    description: 'YouTube channel URL',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Professional Info',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'licenseNumber',
                  type: 'text',
                  admin: {
                    width: '50%',
                    description: 'Real estate license number',
                  },
                },
                {
                  name: 'yearsExperience',
                  type: 'number',
                  min: 0,
                  admin: {
                    width: '50%',
                    description: 'Years of real estate experience',
                  },
                },
              ],
            },
            {
              name: 'specialties',
              type: 'array',
              label: 'Specialties',
              fields: [
                {
                  name: 'specialty',
                  type: 'text',
                  required: true,
                },
              ],
              admin: {
                description: 'Areas of expertise (e.g., "First-time buyers", "Luxury homes", "Investment properties")',
              },
            },
            {
              name: 'certifications',
              type: 'array',
              label: 'Certifications',
              fields: [
                {
                  name: 'certification',
                  type: 'text',
                  required: true,
                },
              ],
              admin: {
                description: 'Professional certifications and designations',
              },
            },
            {
              name: 'languages',
              type: 'array',
              label: 'Languages Spoken',
              fields: [
                {
                  name: 'language',
                  type: 'text',
                  required: true,
                },
              ],
              admin: {
                description: 'Languages the agent speaks',
              },
            },
          ],
        },
        {
          label: 'Statistics',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'propertiesSold',
                  type: 'number',
                  min: 0,
                  admin: {
                    width: '33%',
                    description: 'Total properties sold',
                  },
                },
                {
                  name: 'totalSalesVolume',
                  type: 'number',
                  min: 0,
                  admin: {
                    width: '33%',
                    description: 'Total sales volume in dollars',
                  },
                },
                {
                  name: 'clientSatisfactionRate',
                  type: 'number',
                  min: 0,
                  max: 100,
                  admin: {
                    width: '33%',
                    description: 'Client satisfaction percentage',
                  },
                },
              ],
            },
            {
              name: 'awards',
              type: 'array',
              label: 'Awards & Recognition',
              fields: [
                {
                  name: 'award',
                  type: 'text',
                  required: true,
                },
                {
                  name: 'year',
                  type: 'number',
                  min: 1990,
                  max: new Date().getFullYear(),
                },
              ],
              admin: {
                description: 'Professional awards and recognition',
              },
            },
          ],
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),
            MetaDescriptionField({}),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Featured Agent',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Display prominently on homepage',
      },
    },
    {
      name: 'isTeamLead',
      type: 'checkbox',
      label: 'Team Lead',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Mark as team leader/principal agent',
      },
    },
    ...slugField(),
  ],
}
