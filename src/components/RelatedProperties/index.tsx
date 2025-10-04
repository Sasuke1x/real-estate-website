import React from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { PropertyCard } from '@/components/PropertyCard'

import type { Property } from '@/payload-types'

interface RelatedPropertiesProps {
  currentProperty: Property
  city?: string | null
  propertyType?: string | null
  priceRange?: [number, number]
}

export const RelatedProperties: React.FC<RelatedPropertiesProps> = async ({
  currentProperty,
  city,
  propertyType,
  priceRange,
}) => {
  let relatedProperties: Property[] = []

  try {
    const payload = await getPayload({ config: configPromise })

    // Build where clause for similar properties
    const where: Record<string, any> = {
      _status: { equals: 'published' },
      id: { not_equals: currentProperty.id }, // Exclude current property
    }

    // Add filters based on current property
    const orConditions: Record<string, any>[] = []

    // Same city
    if (city) {
      orConditions.push({ city: { equals: city } })
    }

    // Same property type
    if (propertyType) {
      orConditions.push({ propertyType: { equals: propertyType } })
    }

    // Similar price range (±20%)
    if (priceRange) {
      orConditions.push({
        price: {
          greater_than_equal: priceRange[0],
          less_than_equal: priceRange[1],
        },
      })
    }

    // If we have conditions, use them
    if (orConditions.length > 0) {
      where.or = orConditions
    }

    // Fetch related properties
    const result = await payload.find({
      collection: 'properties',
      where,
      limit: 6,
      sort: '-publishedAt',
      depth: 2,
    })

    relatedProperties = result.docs

    // If we don't have enough related properties, get some recent ones
    if (relatedProperties.length < 3) {
      const fallbackResult = await payload.find({
        collection: 'properties',
        where: {
          _status: { equals: 'published' },
          id: { not_equals: currentProperty.id },
        },
        limit: 6,
        sort: '-publishedAt',
        depth: 2,
      })

      // Combine and deduplicate
      const allProperties = [...relatedProperties, ...fallbackResult.docs]
      const uniqueProperties = allProperties.filter(
        (property, index, array) => 
          array.findIndex(p => p.id === property.id) === index
      )

      relatedProperties = uniqueProperties.slice(0, 6)
    }
  } catch (error) {
    console.error('Error fetching related properties:', error)
  }

  if (!relatedProperties.length) {
    return null
  }

  return (
    <section>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Similar Properties
        </h2>
        <p className="text-lg text-gray-600">
          You might also be interested in these properties
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {relatedProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </section>
  )
}
