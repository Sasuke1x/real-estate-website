'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { getMediaUrl } from '@/utilities/getMediaUrl'

import type { Property } from '@/payload-types'

interface PropertyGalleryProps {
  title: string
  gallery?: Property['gallery']
  address: string
}

export const PropertyGallery: React.FC<PropertyGalleryProps> = ({
  title,
  gallery,
  address,
}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showLightbox, setShowLightbox] = useState(false)

  // Extract images from gallery
  const images = gallery?.map(item => {
    const image = typeof item.image === 'object' ? item.image : null
    return {
      url: image ? getMediaUrl(image.url) : '/media/placeholder-property.jpg',
      alt: item.caption || title,
      caption: item.caption,
    }
  }) || [{ url: '/media/placeholder-property.jpg', alt: title, caption: undefined }]

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index)
    setShowLightbox(true)
  }

  const closeLightbox = () => {
    setShowLightbox(false)
  }

  const goToPrevious = () => {
    setCurrentImageIndex(prev => prev === 0 ? images.length - 1 : prev - 1)
  }

  const goToNext = () => {
    setCurrentImageIndex(prev => prev === images.length - 1 ? 0 : prev + 1)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') closeLightbox()
    if (e.key === 'ArrowLeft') goToPrevious()
    if (e.key === 'ArrowRight') goToNext()
  }

  return (
    <>
      {/* Main Gallery */}
      <div className="relative">
        {/* Hero Image */}
        <div className="relative h-96 md:h-[500px] lg:h-[600px]">
          <Image
            src={images[0].url}
            alt={images[0].alt}
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          
          {/* Overlay Info */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">
              {title}
            </h1>
            <p className="text-lg md:text-xl opacity-90">
              {address}
            </p>
          </div>

          {/* Photo Count & View All Button */}
          {images.length > 1 && (
            <button
              onClick={() => openLightbox(0)}
              className="absolute bottom-6 right-6 bg-white/90 hover:bg-white text-gray-900 px-4 py-2 rounded-lg font-medium transition-colors flex items-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              View All {images.length} Photos
            </button>
          )}
        </div>

        {/* Thumbnail Strip */}
        {images.length > 1 && (
          <div className="hidden md:block bg-white border-t">
            <div className="container mx-auto px-4 py-4">
              <div className="flex gap-2 overflow-x-auto">
                {images.slice(0, 8).map((image, index) => (
                  <button
                    key={index}
                    onClick={() => openLightbox(index)}
                    className="relative flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden hover:opacity-75 transition-opacity"
                  >
                    <Image
                      src={image.url}
                      alt={image.alt}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
                
                {images.length > 8 && (
                  <button
                    onClick={() => openLightbox(8)}
                    className="relative flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden bg-gray-900/75 flex items-center justify-center text-white text-sm font-medium hover:bg-gray-900/60 transition-colors"
                  >
                    +{images.length - 8}
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {showLightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onKeyDown={handleKeyDown}
          tabIndex={0}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
            aria-label="Close gallery"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Image Counter */}
          <div className="absolute top-4 left-4 text-white z-10">
            <span className="text-lg font-medium">
              {currentImageIndex + 1} of {images.length}
            </span>
          </div>

          {/* Previous Button */}
          {images.length > 1 && (
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 z-10"
              aria-label="Previous image"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Next Button */}
          {images.length > 1 && (
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-gray-300 z-10"
              aria-label="Next image"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          {/* Main Image */}
          <div className="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center px-16">
            <Image
              src={images[currentImageIndex].url}
              alt={images[currentImageIndex].alt}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>

          {/* Image Caption */}
          {images[currentImageIndex].caption && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-center">
              <p className="text-lg">{images[currentImageIndex].caption}</p>
            </div>
          )}

          {/* Thumbnail Navigation */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 max-w-2xl overflow-x-auto">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`relative flex-shrink-0 w-16 h-12 rounded overflow-hidden transition-opacity ${
                    index === currentImageIndex ? 'ring-2 ring-white' : 'opacity-60 hover:opacity-80'
                  }`}
                >
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  )
}
