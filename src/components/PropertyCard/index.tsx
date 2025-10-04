import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Badge } from '@/components/ui/badge'
import { formatCurrency } from '@/utilities/formatCurrency'
import { getMediaUrl } from '@/utilities/getMediaUrl'

import type { Property } from '@/payload-types'

interface PropertyCardProps {
  property: Property
  className?: string
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, className = '' }) => {
  const {
    title,
    slug,
    price,
    address,
    city,
    state,
    bedrooms,
    bathrooms,
    squareFootage,
    status,
    gallery,
    propertyType,
  } = property

  // Get the first image from gallery
  const firstImage = gallery?.[0]?.image
  const imageUrl = firstImage 
    ? getMediaUrl(typeof firstImage === 'object' ? firstImage.url : undefined)
    : '/media/placeholder-property.jpg'

  const statusColors = {
    'for-sale': 'bg-green-100 text-green-800',
    'pending': 'bg-yellow-100 text-yellow-800',
    'sold': 'bg-red-100 text-red-800',
    'off-market': 'bg-gray-100 text-gray-800',
    'coming-soon': 'bg-blue-100 text-blue-800',
  }

  const statusLabels = {
    'for-sale': 'For Sale',
    'pending': 'Pending',
    'sold': 'Sold',
    'off-market': 'Off Market',
    'coming-soon': 'Coming Soon',
  }

  return (
    <Link 
      href={`/properties/${slug}`}
      className={`block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden ${className}`}
    >
      {/* Image */}
      <div className="relative h-48 w-full">
        <Image
          src={imageUrl}
          alt={title || 'Property image'}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        />
        
        {/* Status Badge */}
        {status && (
          <div className="absolute top-3 left-3">
            <Badge 
              variant="secondary" 
              className={`${statusColors[status as keyof typeof statusColors]} font-medium`}
            >
              {statusLabels[status as keyof typeof statusLabels]}
            </Badge>
          </div>
        )}

        {/* Property Type Badge */}
        {propertyType && (
          <div className="absolute top-3 right-3">
            <Badge variant="outline" className="bg-white/90 text-gray-700">
              {propertyType.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Price */}
        <div className="mb-2">
          <span className="text-2xl font-bold text-blue-600">
            {formatCurrency(price)}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {title}
        </h3>

        {/* Address */}
        <p className="text-gray-600 mb-3 line-clamp-1">
          {address}, {city}, {state}
        </p>

        {/* Property Details */}
        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            {bedrooms !== undefined && (
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                </svg>
                <span>{bedrooms} bed{bedrooms !== 1 ? 's' : ''}</span>
              </div>
            )}
            
            {bathrooms !== undefined && (
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
                </svg>
                <span>{bathrooms} bath{bathrooms !== 1 ? 's' : ''}</span>
              </div>
            )}
          </div>

          {squareFootage && (
            <div className="text-right">
              <span className="font-medium">{squareFootage.toLocaleString()}</span>
              <span className="text-xs ml-1">sq ft</span>
            </div>
          )}
        </div>

        {/* View Details Button */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <span className="text-blue-600 font-medium hover:text-blue-700 transition-colors">
              View Details
            </span>
            <svg 
              className="w-5 h-5 text-blue-600" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M9 5l7 7-7 7" 
              />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  )
}
