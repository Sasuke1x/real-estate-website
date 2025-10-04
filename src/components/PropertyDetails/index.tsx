import React from 'react'
import { Badge } from '@/components/ui/badge'
import RichText from '@/components/RichText'
import { formatCurrency } from '@/utilities/formatCurrency'

import type { Property, Neighborhood } from '@/payload-types'

interface PropertyDetailsProps {
  title?: string | null
  price?: number | null
  address?: string | null
  city?: string | null
  state?: string | null
  zipCode?: string | null
  bedrooms?: number | null
  bathrooms?: number | null
  squareFootage?: number | null
  yearBuilt?: number | null
  lotSize?: string | null
  propertyType?: string | null
  status?: string | null
  description?: unknown
  features?: Property['features']
  mlsNumber?: string | null
  hoaFees?: number | null
  taxAmount?: number | null
  neighborhood?: Neighborhood | number | null
}

export const PropertyDetails: React.FC<PropertyDetailsProps> = ({
  title,
  price,
  address,
  city,
  state,
  zipCode,
  bedrooms,
  bathrooms,
  squareFootage,
  yearBuilt,
  lotSize,
  propertyType,
  status,
  description,
  features,
  mlsNumber,
  hoaFees,
  taxAmount,
  neighborhood,
}) => {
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
    <div className="space-y-8">
      {/* Header */}
      <div>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {title}
            </h1>
            <p className="text-lg text-gray-600">
              {address}, {city}, {state} {zipCode}
            </p>
          </div>
          
          {status && (
            <Badge 
              variant="secondary" 
              className={`${statusColors[status as keyof typeof statusColors]} text-lg px-4 py-2`}
            >
              {statusLabels[status as keyof typeof statusLabels]}
            </Badge>
          )}
        </div>

        {/* Price */}
        <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-6">
          {formatCurrency(price)}
        </div>

        {/* Key Details Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-gray-50 rounded-lg">
          {bedrooms !== undefined && (
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{bedrooms}</div>
              <div className="text-sm text-gray-600">Bedrooms</div>
            </div>
          )}
          
          {bathrooms !== undefined && (
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{bathrooms}</div>
              <div className="text-sm text-gray-600">Bathrooms</div>
            </div>
          )}
          
          {squareFootage && (
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">
                {squareFootage.toLocaleString()}
              </div>
              <div className="text-sm text-gray-600">Square Feet</div>
            </div>
          )}
          
          {yearBuilt && (
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{yearBuilt}</div>
              <div className="text-sm text-gray-600">Year Built</div>
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      {description && typeof description === 'object' && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
          <div className="prose prose-gray max-w-none">
            <RichText data={description as any} />
          </div>
        </div>
      )}

      {/* Property Details Table */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Property Details</h2>
        <div className="bg-white border rounded-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">
            {[
              { label: 'Property Type', value: propertyType?.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase()) },
              { label: 'Lot Size', value: lotSize },
              { label: 'MLS Number', value: mlsNumber },
              { label: 'HOA Fees', value: hoaFees ? formatCurrency(hoaFees) + '/month' : null },
              { label: 'Annual Taxes', value: taxAmount ? formatCurrency(taxAmount) : null },
              { label: 'Neighborhood', value: typeof neighborhood === 'object' && neighborhood !== null ? neighborhood.name : undefined },
            ].map((item, index) => {
              if (!item.value) return null
              
              return (
                <div
                  key={index}
                  className={`px-6 py-4 border-b ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}
                >
                  <div className="flex justify-between">
                    <span className="font-medium text-gray-900">{item.label}</span>
                    <span className="text-gray-600">{item.value}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Features */}
      {features && features.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Features & Amenities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center">
                <svg
                  className="w-5 h-5 text-green-500 mr-3 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-gray-700">{feature.feature}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Map Section */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Location</h2>
        <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center">
          <div className="text-center">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <p className="text-gray-600">Interactive map coming soon</p>
            <p className="text-sm text-gray-500 mt-1">
              {address}, {city}, {state} {zipCode}
            </p>
          </div>
        </div>
      </div>

      {/* Neighborhood Info */}
      {typeof neighborhood === 'object' && neighborhood !== null && (
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">About {neighborhood.name}</h2>
          <div className="bg-gray-50 rounded-lg p-6">
            {neighborhood.description && (
              <p className="text-gray-700 mb-4">{neighborhood.description}</p>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {neighborhood.averageHomePrice && (
                <div>
                  <div className="text-lg font-semibold text-gray-900">
                    {formatCurrency(neighborhood.averageHomePrice)}
                  </div>
                  <div className="text-sm text-gray-600">Average Home Price</div>
                </div>
              )}
              
              {neighborhood.schoolDistrict && (
                <div>
                  <div className="text-lg font-semibold text-gray-900">
                    {neighborhood.schoolDistrict}
                  </div>
                  <div className="text-sm text-gray-600">School District</div>
                </div>
              )}
              
              {neighborhood.walkabilityScore && (
                <div>
                  <div className="text-lg font-semibold text-gray-900">
                    {neighborhood.walkabilityScore}/100
                  </div>
                  <div className="text-sm text-gray-600">Walk Score</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
