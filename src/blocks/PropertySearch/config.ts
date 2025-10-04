import type { Block } from 'payload'

export const PropertySearch: Block = {
  slug: 'propertySearch',
  interfaceName: 'PropertySearchBlock',
  labels: {
    singular: 'Property Search',
    plural: 'Property Search',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      defaultValue: 'Find Your Dream Home',
      admin: {
        description: 'Search section heading',
      },
    },
    {
      name: 'subtitle',
      type: 'text',
      defaultValue: 'Search thousands of properties in your area',
      admin: {
        description: 'Search section subtitle',
      },
    },
    {
      name: 'backgroundImage',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description: 'Background image for search section',
      },
    },
    {
      name: 'showQuickFilters',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show Quick Filter Buttons',
      admin: {
        description: 'Show property type quick filter buttons',
      },
    },
    {
      name: 'quickFilters',
      type: 'array',
      label: 'Quick Filter Buttons',
      dbName: 'quick_filters',
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'propertyType',
          type: 'select',
          dbName: 'prop_type',
          options: [
            { label: 'Single Family', value: 'single-family' },
            { label: 'Condo', value: 'condo' },
            { label: 'Townhouse', value: 'townhouse' },
            { label: 'Multi-Family', value: 'multi-family' },
            { label: 'Land', value: 'land' },
            { label: 'Commercial', value: 'commercial' },
          ],
        },
      ],
      admin: {
        condition: (data) => data.showQuickFilters,
        description: 'Quick filter buttons for property types',
      },
      defaultValue: [
        { label: 'Houses', propertyType: 'single-family' },
        { label: 'Condos', propertyType: 'condo' },
        { label: 'Townhomes', propertyType: 'townhouse' },
      ],
    },
  ],
}
