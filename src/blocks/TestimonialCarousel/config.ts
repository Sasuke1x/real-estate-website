import type { Block } from 'payload'

export const TestimonialCarousel: Block = {
  slug: 'testimonialCarousel',
  interfaceName: 'TestimonialCarouselBlock',
  labels: {
    singular: 'Testimonial Carousel',
    plural: 'Testimonial Carousel',
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      defaultValue: 'What Our Clients Say',
      admin: {
        description: 'Section heading',
      },
    },
    {
      name: 'subtitle',
      type: 'text',
      admin: {
        description: 'Optional subtitle',
      },
    },
    {
      name: 'displayType',
      type: 'select',
      defaultValue: 'featured',
      options: [
        {
          label: 'Featured Testimonials',
          value: 'featured',
        },
        {
          label: 'Latest Testimonials',
          value: 'latest',
        },
        {
          label: 'Custom Selection',
          value: 'custom',
        },
      ],
      admin: {
        description: 'How to select testimonials to display',
      },
    },
    {
      name: 'customTestimonials',
      type: 'relationship',
      relationTo: 'testimonials',
      hasMany: true,
      maxRows: 10,
      admin: {
        condition: (data) => data.displayType === 'custom',
        description: 'Manually select specific testimonials',
      },
    },
    {
      name: 'numberOfTestimonials',
      type: 'number',
      defaultValue: 6,
      min: 1,
      max: 20,
      admin: {
        condition: (data) => data.displayType !== 'custom',
        description: 'Number of testimonials to display',
      },
    },
    {
      name: 'autoPlay',
      type: 'checkbox',
      defaultValue: true,
      label: 'Auto-play Carousel',
    },
    {
      name: 'autoPlayInterval',
      type: 'number',
      defaultValue: 5000,
      min: 2000,
      max: 10000,
      admin: {
        condition: (data) => data.autoPlay,
        description: 'Auto-play interval in milliseconds',
      },
    },
    {
      name: 'showDots',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show Navigation Dots',
    },
    {
      name: 'showArrows',
      type: 'checkbox',
      defaultValue: true,
      label: 'Show Navigation Arrows',
    },
    {
      name: 'backgroundColor',
      type: 'select',
      defaultValue: 'gray',
      options: [
        {
          label: 'White',
          value: 'white',
        },
        {
          label: 'Light Gray',
          value: 'gray',
        },
        {
          label: 'Blue',
          value: 'blue',
        },
      ],
    },
  ],
}
