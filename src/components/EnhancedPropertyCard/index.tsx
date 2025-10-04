'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatCurrency } from '@/utilities/formatCurrency'
import { getMediaUrl } from '@/utilities/getMediaUrl'

import type { Property } from '@/payload-types'

interface EnhancedPropertyCardProps {
  property: Property
  viewMode: 'grid' | 'list'
  index: number
}

export const EnhancedPropertyCard: React.FC<EnhancedPropertyCardProps> = ({ 
  property, 
  viewMode,
  index 
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [showQuickContact, setShowQuickContact] = useState(false)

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

  // Get images from gallery (limit to 5 for carousel)
  const images = gallery?.slice(0, 5).map(item => {
    const image = typeof item.image === 'object' ? item.image : null
    return {
      url: image ? getMediaUrl(image.url) : '/media/placeholder-property.jpg',
      alt: item.caption || title || 'Property image',
    }
  }) || [{ url: '/media/placeholder-property.jpg', alt: title || 'Property image' }]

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

  const handleQuickContact = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setShowQuickContact(true)
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  if (viewMode === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: index * 0.05 }}
        className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex flex-col md:flex-row">
          {/* Image Section */}
          <div className="relative md:w-80 h-48 md:h-64">
            <Image
              src={images[currentImageIndex].url}
              alt={images[currentImageIndex].alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 320px"
            />
            
            {/* Image Navigation */}
            {images.length > 1 && isHovered && (
              <div className="absolute inset-0 flex items-center justify-between p-2">
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={prevImage}
                  className="w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </motion.button>
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onClick={nextImage}
                  className="w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>
            )}

            {/* Image Counter */}
            {images.length > 1 && (
              <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                {currentImageIndex + 1} / {images.length}
              </div>
            )}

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
          </div>

          {/* Content Section */}
          <div className="flex-1 p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="text-2xl font-bold text-navy-600 mb-2">
                  {formatCurrency(price)}
                </div>
                <h3 className="text-xl font-semibold text-navy-900 mb-2">
                  {title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {address}, {city}, {state}
                </p>
              </div>
              
              {propertyType && (
                <Badge variant="outline" className="ml-4">
                  {propertyType.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </Badge>
              )}
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4 text-center">
              {bedrooms !== undefined && (
                <div>
                  <div className="text-lg font-semibold text-navy-900">{bedrooms}</div>
                  <div className="text-xs text-gray-600">Bedrooms</div>
                </div>
              )}
              {bathrooms !== undefined && (
                <div>
                  <div className="text-lg font-semibold text-navy-900">{bathrooms}</div>
                  <div className="text-xs text-gray-600">Bathrooms</div>
                </div>
              )}
              {squareFootage && (
                <div>
                  <div className="text-lg font-semibold text-navy-900">{squareFootage.toLocaleString()}</div>
                  <div className="text-xs text-gray-600">Sq Ft</div>
                </div>
              )}
            </div>

            <div className="flex space-x-3">
              <Link
                href={`/properties/${slug}`}
                className="flex-1 px-4 py-2 bg-navy-800 hover:bg-navy-900 text-white text-center font-medium rounded-lg transition-colors"
              >
                View Details
              </Link>
              <Button
                variant="outline"
                size="sm"
                onClick={handleQuickContact}
                className="px-4 py-2 border-navy-800 text-navy-800 hover:bg-navy-800 hover:text-white"
              >
                Contact
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  // Grid View
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/properties/${slug}`} className="block">
        {/* Image Carousel */}
        <div className="relative h-48 w-full overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <Image
                src={images[currentImageIndex].url}
                alt={images[currentImageIndex].alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </motion.div>
          </AnimatePresence>
          
          {/* Image Navigation */}
          {images.length > 1 && isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 flex items-center justify-between p-2"
            >
              <button
                onClick={(e) => {
                  e.preventDefault()
                  prevImage()
                }}
                className="w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault()
                  nextImage()
                }}
                className="w-8 h-8 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </motion.div>
          )}

          {/* Image Dots */}
          {images.length > 1 && (
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
              {images.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.preventDefault()
                    setCurrentImageIndex(index)
                  }}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                  }`}
                />
              ))}
            </div>
          )}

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
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Price */}
        <div className="mb-2">
          <span className="text-2xl font-bold text-navy-600">
            {formatCurrency(price)}
          </span>
        </div>

        {/* Title */}
        <Link href={`/properties/${slug}`}>
          <h3 className="text-lg font-semibold text-navy-900 mb-2 line-clamp-2 hover:text-gold-600 transition-colors">
            {title}
          </h3>
        </Link>

        {/* Address */}
        <p className="text-gray-600 mb-3 line-clamp-1">
          {address}, {city}, {state}
        </p>

        {/* Property Details */}
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <div className="flex items-center space-x-4">
            {bedrooms !== undefined && (
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6" />
                </svg>
                <span>{bedrooms} bed{bedrooms !== 1 ? 's' : ''}</span>
              </div>
            )}
            
            {bathrooms !== undefined && (
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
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

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Link
            href={`/properties/${slug}`}
            className="flex-1 text-center px-4 py-2 bg-navy-800 hover:bg-navy-900 text-white font-medium rounded-lg transition-colors duration-200"
          >
            View Details
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={handleQuickContact}
            className="px-4 py-2 border-navy-800 text-navy-800 hover:bg-navy-800 hover:text-white transition-colors"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Contact
          </Button>
        </div>
      </div>

      {/* Quick Contact Modal */}
      <AnimatePresence>
        {showQuickContact && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            onClick={() => setShowQuickContact(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-lg p-6 max-w-md w-full"
            >
              <h3 className="text-lg font-semibold text-navy-900 mb-4">
                Contact About This Property
              </h3>
              <p className="text-gray-600 mb-4">
                {title} - {formatCurrency(price)}
              </p>
              <div className="space-y-3">
                <a
                  href={`tel:5551234567`}
                  className="flex items-center justify-center w-full px-4 py-3 bg-navy-800 hover:bg-navy-900 text-white rounded-lg transition-colors"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call (555) 123-4567
                </a>
                <Link
                  href={`/contact?property=${encodeURIComponent(title || '')}`}
                  className="flex items-center justify-center w-full px-4 py-3 bg-gold-500 hover:bg-gold-600 text-navy-900 rounded-lg transition-colors font-medium"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Send Message
                </Link>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowQuickContact(false)}
                className="w-full mt-3"
              >
                Close
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
