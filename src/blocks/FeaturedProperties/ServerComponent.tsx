import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { FeaturedPropertiesBlockComponent } from './Component'

import type { FeaturedPropertiesBlock, Property } from '@/payload-types'

type Props = {
  blockType: 'featuredProperties'
} & FeaturedPropertiesBlock

export const FeaturedPropertiesServerComponent: React.FC<Props> = async (props) => {
  const {
    displayType,
    customProperties,
    numberOfProperties = 4,
  } = props

  let properties: Property[] = []

  try {
    const payload = await getPayload({ config: configPromise })

    if (displayType === 'custom' && customProperties) {
      // Use custom selected properties
      properties = customProperties.filter((prop): prop is Property => 
        typeof prop === 'object' && prop !== null
      )
    } else {
      // Fetch properties based on display type
      const result = await payload.find({
        collection: 'properties',
        where: displayType === 'featured' ? {
          featured: { equals: true },
          _status: { equals: 'published' },
        } : {
          _status: { equals: 'published' },
        },
        limit: numberOfProperties || 4,
        sort: displayType === 'latest' ? '-publishedAt' : '-createdAt',
        depth: 2,
      })
      
      properties = result.docs
    }
  } catch (error) {
    console.error('Error fetching properties:', error)
  }

  return <FeaturedPropertiesBlockComponent {...props} properties={properties} />
}

export default FeaturedPropertiesServerComponent
