import React from 'react'
import type { Metadata } from 'next'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { AdvancedPropertySearch } from '@/components/AdvancedPropertySearch'
import { EnhancedPropertyGrid } from '@/components/EnhancedPropertyGrid'

type SearchParams = {
  location?: string
  minPrice?: string
  maxPrice?: string
  propertyType?: string
  bedrooms?: string
  bathrooms?: string
  minSqft?: string
  maxSqft?: string
  sort?: string
  page?: string
}

type Props = {
  searchParams: Promise<SearchParams>
}

export default async function PropertiesPage({ searchParams }: Props) {
  const params = await searchParams
  const {
    location,
    minPrice,
    maxPrice,
    propertyType,
    bedrooms,
    bathrooms,
    minSqft,
    maxSqft,
    sort = 'newest',
    page = '1',
  } = params

  const currentPage = parseInt(page, 10) || 1
  const limit = 12

  try {
    const payload = await getPayload({ config: configPromise })

    // Build where clause for filtering
    const where: Record<string, any> = {
      _status: { equals: 'published' },
    }

    if (location) {
      where.or = [
        { city: { contains: location } },
        { state: { contains: location } },
        { zipCode: { contains: location } },
        { address: { contains: location } },
      ]
    }

    if (minPrice) {
      where.price = { ...where.price, greater_than_equal: parseInt(minPrice, 10) }
    }

    if (maxPrice) {
      where.price = { ...where.price, less_than_equal: parseInt(maxPrice, 10) }
    }

    if (propertyType) {
      where.propertyType = { equals: propertyType }
    }

    if (bedrooms) {
      where.bedrooms = { greater_than_equal: parseInt(bedrooms, 10) }
    }

    if (bathrooms) {
      where.bathrooms = { greater_than_equal: parseFloat(bathrooms) }
    }

    if (minSqft) {
      where.squareFootage = { ...where.squareFootage, greater_than_equal: parseInt(minSqft, 10) }
    }

    if (maxSqft) {
      where.squareFootage = { ...where.squareFootage, less_than_equal: parseInt(maxSqft, 10) }
    }

    // Determine sort order
    let sortOrder = '-publishedAt' // default newest
    switch (sort) {
      case 'price-low':
        sortOrder = 'price'
        break
      case 'price-high':
        sortOrder = '-price'
        break
      case 'size-large':
        sortOrder = '-squareFootage'
        break
      case 'size-small':
        sortOrder = 'squareFootage'
        break
      case 'oldest':
        sortOrder = 'publishedAt'
        break
      default:
        sortOrder = '-publishedAt'
    }

    // Fetch properties
    const result = await payload.find({
      collection: 'properties',
      where,
      limit,
      page: currentPage,
      sort: sortOrder,
      depth: 2,
    })

    // If no properties found, use demo data for the demo site
    if (result.docs.length === 0) {
      const demoProperties = [
        {
          id: 1,
          title: 'Beautiful 4BR Colonial in Westside',
          price: 650000,
          address: '123 Oak Street',
          city: 'Downtown',
          state: 'CA',
          zipCode: '90210',
          bedrooms: 4,
          bathrooms: 2.5,
          squareFootage: 2400,
          status: 'for-sale',
          propertyType: 'single-family',
          featured: true,
          slug: 'beautiful-4br-colonial-westside',
          gallery: [
            { image: { url: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Beautiful colonial home exterior' },
            { image: { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Spacious living room' },
            { image: { url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Modern kitchen' }
          ],
          publishedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          _status: 'published',
        },
        {
          id: 2,
          title: 'Modern Downtown Condo',
          price: 450000,
          address: '456 Main Avenue',
          city: 'Downtown',
          state: 'CA',
          zipCode: '90210',
          bedrooms: 2,
          bathrooms: 2,
          squareFootage: 1200,
          status: 'for-sale',
          propertyType: 'condo',
          featured: true,
          slug: 'modern-downtown-condo',
          gallery: [
            { image: { url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Modern condo exterior' },
            { image: { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Open concept living' },
            { image: { url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'City views' }
          ],
          publishedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          _status: 'published',
        },
        {
          id: 3,
          title: 'Luxury Townhouse with Pool',
          price: 825000,
          address: '789 Elm Drive',
          city: 'Downtown',
          state: 'CA',
          zipCode: '90210',
          bedrooms: 3,
          bathrooms: 3,
          squareFootage: 1800,
          status: 'for-sale',
          propertyType: 'townhouse',
          featured: true,
          slug: 'luxury-townhouse-pool',
          gallery: [
            { image: { url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Luxury townhouse exterior' },
            { image: { url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Private pool area' },
            { image: { url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Elegant dining room' }
          ],
          publishedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          _status: 'published',
        },
        {
          id: 4,
          title: 'Charming Starter Home',
          price: 375000,
          address: '321 Pine Street',
          city: 'Downtown',
          state: 'CA',
          zipCode: '90210',
          bedrooms: 3,
          bathrooms: 2,
          squareFootage: 1400,
          status: 'pending',
          propertyType: 'single-family',
          featured: false,
          slug: 'charming-starter-home',
          gallery: [
            { image: { url: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Charming home exterior' },
            { image: { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Cozy living space' }
          ],
          publishedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          _status: 'published',
        },
        {
          id: 5,
          title: 'Executive Estate with Views',
          price: 1250000,
          address: '555 Hill Top Road',
          city: 'Downtown',
          state: 'CA',
          zipCode: '90210',
          bedrooms: 5,
          bathrooms: 4,
          squareFootage: 3200,
          status: 'for-sale',
          propertyType: 'single-family',
          featured: true,
          slug: 'executive-estate-views',
          gallery: [
            { image: { url: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Executive estate exterior' },
            { image: { url: 'https://images.unsplash.com/photo-1560448204-603b3fc33ddc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Grand foyer' },
            { image: { url: 'https://images.unsplash.com/photo-1560448075-bb485b067938?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Master suite' },
            { image: { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Pool and outdoor area' }
          ],
          publishedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          _status: 'published',
        },
        {
          id: 6,
          title: 'Cozy Garden Apartment',
          price: 325000,
          address: '888 Garden Lane',
          city: 'Downtown',
          state: 'CA',
          zipCode: '90210',
          bedrooms: 2,
          bathrooms: 1,
          squareFootage: 950,
          status: 'for-sale',
          propertyType: 'condo',
          featured: false,
          slug: 'cozy-garden-apartment',
          gallery: [
            { image: { url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Cozy apartment exterior' },
            { image: { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' }, caption: 'Bright living area' }
          ],
          publishedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          _status: 'published',
        },
      ]

      // Filter demo properties based on search criteria
      const filteredProperties = demoProperties.filter(property => {
        if (propertyType && property.propertyType !== propertyType) return false
        if (minPrice && property.price < parseInt(minPrice)) return false
        if (maxPrice && property.price > parseInt(maxPrice)) return false
        if (bedrooms && property.bedrooms < parseInt(bedrooms)) return false
        if (bathrooms && property.bathrooms < parseFloat(bathrooms)) return false
        if (minSqft && property.squareFootage < parseInt(minSqft)) return false
        if (maxSqft && property.squareFootage > parseInt(maxSqft)) return false
        if (location) {
          const searchTerm = location.toLowerCase()
          return (
            property.city.toLowerCase().includes(searchTerm) ||
            property.address.toLowerCase().includes(searchTerm) ||
            property.zipCode.includes(searchTerm)
          )
        }
        return true
      })

      // Apply sorting to demo data
      switch (sort) {
        case 'price-low':
          filteredProperties.sort((a, b) => a.price - b.price)
          break
        case 'price-high':
          filteredProperties.sort((a, b) => b.price - a.price)
          break
        case 'size-large':
          filteredProperties.sort((a, b) => b.squareFootage - a.squareFootage)
          break
        case 'size-small':
          filteredProperties.sort((a, b) => a.squareFootage - b.squareFootage)
          break
        default:
          // Keep default order (newest first)
          break
      }

      // Simulate pagination for demo data
      const startIndex = (currentPage - 1) * limit
      const endIndex = startIndex + limit
      const paginatedProperties = filteredProperties.slice(startIndex, endIndex)

      result.docs = paginatedProperties as any
      result.totalDocs = filteredProperties.length
      result.totalPages = Math.ceil(filteredProperties.length / limit)
      result.hasNextPage = currentPage < result.totalPages
      result.hasPrevPage = currentPage > 1
    }

    // Fetch neighborhoods for filter dropdown
    const neighborhoodsResult = await payload.find({
      collection: 'neighborhoods',
      limit: 100,
      sort: 'name',
    })

    // Get price range for slider (use demo data if no real properties)
    let priceRange = { min: 300000, max: 1500000 }
    
    try {
      const priceRangeResult = await payload.find({
        collection: 'properties',
        where: { _status: { equals: 'published' } },
        limit: 1000,
        select: { price: true },
      })

      const prices = priceRangeResult.docs.map(p => p.price).filter(Boolean)
      if (prices.length > 0) {
        priceRange = {
          min: Math.min(...prices),
          max: Math.max(...prices),
        }
      }
    } catch (error) {
      // Use demo price range if database query fails
      console.log('Using demo price range')
    }

    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl md:text-4xl font-bold text-navy-900 mb-2">
              Properties for Sale
            </h1>
            <p className="text-lg text-gray-600">
              {result.totalDocs} {result.totalDocs === 1 ? 'property' : 'properties'} found
              {location && ` in ${location}`}
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Advanced Search & Filter Sidebar */}
            <div className="lg:col-span-1">
              <AdvancedPropertySearch
                initialFilters={{
                  location: location || '',
                  minPrice: minPrice || '',
                  maxPrice: maxPrice || '',
                  propertyType: propertyType || '',
                  bedrooms: bedrooms || '',
                  bathrooms: bathrooms || '',
                  minSqft: minSqft || '',
                  maxSqft: maxSqft || '',
                  sort: sort || 'newest',
                }}
                neighborhoods={neighborhoodsResult.docs}
                priceRange={priceRange}
              />
            </div>

            {/* Enhanced Properties Grid */}
            <div className="lg:col-span-3">
              <EnhancedPropertyGrid
                properties={result.docs}
                totalPages={result.totalPages}
                currentPage={currentPage}
                hasNextPage={result.hasNextPage}
                hasPrevPage={result.hasPrevPage}
                totalDocs={result.totalDocs}
                currentSort={sort}
              />
            </div>
          </div>
        </div>
      </div>
    )
  } catch (error) {
    console.error('Error loading properties:', error)
    
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-navy-900 mb-4">
            Unable to load properties
          </h1>
          <p className="text-gray-600">
            Please try again later or contact support if the problem persists.
          </p>
        </div>
      </div>
    )
  }
}

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams
  const { location, propertyType } = params

  let title = 'Properties for Sale'
  let description = 'Browse our selection of quality properties for sale.'

  if (location) {
    title = `Properties for Sale in ${location}`
    description = `Find your dream home in ${location}. Browse our selection of quality properties.`
  }

  if (propertyType) {
    const typeLabel = propertyType.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())
    title = location 
      ? `${typeLabel} Properties for Sale in ${location}`
      : `${typeLabel} Properties for Sale`
    description = `Browse ${typeLabel.toLowerCase()} properties ${location ? `in ${location}` : 'in your area'}.`
  }

  return {
    title,
    description,
    keywords: `real estate, properties for sale, ${location || ''}, ${propertyType || ''}`.split(', ').filter(Boolean).join(', '),
  }
}