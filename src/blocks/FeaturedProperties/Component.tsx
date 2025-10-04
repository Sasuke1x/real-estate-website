import React from 'react'
import Link from 'next/link'

import type { FeaturedPropertiesBlock, Property } from '@/payload-types'
import { PropertyCard } from '@/components/PropertyCard'

type Props = {
  blockType: 'featuredProperties'
  properties?: Property[]
} & FeaturedPropertiesBlock

export const FeaturedPropertiesBlockComponent: React.FC<Props> = (props) => {
  const {
    title,
    subtitle,
    layout = 'grid',
    showViewAllButton = true,
    viewAllButtonText = 'View All Properties',
    properties = [],
  } = props

  if (!properties.length) {
    return null
  }

  const containerClasses = layout === 'carousel' 
    ? 'flex gap-6 overflow-x-auto pb-4 scrollbar-hide'
    : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'

  const itemClasses = layout === 'carousel' 
    ? 'flex-shrink-0 w-80'
    : ''

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          {title && (
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* Properties Grid/Carousel */}
        <div className={containerClasses}>
          {properties.map((property) => (
            <div key={property.id} className={itemClasses}>
              <PropertyCard property={property} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        {showViewAllButton && (
          <div className="text-center mt-12">
            <Link
              href="/properties"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors duration-200"
            >
              {viewAllButtonText}
              <svg
                className="ml-2 -mr-1 w-5 h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}

export default FeaturedPropertiesBlockComponent
