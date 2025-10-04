import type { Block } from 'payload'

export const FeaturedProperties: Block = {
  slug: 'featuredProperties',
  interfaceName: 'FeaturedPropertiesBlock',
  labels: {
    singular: 'Featured Properties',
    plural: 'Featured Properties',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      defaultValue: 'Featured Properties',
      admin: {
        description: 'Section heading',
      },
    },
    {
      name: 'subtitle',
      type: 'text',
      admin: {
        description: 'Optional subtitle or description',
      },
    },
    {
      name: 'displayType',
      type: 'select',
      defaultValue: 'featured',
      options: [
        {
          label: 'Featured Properties (marked as featured)',
          value: 'featured',
        },
        {
          label: 'Latest Properties (most recent)',
          value: 'latest',
        },
        {
          label: 'Custom Selection',
          value: 'custom',
        },
      ],
      admin: {
        description: 'How to select properties to display',
      },
    },
    {
      name: 'customProperties',
      type: 'relationship',
      relationTo: 'properties',
      hasMany: true,
      maxRows: 6,
      admin: {
        condition: (data) => data.displayType === 'custom',
        description: 'Manually select specific properties',
      },
    },
    {
      name: 'numberOfProperties',
      type: 'number',
      defaultValue: 4,
      min: 1,
      max: 12,
      admin: {
        condition: (data) => data.displayType !== 'custom',
        description: 'Number of properties to display',
      },
    },
    {
      name: 'layout',
      type: 'select',
      defaultValue: 'grid',
      options: [
        {
          label: 'Grid Layout',
          value: 'grid',
        },
        {
          label: 'Carousel',
          value: 'carousel',
        },
      ],
    },
    {
      name: 'showViewAllButton',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show "View All Properties" Button',
    },
    {
      name: 'viewAllButtonText',
      type: 'text',
      defaultValue: 'View All Properties',
      admin: {
        condition: (data) => data.showViewAllButton,
      },
    },
  ],
}
