import React from 'react'
import Link from 'next/link'
import { PropertyCard } from '@/components/PropertyCard'
import { Pagination } from '@/components/Pagination'

import type { Property } from '@/payload-types'

interface PropertyGridProps {
  properties: Property[]
  totalPages: number
  currentPage: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

export const PropertyGrid: React.FC<PropertyGridProps> = ({
  properties,
  totalPages,
  currentPage,
  hasNextPage,
  hasPrevPage,
}) => {
  if (!properties.length) {
    return (
      <div className="text-center py-12">
        <div className="max-w-md mx-auto">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6"
            />
          </svg>
          <h3 className="mt-4 text-lg font-medium text-gray-900">No properties found</h3>
          <p className="mt-2 text-gray-500">
            Try adjusting your search criteria to find more properties.
          </p>
          <div className="mt-6">
            <Link
              href="/properties"
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              View All Properties
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      {/* Results Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-gray-700">
            Showing <span className="font-medium">{(currentPage - 1) * 12 + 1}</span> to{' '}
            <span className="font-medium">
              {Math.min(currentPage * 12, properties.length + (currentPage - 1) * 12)}
            </span>{' '}
            of <span className="font-medium">{properties.length}</span> results
          </p>
        </div>
        
        {/* Sort Options */}
        <div className="flex items-center">
          <label htmlFor="sort" className="mr-2 text-sm text-gray-700">
            Sort by:
          </label>
          <select
            id="sort"
            className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            defaultValue="newest"
          >
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="beds">Most Bedrooms</option>
            <option value="size">Largest First</option>
          </select>
        </div>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center">
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            basePath="/properties?page"
          />
        </div>
      )}
    </div>
  )
}
