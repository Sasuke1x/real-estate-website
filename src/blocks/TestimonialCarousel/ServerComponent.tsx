import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { TestimonialCarouselBlockComponent } from './Component'

import type { TestimonialCarouselBlock, Testimonial } from '@/payload-types'

type Props = {
  blockType: 'testimonialCarousel'
} & TestimonialCarouselBlock

export const TestimonialCarouselServerComponent: React.FC<Props> = async (props) => {
  const {
    displayType = 'featured',
    customTestimonials,
    numberOfTestimonials = 6,
  } = props

  let testimonials: Testimonial[] = []

  try {
    const payload = await getPayload({ config: configPromise })

    if (displayType === 'custom' && customTestimonials) {
      // Use custom selected testimonials
      testimonials = customTestimonials.filter((testimonial): testimonial is Testimonial => 
        typeof testimonial === 'object' && testimonial !== null
      )
    } else {
      // Fetch testimonials based on display type
      const result = await payload.find({
        collection: 'testimonials',
        where: {
          approved: { equals: true },
          ...(displayType === 'featured' && { featured: { equals: true } }),
        },
        limit: numberOfTestimonials || 6,
        sort: displayType === 'latest' ? '-date' : '-createdAt',
        depth: 2,
      })
      
      testimonials = result.docs
    }
  } catch (error) {
    console.error('Error fetching testimonials:', error)
  }

  return <TestimonialCarouselBlockComponent {...props} testimonials={testimonials} />
}

export default TestimonialCarouselServerComponent
