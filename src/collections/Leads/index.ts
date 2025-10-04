import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'

export const Leads: CollectionConfig<'leads'> = {
  slug: 'leads',
  labels: {
    singular: 'Lead',
    plural: 'Leads',
  },
  access: {
    create: () => true, // Allow public form submissions
    delete: authenticated,
    read: authenticated,
    update: authenticated,
  },
  admin: {
    defaultColumns: ['name', 'email', 'leadType', 'status', 'createdAt'],
    useAsTitle: 'name',
    group: 'CRM',
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contact Info',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'name',
                  type: 'text',
                  required: true,
                  admin: {
                    width: '50%',
                  },
                },
                {
                  name: 'email',
                  type: 'email',
                  required: true,
                  admin: {
                    width: '50%',
                  },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'phone',
                  type: 'text',
                  validate: (value: unknown) => {
                    if (value && typeof value === 'string' && !/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/.test(value)) {
                      return 'Please enter a valid phone number'
                    }
                    return true
                  },
                  admin: {
                    width: '50%',
                    description: 'Phone number (optional)',
                  },
                },
                {
                  name: 'preferredContact',
                  type: 'select',
                  options: [
                    { label: 'Email', value: 'email' },
                    { label: 'Phone', value: 'phone' },
                    { label: 'Text', value: 'text' },
                    { label: 'No preference', value: 'no-preference' },
                  ],
                  defaultValue: 'email',
                  admin: {
                    width: '50%',
                  },
                },
              ],
            },
          ],
        },
        {
          label: 'Lead Details',
          fields: [
            {
              name: 'leadType',
              type: 'select',
              required: true,
              options: [
                { label: 'General Inquiry', value: 'general-inquiry' },
                { label: 'Property Inquiry', value: 'property-inquiry' },
                { label: 'Schedule Showing', value: 'schedule-showing' },
                { label: 'Home Valuation', value: 'home-valuation' },
                { label: 'Buyer Consultation', value: 'buyer-consultation' },
                { label: 'Seller Consultation', value: 'seller-consultation' },
                { label: 'Newsletter Signup', value: 'newsletter-signup' },
              ],
              admin: {
                description: 'Type of inquiry',
              },
            },
            {
              name: 'message',
              type: 'textarea',
              admin: {
                description: 'Lead message or inquiry',
                rows: 4,
              },
            },
            {
              name: 'propertyOfInterest',
              type: 'relationship',
              relationTo: 'properties',
              hasMany: false,
              admin: {
                description: 'Property they inquired about (if applicable)',
              },
            },
            {
              name: 'priceRange',
              type: 'group',
              label: 'Price Range',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'min',
                      type: 'number',
                      min: 0,
                      admin: {
                        width: '50%',
                        description: 'Minimum price',
                      },
                    },
                    {
                      name: 'max',
                      type: 'number',
                      min: 0,
                      admin: {
                        width: '50%',
                        description: 'Maximum price',
                      },
                    },
                  ],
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
                    width: '33%',
                    description: 'Desired bedrooms',
                  },
                },
                {
                  name: 'bathrooms',
                  type: 'number',
                  min: 0,
                  admin: {
                    width: '33%',
                    description: 'Desired bathrooms (use decimals for half baths like 2.5)',
                  },
                },
                {
                  name: 'propertyType',
                  type: 'select',
                  options: [
                    { label: 'Single Family', value: 'single-family' },
                    { label: 'Condo', value: 'condo' },
                    { label: 'Townhouse', value: 'townhouse' },
                    { label: 'Multi-Family', value: 'multi-family' },
                    { label: 'Land', value: 'land' },
                    { label: 'Commercial', value: 'commercial' },
                  ],
                  admin: {
                    width: '33%',
                    description: 'Preferred property type',
                  },
                },
              ],
            },
            {
              name: 'neighborhoods',
              type: 'relationship',
              relationTo: 'neighborhoods',
              hasMany: true,
              admin: {
                description: 'Preferred neighborhoods',
              },
            },
            {
              name: 'timeline',
              type: 'select',
              options: [
                { label: 'ASAP', value: 'asap' },
                { label: '1-3 months', value: '1-3-months' },
                { label: '3-6 months', value: '3-6-months' },
                { label: '6-12 months', value: '6-12-months' },
                { label: '12+ months', value: '12-plus-months' },
                { label: 'Just browsing', value: 'browsing' },
              ],
              admin: {
                description: 'Purchase timeline',
              },
            },
          ],
        },
        {
          label: 'Lead Management',
          fields: [
            {
              name: 'status',
              type: 'select',
              required: true,
              options: [
                { label: 'New', value: 'new' },
                { label: 'Contacted', value: 'contacted' },
                { label: 'Qualified', value: 'qualified' },
                { label: 'Active Client', value: 'active-client' },
                { label: 'Closed', value: 'closed' },
                { label: 'Lost', value: 'lost' },
                { label: 'Unqualified', value: 'unqualified' },
              ],
              defaultValue: 'new',
            },
            {
              name: 'assignedAgent',
              type: 'relationship',
              relationTo: 'agents',
              hasMany: false,
              admin: {
                description: 'Agent assigned to this lead',
              },
            },
            {
              name: 'priority',
              type: 'select',
              options: [
                { label: 'Low', value: 'low' },
                { label: 'Medium', value: 'medium' },
                { label: 'High', value: 'high' },
                { label: 'Urgent', value: 'urgent' },
              ],
              defaultValue: 'medium',
            },
            {
              name: 'source',
              type: 'select',
              options: [
                { label: 'Website Contact Form', value: 'website-contact' },
                { label: 'Property Inquiry Form', value: 'property-inquiry' },
                { label: 'Homepage Search', value: 'homepage-search' },
                { label: 'Social Media', value: 'social-media' },
                { label: 'Referral', value: 'referral' },
                { label: 'Walk-in', value: 'walk-in' },
                { label: 'Phone Call', value: 'phone-call' },
                { label: 'Email', value: 'email' },
                { label: 'Other', value: 'other' },
              ],
              defaultValue: 'website-contact',
              admin: {
                description: 'How did this lead find us?',
              },
            },
            {
              name: 'notes',
              type: 'array',
              label: 'Notes',
              fields: [
                {
                  name: 'note',
                  type: 'textarea',
                  required: true,
                },
                {
                  name: 'date',
                  type: 'date',
                  defaultValue: () => new Date(),
                  required: true,
                },
                {
                  name: 'author',
                  type: 'relationship',
                  relationTo: 'users',
                  hasMany: false,
                },
              ],
              admin: {
                description: 'Follow-up notes and communications',
              },
            },
          ],
        },
      ],
    },
    {
      name: 'createdAt',
      type: 'date',
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
      hooks: {
        beforeChange: [
          ({ value }) => {
            if (!value) {
              return new Date()
            }
            return value
          },
        ],
      },
    },
  ],
  defaultSort: '-createdAt',
  hooks: {
    afterChange: [
      // Send notification email when new lead is created
      async ({ doc, operation, req }) => {
        if (operation === 'create') {
          // Here you could integrate with email service
          req.payload.logger.info(`New lead received: ${doc.name} (${doc.email})`)
        }
      },
    ],
  },
}
