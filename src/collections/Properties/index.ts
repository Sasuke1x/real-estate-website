import type { CollectionConfig } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  HorizontalRuleFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { slugField } from '@/fields/slug'
import { populatePublishedAt } from '../../hooks/populatePublishedAt'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'
import { revalidateDelete, revalidateProperty } from './hooks/revalidateProperty'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

export const Properties: CollectionConfig<'properties'> = {
  slug: 'properties',
  labels: {
    singular: 'Property',
    plural: 'Properties',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  defaultPopulate: {
    title: true,
    slug: true,
    price: true,
    address: true,
    city: true,
    state: true,
    bedrooms: true,
    bathrooms: true,
    squareFootage: true,
    status: true,
    featured: true,
    gallery: true,
    propertyType: true,
  },
  admin: {
    defaultColumns: ['title', 'price', 'status', 'featured', 'updatedAt'],
    livePreview: {
      url: ({ data, req }) => {
        const path = generatePreviewPath({
          slug: typeof data?.slug === 'string' ? data.slug : '',
          collection: 'properties',
          req,
        })
        return path
      },
    },
    preview: (data, { req }) =>
      generatePreviewPath({
        slug: typeof data?.slug === 'string' ? data.slug : '',
        collection: 'properties',
        req,
      }),
    useAsTitle: 'title',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Property Details',
          fields: [
            {
              name: 'title',
              type: 'text',
              required: true,
              admin: {
                description: 'Property listing title (e.g., "Beautiful 4BR Colonial in Westside")',
              },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'price',
                  type: 'number',
                  required: true,
                  min: 0,
                  admin: {
                    description: 'Listing price in dollars',
                    width: '33%',
                  },
                },
                {
                  name: 'propertyType',
                  type: 'select',
                  required: true,
                  options: [
                    { label: 'Single Family', value: 'single-family' },
                    { label: 'Condo', value: 'condo' },
                    { label: 'Townhouse', value: 'townhouse' },
                    { label: 'Multi-Family', value: 'multi-family' },
                    { label: 'Land', value: 'land' },
                    { label: 'Commercial', value: 'commercial' },
                  ],
                  defaultValue: 'single-family',
                  admin: {
                    width: '33%',
                  },
                },
                {
                  name: 'status',
                  type: 'select',
                  required: true,
                  dbName: 'listing_status',
                  options: [
                    { label: 'For Sale', value: 'for-sale' },
                    { label: 'Pending', value: 'pending' },
                    { label: 'Sold', value: 'sold' },
                    { label: 'Off Market', value: 'off-market' },
                    { label: 'Coming Soon', value: 'coming-soon' },
                  ],
                  defaultValue: 'for-sale',
                  admin: {
                    width: '33%',
                  },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'bedrooms',
                  type: 'number',
                  min: 0,
                  admin: {
                    width: '25%',
                    description: 'Number of bedrooms',
                  },
                },
                {
                  name: 'bathrooms',
                  type: 'number',
                  min: 0,
                  admin: {
                    width: '25%',
                    description: 'Number of bathrooms (use decimals for half baths like 2.5)',
                  },
                },
                {
                  name: 'squareFootage',
                  type: 'number',
                  min: 0,
                  admin: {
                    width: '25%',
                    description: 'Total square footage',
                  },
                },
                {
                  name: 'yearBuilt',
                  type: 'number',
                  min: 1800,
                  max: new Date().getFullYear() + 1,
                  admin: {
                    width: '25%',
                    description: 'Year property was built',
                  },
                },
              ],
            },
            {
              name: 'description',
              type: 'richText',
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
                    FixedToolbarFeature(),
                    InlineToolbarFeature(),
                    HorizontalRuleFeature(),
                  ]
                },
              }),
              required: true,
              admin: {
                description: 'Detailed property description',
              },
            },
          ],
        },
        {
          label: 'Location',
          fields: [
            {
              name: 'address',
              type: 'text',
              required: true,
              admin: {
                description: 'Street address',
              },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'city',
                  type: 'text',
                  required: true,
                  admin: {
                    width: '40%',
                  },
                },
                {
                  name: 'state',
                  type: 'select',
                  required: true,
                  options: [
                    { label: 'Alabama', value: 'AL' },
                    { label: 'Alaska', value: 'AK' },
                    { label: 'Arizona', value: 'AZ' },
                    { label: 'Arkansas', value: 'AR' },
                    { label: 'California', value: 'CA' },
                    { label: 'Colorado', value: 'CO' },
                    { label: 'Connecticut', value: 'CT' },
                    { label: 'Delaware', value: 'DE' },
                    { label: 'Florida', value: 'FL' },
                    { label: 'Georgia', value: 'GA' },
                    { label: 'Hawaii', value: 'HI' },
                    { label: 'Idaho', value: 'ID' },
                    { label: 'Illinois', value: 'IL' },
                    { label: 'Indiana', value: 'IN' },
                    { label: 'Iowa', value: 'IA' },
                    { label: 'Kansas', value: 'KS' },
                    { label: 'Kentucky', value: 'KY' },
                    { label: 'Louisiana', value: 'LA' },
                    { label: 'Maine', value: 'ME' },
                    { label: 'Maryland', value: 'MD' },
                    { label: 'Massachusetts', value: 'MA' },
                    { label: 'Michigan', value: 'MI' },
                    { label: 'Minnesota', value: 'MN' },
                    { label: 'Mississippi', value: 'MS' },
                    { label: 'Missouri', value: 'MO' },
                    { label: 'Montana', value: 'MT' },
                    { label: 'Nebraska', value: 'NE' },
                    { label: 'Nevada', value: 'NV' },
                    { label: 'New Hampshire', value: 'NH' },
                    { label: 'New Jersey', value: 'NJ' },
                    { label: 'New Mexico', value: 'NM' },
                    { label: 'New York', value: 'NY' },
                    { label: 'North Carolina', value: 'NC' },
                    { label: 'North Dakota', value: 'ND' },
                    { label: 'Ohio', value: 'OH' },
                    { label: 'Oklahoma', value: 'OK' },
                    { label: 'Oregon', value: 'OR' },
                    { label: 'Pennsylvania', value: 'PA' },
                    { label: 'Rhode Island', value: 'RI' },
                    { label: 'South Carolina', value: 'SC' },
                    { label: 'South Dakota', value: 'SD' },
                    { label: 'Tennessee', value: 'TN' },
                    { label: 'Texas', value: 'TX' },
                    { label: 'Utah', value: 'UT' },
                    { label: 'Vermont', value: 'VT' },
                    { label: 'Virginia', value: 'VA' },
                    { label: 'Washington', value: 'WA' },
                    { label: 'West Virginia', value: 'WV' },
                    { label: 'Wisconsin', value: 'WI' },
                    { label: 'Wyoming', value: 'WY' },
                  ],
                  admin: {
                    width: '30%',
                  },
                },
                {
                  name: 'zipCode',
                  type: 'text',
                  required: true,
                  validate: (value: unknown) => {
                    if (value && typeof value === 'string' && !/^\d{5}(-\d{4})?$/.test(value)) {
                      return 'Please enter a valid ZIP code'
                    }
                    return true
                  },
                  admin: {
                    width: '30%',
                    description: 'ZIP code (e.g., 12345 or 12345-6789)',
                  },
                },
              ],
            },
            {
              name: 'neighborhood',
              type: 'relationship',
              relationTo: 'neighborhoods',
              hasMany: false,
              admin: {
                description: 'Select the neighborhood or area',
              },
            },
            {
              name: 'lotSize',
              type: 'text',
              admin: {
                description: 'Lot size (e.g., "0.25 acres", "6,000 sq ft")',
              },
            },
          ],
        },
        {
          label: 'Media',
          fields: [
            {
              name: 'gallery',
              type: 'array',
              label: 'Photo Gallery',
              minRows: 1,
              maxRows: 50,
              labels: {
                singular: 'Photo',
                plural: 'Photos',
              },
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                },
                {
                  name: 'caption',
                  type: 'text',
                  admin: {
                    description: 'Optional caption for the image',
                  },
                },
              ],
              admin: {
                description: 'Upload property photos (first image will be the main listing photo)',
              },
            },
            {
              name: 'virtualTourUrl',
              type: 'text',
              admin: {
                description: 'URL to virtual tour (Matterport, etc.)',
              },
            },
            {
              name: 'videoUrl',
              type: 'text',
              admin: {
                description: 'URL to property video (YouTube, Vimeo, etc.)',
              },
            },
          ],
        },
        {
          label: 'Features & Amenities',
          fields: [
            {
              name: 'features',
              type: 'array',
              label: 'Property Features',
              fields: [
                {
                  name: 'feature',
                  type: 'text',
                  required: true,
                },
              ],
              admin: {
                description: 'List key features (e.g., "Granite countertops", "Hardwood floors", "Pool")',
              },
            },
            {
              name: 'parkingSpaces',
              type: 'number',
              min: 0,
              admin: {
                description: 'Number of parking spaces',
              },
            },
            {
              name: 'garageSpaces',
              type: 'number',
              min: 0,
              admin: {
                description: 'Number of garage spaces',
              },
            },
            {
              name: 'hasPool',
              type: 'checkbox',
              label: 'Has Pool',
              defaultValue: false,
            },
            {
              name: 'hasGarage',
              type: 'checkbox',
              label: 'Has Garage',
              defaultValue: false,
            },
            {
              name: 'hasCentralAir',
              type: 'checkbox',
              label: 'Has Central Air',
              defaultValue: false,
            },
          ],
        },
        {
          label: 'Listing Info',
          fields: [
            {
              name: 'mlsNumber',
              type: 'text',
              admin: {
                description: 'MLS listing number',
              },
            },
            {
              name: 'listingAgent',
              type: 'relationship',
              relationTo: 'agents',
              hasMany: false,
              admin: {
                description: 'Agent responsible for this listing',
              },
            },
            {
              name: 'hoaFees',
              type: 'number',
              min: 0,
              admin: {
                description: 'Monthly HOA fees (if applicable)',
              },
            },
            {
              name: 'taxAmount',
              type: 'number',
              min: 0,
              admin: {
                description: 'Annual property tax amount',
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
      label: 'Featured Property',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Display on homepage featured section',
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
        position: 'sidebar',
        description: 'When this property was listed',
      },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) => {
            if (siblingData._status === 'published' && !value) {
              return new Date()
            }
            return value
          },
        ],
      },
    },
    ...slugField(),
  ],
  hooks: {
    afterChange: [revalidateProperty],
    beforeChange: [populatePublishedAt],
    afterDelete: [revalidateDelete],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100,
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
