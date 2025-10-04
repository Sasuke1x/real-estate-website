import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { anyone } from '../../access/anyone'

export const Testimonials: CollectionConfig<'testimonials'> = {
  slug: 'testimonials',
  labels: {
    singular: 'Testimonial',
    plural: 'Testimonials',
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['clientName', 'rating', 'featured', 'date', 'updatedAt'],
    useAsTitle: 'clientName',
  },
  fields: [
    {
      name: 'clientName',
      type: 'text',
      required: true,
      admin: {
        description: 'Client\'s full name',
      },
    },
    {
      name: 'clientPhoto',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Client photo (optional)',
      },
    },
    {
      name: 'review',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Client testimonial text',
        rows: 4,
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'rating',
          type: 'number',
          required: true,
          min: 1,
          max: 5,
          defaultValue: 5,
          admin: {
            width: '33%',
            description: 'Star rating (1-5)',
          },
        },
        {
          name: 'propertyType',
          type: 'select',
          options: [
            { label: 'First-time buyer', value: 'first-time-buyer' },
            { label: 'Home seller', value: 'home-seller' },
            { label: 'Luxury buyer', value: 'luxury-buyer' },
            { label: 'Investment property', value: 'investment-property' },
            { label: 'Relocation', value: 'relocation' },
            { label: 'Downsizing', value: 'downsizing' },
            { label: 'Upsizing', value: 'upsizing' },
            { label: 'Commercial', value: 'commercial' },
          ],
          admin: {
            width: '33%',
            description: 'Type of transaction',
          },
        },
        {
          name: 'serviceType',
          type: 'select',
          options: [
            { label: 'Buying', value: 'buying' },
            { label: 'Selling', value: 'selling' },
            { label: 'Both', value: 'both' },
          ],
          admin: {
            width: '33%',
            description: 'Service provided',
          },
        },
      ],
    },
    {
      name: 'propertyAddress',
      type: 'text',
      admin: {
        description: 'Property address (optional, for context)',
      },
    },
    {
      name: 'transactionDate',
      type: 'date',
      admin: {
        description: 'Date of property transaction',
      },
    },
    {
      name: 'agent',
      type: 'relationship',
      relationTo: 'agents',
      hasMany: false,
      admin: {
        description: 'Agent who worked with this client',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Featured Testimonial',
      defaultValue: false,
      admin: {
        description: 'Display on homepage and prominent locations',
      },
    },
    {
      name: 'approved',
      type: 'checkbox',
      label: 'Approved for Display',
      defaultValue: false,
      admin: {
        description: 'Client has approved testimonial for public display',
      },
    },
    {
      name: 'date',
      type: 'date',
      required: true,
      defaultValue: () => new Date(),
      admin: {
        description: 'Date testimonial was received',
      },
    },
  ],
  defaultSort: '-date',
}
