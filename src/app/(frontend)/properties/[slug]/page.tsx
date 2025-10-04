import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

import { PropertyGallery } from '@/components/PropertyGallery'
import { PropertyDetails } from '@/components/PropertyDetails'
import { ContactAgentForm } from '@/components/ContactAgentForm'
import { RelatedProperties } from '@/components/RelatedProperties'

import type { Property } from '@/payload-types'

type Args = {
  params: Promise<{
    slug: string
  }>
}

// Demo properties data for when CMS is empty
const getDemoProperty = (slug: string): Property | null => {
  const demoProperties: Record<string, any> = {
    'beautiful-4br-colonial-westside': {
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
      yearBuilt: 2015,
      lotSize: '0.25 acres',
      status: 'for-sale',
      propertyType: 'single-family',
      mlsNumber: 'MLS-001',
      description: 'Welcome to this stunning 4-bedroom colonial home in the desirable Westside neighborhood. This meticulously maintained property features an open floor plan, gourmet kitchen with stainless steel appliances, hardwood floors throughout, and a spacious master suite. The beautifully landscaped yard includes a deck perfect for entertaining. Located in a quiet cul-de-sac with easy access to schools, shopping, and parks.',
      features: [
        { feature: 'Hardwood Floors' },
        { feature: 'Granite Countertops' },
        { feature: 'Stainless Steel Appliances' },
        { feature: 'Walk-in Closets' },
        { feature: 'Two-Car Garage' },
        { feature: 'Central Air Conditioning' },
        { feature: 'Updated Bathrooms' },
        { feature: 'Fenced Backyard' },
      ],
      gallery: [
        { image: { url: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' }, caption: 'Exterior View' },
        { image: { url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' }, caption: 'Living Room' },
        { image: { url: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' }, caption: 'Kitchen' },
        { image: { url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' }, caption: 'Master Bedroom' },
      ],
      slug: 'beautiful-4br-colonial-westside',
      _status: 'published',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    'modern-downtown-condo': {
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
      yearBuilt: 2020,
      status: 'for-sale',
      propertyType: 'condo',
      mlsNumber: 'MLS-002',
      description: 'Experience modern downtown living in this sleek 2-bedroom condo. Floor-to-ceiling windows provide stunning city views, while the contemporary finishes and open layout create an inviting space. Building amenities include a fitness center, rooftop terrace, and concierge service. Perfect for professionals seeking a low-maintenance urban lifestyle.',
      features: [
        { feature: 'Floor-to-Ceiling Windows' },
        { feature: 'In-Unit Washer/Dryer' },
        { feature: 'Modern Kitchen' },
        { feature: 'Fitness Center' },
        { feature: 'Rooftop Terrace' },
        { feature: 'Concierge Service' },
        { feature: 'Secure Parking' },
        { feature: 'Pet Friendly' },
      ],
      gallery: [
        { image: { url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' }, caption: 'Building Exterior' },
        { image: { url: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' }, caption: 'Living Area' },
        { image: { url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' }, caption: 'Kitchen' },
      ],
      slug: 'modern-downtown-condo',
      _status: 'published',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    'luxury-townhouse-pool': {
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
      yearBuilt: 2018,
      lotSize: '0.15 acres',
      status: 'for-sale',
      propertyType: 'townhouse',
      mlsNumber: 'MLS-003',
      description: 'Luxurious 3-bedroom townhouse featuring a private pool and spa. This contemporary home boasts high-end finishes, an open-concept design, and a gourmet kitchen. The master suite includes a spa-like bathroom and walk-in closet. Enjoy resort-style living with your own private outdoor oasis. Located in a gated community with additional amenities.',
      features: [
        { feature: 'Private Pool & Spa' },
        { feature: 'Gourmet Kitchen' },
        { feature: 'High Ceilings' },
        { feature: 'Gated Community' },
        { feature: 'Smart Home Features' },
        { feature: 'Three-Car Garage' },
        { feature: 'Premium Appliances' },
        { feature: 'Custom Closets' },
      ],
      gallery: [
        { image: { url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' }, caption: 'Exterior' },
        { image: { url: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' }, caption: 'Living Room' },
        { image: { url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80' }, caption: 'Pool Area' },
      ],
      slug: 'luxury-townhouse-pool',
      _status: 'published',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  }
  
  return demoProperties[slug] || null
}

export default async function PropertyPage({ params }: Args) {
  const { slug } = await params

  let property: Property | null = null

  try {
    const payload = await getPayload({ config: configPromise })

    const result = await payload.find({
      collection: 'properties',
      where: {
        slug: { equals: slug },
        _status: { equals: 'published' },
      },
      limit: 1,
      depth: 3,
    })

    property = result.docs[0] || null
    
    // If no property found in CMS, try demo data
    if (!property) {
      property = getDemoProperty(slug) as Property | null
    }
  } catch (error) {
    console.error('Error fetching property:', error)
    // Try demo data on error
    property = getDemoProperty(slug) as Property | null
  }

  if (!property) {
    notFound()
  }

  const {
    title,
    price,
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
    gallery,
    features,
    listingAgent,
    mlsNumber,
    hoaFees,
    taxAmount,
    neighborhood,
  } = property

  return (
    <div className="min-h-screen bg-white">
      {/* Property Gallery */}
      <PropertyGallery
        title={title || 'Property'}
        gallery={gallery}
        address={`${property.address}, ${city}, ${state} ${zipCode}`}
      />

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <PropertyDetails
              title={title}
              price={price}
              address={property.address}
              city={city}
              state={state}
              zipCode={zipCode}
              bedrooms={bedrooms}
              bathrooms={bathrooms}
              squareFootage={squareFootage}
              yearBuilt={yearBuilt}
              lotSize={lotSize}
              propertyType={propertyType}
              status={status}
              description={description}
              features={features}
              mlsNumber={mlsNumber}
              hoaFees={hoaFees}
              taxAmount={taxAmount}
              neighborhood={neighborhood}
            />
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-4">
              <ContactAgentForm
                property={property}
                agent={typeof listingAgent === 'object' ? listingAgent : undefined}
              />
            </div>
          </div>
        </div>

        {/* Related Properties */}
        <div className="mt-16">
          <RelatedProperties
            currentProperty={property}
            city={city}
            propertyType={propertyType}
            priceRange={price ? [price * 0.8, price * 1.2] : undefined}
          />
        </div>
      </div>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'RealEstateListing',
            name: title,
            description: 'Property for sale',
            url: `${process.env.NEXT_PUBLIC_SERVER_URL}/properties/${slug}`,
            address: {
              '@type': 'PostalAddress',
              streetAddress: property.address,
              addressLocality: city,
              addressRegion: state,
              postalCode: zipCode,
              addressCountry: 'US',
            },
            offers: {
              '@type': 'Offer',
              price: price,
              priceCurrency: 'USD',
              availability: status === 'for-sale' ? 'InStock' : 'OutOfStock',
            },
            floorSize: {
              '@type': 'QuantitativeValue',
              value: squareFootage,
              unitText: 'square feet',
            },
            numberOfRooms: bedrooms,
            numberOfBathroomsTotal: bathrooms,
            yearBuilt: yearBuilt,
            ...(typeof listingAgent === 'object' && listingAgent && {
              agent: {
                '@type': 'RealEstateAgent',
                name: listingAgent.name,
                telephone: listingAgent.phone,
                email: listingAgent.email,
              },
            }),
          }),
        }}
      />
    </div>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug } = await params

  try {
    const payload = await getPayload({ config: configPromise })

    const result = await payload.find({
      collection: 'properties',
      where: {
        slug: { equals: slug },
        _status: { equals: 'published' },
      },
      limit: 1,
      depth: 2,
    })

    const property = result.docs[0]

    if (!property) {
      return {
        title: 'Property Not Found',
      }
    }

    const {
      title,
      price,
      city,
      state,
      bedrooms,
      bathrooms,
      squareFootage,
      gallery,
    } = property

    const priceStr = price ? `$${price.toLocaleString()}` : 'Price on request'
    const bedroomStr = bedrooms ? `${bedrooms} bed` : ''
    const bathroomStr = bathrooms ? `${bathrooms} bath` : ''
    const sizeStr = squareFootage ? `${squareFootage.toLocaleString()} sq ft` : ''
    
    const details = [bedroomStr, bathroomStr, sizeStr].filter(Boolean).join(', ')
    
    const metaTitle = `${title} - ${priceStr} | ${city}, ${state}`
    const metaDescription = `${title} in ${city}, ${state}. ${priceStr}${details ? ` - ${details}` : ''}. Contact us for more details.`

    // Get first image for social sharing
    const firstImage = gallery?.[0]?.image
    const imageUrl = firstImage && typeof firstImage === 'object' 
      ? `${process.env.NEXT_PUBLIC_SERVER_URL}${firstImage.url}`
      : undefined

    return {
      title: metaTitle,
      description: metaDescription,
      openGraph: {
        title: metaTitle,
        description: metaDescription,
        images: imageUrl ? [{ url: imageUrl }] : undefined,
        type: 'website',
      },
      keywords: `real estate, property for sale, ${city}, ${state}, ${bedrooms} bedroom, ${bathrooms} bathroom, ${squareFootage} square feet`,
    }
  } catch (error) {
    console.error('Error generating metadata:', error)
    return {
      title: 'Property Details',
      description: 'View property details and contact our real estate team.',
    }
  }
}

export async function generateStaticParams() {
  try {
    const payload = await getPayload({ config: configPromise })
    
    const properties = await payload.find({
      collection: 'properties',
      draft: false,
      limit: 1000,
      overrideAccess: false,
      pagination: false,
      select: {
        slug: true,
      },
    })

    return properties.docs.map(({ slug }) => ({
      slug,
    }))
  } catch (error) {
    console.error('Error generating static params:', error)
    return []
  }
}
