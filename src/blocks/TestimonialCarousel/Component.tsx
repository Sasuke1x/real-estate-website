'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import { getMediaUrl } from '@/utilities/getMediaUrl'

import type { TestimonialCarouselBlock, Testimonial } from '@/payload-types'

type Props = {
  blockType: 'testimonialCarousel'
  testimonials?: Testimonial[]
} & TestimonialCarouselBlock

export const TestimonialCarouselBlockComponent: React.FC<Props> = (props) => {
  const {
    title = 'What Our Clients Say',
    subtitle,
    autoPlay = true,
    autoPlayInterval = 5000,
    showDots = true,
    showArrows = true,
    backgroundColor = 'gray',
    testimonials: initialTestimonials = [],
  } = props

  const [testimonials] = useState<Testimonial[]>(initialTestimonials)
  const [currentIndex, setCurrentIndex] = useState(0)

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay || testimonials.length <= 1) return

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
      )
    }, autoPlayInterval || 5000)

    return () => clearInterval(interval)
  }, [autoPlay, autoPlayInterval, testimonials.length])

  const backgroundClasses = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    blue: 'bg-blue-50',
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? testimonials.length - 1 : currentIndex - 1)
  }

  const goToNext = () => {
    setCurrentIndex(currentIndex === testimonials.length - 1 ? 0 : currentIndex + 1)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))
  }


  if (!testimonials.length) {
    return null
  }

  return (
    <section className={`py-16 ${backgroundClasses[backgroundColor || 'gray']}`}>
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {title}
          </h2>
          {subtitle && (
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Testimonial Cards */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => {
                const clientPhotoUrl = testimonial.clientPhoto 
                  ? getMediaUrl(typeof testimonial.clientPhoto === 'object' ? testimonial.clientPhoto.url : undefined)
                  : null

                return (
                  <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
                    <div className="bg-white rounded-lg shadow-lg p-8 mx-auto max-w-2xl">
                      {/* Stars */}
                      <div className="flex justify-center mb-4">
                        {renderStars(testimonial.rating || 5)}
                      </div>

                      {/* Review Text */}
                      <blockquote className="text-lg text-gray-700 text-center mb-6 italic">
                        &ldquo;{testimonial.review}&rdquo;
                      </blockquote>

                      {/* Client Info */}
                      <div className="flex items-center justify-center">
                        {clientPhotoUrl && (
                          <div className="relative w-12 h-12 mr-4">
                            <Image
                              src={clientPhotoUrl}
                              alt={testimonial.clientName || 'Client photo'}
                              fill
                              className="object-cover rounded-full"
                            />
                          </div>
                        )}
                        <div className="text-center">
                          <div className="font-semibold text-gray-900">
                            {testimonial.clientName}
                          </div>
                          {testimonial.propertyType && (
                            <div className="text-sm text-gray-600">
                              {testimonial.propertyType.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Navigation Arrows */}
          {showArrows && testimonials.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
                aria-label="Previous testimonial"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              <button
                onClick={goToNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
                aria-label="Next testimonial"
              >
                <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>

        {/* Dots Navigation */}
        {showDots && testimonials.length > 1 && (
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  index === currentIndex ? 'bg-blue-600' : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default TestimonialCarouselBlockComponent
