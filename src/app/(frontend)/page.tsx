import React from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { PropertyCard } from '@/components/PropertyCard'
import { getMediaUrl } from '@/utilities/getMediaUrl'

export default async function HomePage() {
  // Fetch featured properties and blog posts
  let featuredProperties: any[] = []
  let recentPosts: any[] = []
  
  try {
    const payload = await getPayload({ config: configPromise })
    
    // Get featured properties
    const propertiesResult = await payload.find({
      collection: 'properties',
      where: {
        featured: { equals: true },
        _status: { equals: 'published' },
      },
      limit: 4,
      sort: '-publishedAt',
      depth: 2,
    })
    featuredProperties = propertiesResult.docs

    // If no featured properties, get latest ones
    if (featuredProperties.length === 0) {
      const latestResult = await payload.find({
        collection: 'properties',
        where: { _status: { equals: 'published' } },
        limit: 4,
        sort: '-publishedAt',
        depth: 2,
      })
      featuredProperties = latestResult.docs
    }

    // Get recent blog posts
    const postsResult = await payload.find({
      collection: 'posts',
      where: { _status: { equals: 'published' } },
      limit: 3,
      sort: '-publishedAt',
      depth: 2,
    })
    recentPosts = postsResult.docs
  } catch (error) {
    console.error('Error fetching data:', error)
  }

  return (
    <div className="min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Luxury modern home exterior"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900/80 to-navy-800/60" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          {/* Agent Photo and Name Overlay */}
          <div className="mb-8">
            <div className="relative w-32 h-32 mx-auto mb-4">
              <Image
                src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80"
                alt="Sarah Johnson - Real Estate Agent"
                fill
                className="object-cover rounded-full border-4 border-gold-400"
              />
            </div>
            <h2 className="text-2xl font-semibold text-gold-300 mb-2">Sarah Johnson</h2>
            <p className="text-white/90">Senior Real Estate Agent</p>
          </div>

          {/* Compelling Headlines */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Your Trusted Guide to
            <span className="block text-gold-400">Downtown Real Estate</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
            With over 10 years of experience and 250+ successful transactions, 
            I provide personalized service to help you find your perfect home.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link
              href="/properties"
              className="px-8 py-4 bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              View Listings
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg border-2 border-white/30 backdrop-blur-sm transition-all duration-300"
            >
              Contact Me
            </Link>
          </div>

          {/* Quick Property Search Bar */}
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-2xl">
              <h3 className="text-navy-900 text-xl font-semibold mb-4">Quick Property Search</h3>
              <form className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div>
                  <input
                    type="text"
                    placeholder="City or ZIP code"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent bg-white text-gray-900 text-navy-900"
                  />
                </div>
                <div>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent bg-white text-gray-900 text-navy-900">
                    <option>Price Range</option>
                    <option>$100K - $300K</option>
                    <option>$300K - $500K</option>
                    <option>$500K - $750K</option>
                    <option>$750K+</option>
                  </select>
                </div>
                <div>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent bg-white text-gray-900 text-navy-900">
                    <option>Property Type</option>
                    <option>Single Family</option>
                    <option>Condo</option>
                    <option>Townhouse</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 bg-navy-800 hover:bg-navy-900 text-white font-semibold rounded-lg transition-colors duration-300"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED LISTINGS */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
              Featured Listings
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover our hand-picked selection of exceptional properties
            </p>
          </div>

          {featuredProperties.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
                {featuredProperties.map((property) => (
                  <div key={property.id} className="transform hover:scale-105 transition-transform duration-300">
                    <PropertyCard property={property} />
                  </div>
                ))}
              </div>
              <div className="text-center">
                <Link
                  href="/properties"
                  className="inline-flex items-center px-8 py-4 bg-navy-800 hover:bg-navy-900 text-white font-semibold rounded-lg transition-colors duration-300 shadow-lg"
                >
                  View All Listings
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </>
          ) : (
            /* Sample Property Cards for Demo */
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
                {[
                  {
                    id: 1,
                    title: 'Beautiful 4BR Colonial in Westside',
                    price: 650000,
                    address: '123 Oak Street',
                    city: 'Downtown',
                    state: 'CA',
                    bedrooms: 4,
                    bathrooms: 2.5,
                    squareFootage: 2400,
                    status: 'for-sale',
                    propertyType: 'single-family',
                    slug: 'beautiful-4br-colonial-westside',
                    gallery: [{ image: { url: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' } }]
                  },
                  {
                    id: 2,
                    title: 'Modern Downtown Condo',
                    price: 450000,
                    address: '456 Main Avenue',
                    city: 'Downtown',
                    state: 'CA',
                    bedrooms: 2,
                    bathrooms: 2,
                    squareFootage: 1200,
                    status: 'for-sale',
                    propertyType: 'condo',
                    slug: 'modern-downtown-condo',
                    gallery: [{ image: { url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' } }]
                  },
                  {
                    id: 3,
                    title: 'Luxury Townhouse with Pool',
                    price: 825000,
                    address: '789 Elm Drive',
                    city: 'Downtown',
                    state: 'CA',
                    bedrooms: 3,
                    bathrooms: 3,
                    squareFootage: 1800,
                    status: 'for-sale',
                    propertyType: 'townhouse',
                    slug: 'luxury-townhouse-pool',
                    gallery: [{ image: { url: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' } }]
                  },
                  {
                    id: 4,
                    title: 'Charming Starter Home',
                    price: 375000,
                    address: '321 Pine Street',
                    city: 'Downtown',
                    state: 'CA',
                    bedrooms: 3,
                    bathrooms: 2,
                    squareFootage: 1400,
                    status: 'pending',
                    propertyType: 'single-family',
                    slug: 'charming-starter-home',
                    gallery: [{ image: { url: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' } }]
                  }
                ].map((property) => (
                  <div key={property.id} className="transform hover:scale-105 transition-transform duration-300">
                    <PropertyCard property={property as any} />
                  </div>
                ))}
              </div>
              <div className="text-center">
                <Link
                  href="/properties"
                  className="inline-flex items-center px-8 py-4 bg-navy-800 hover:bg-navy-900 text-white font-semibold rounded-lg transition-colors duration-300 shadow-lg"
                >
                  View All Listings
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* 3. AGENT INTRO SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Professional Headshot */}
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="relative w-full h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Sarah Johnson - Professional Real Estate Agent"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                {/* Gold accent border */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gold-400 rounded-full -z-10"></div>
                <div className="absolute -top-4 -left-4 w-16 h-16 bg-gold-300 rounded-full -z-10"></div>
              </div>
            </div>

            {/* Agent Info */}
            <div className="order-1 lg:order-2">
              <div className="inline-block px-4 py-2 bg-gold-100 text-gold-800 rounded-full text-sm font-medium mb-4">
                Your Local Expert
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-6">
                Meet Sarah Johnson
              </h2>
              
              <p className="text-xl text-gray-600 mb-6 leading-relaxed">
                With over 10 years of experience in the local real estate market, I specialize in helping families find their perfect home. My commitment to exceptional service and deep market knowledge has helped hundreds of clients achieve their real estate goals.
              </p>

              <p className="text-lg text-gray-600 mb-8">
                I believe that buying or selling a home should be an exciting and stress-free experience, and I&apos;m here to guide you through every step of the process.
              </p>

              {/* Key Stats */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                <div className="text-center p-4 bg-navy-50 rounded-xl border border-navy-200">
                  <div className="text-3xl font-bold text-navy-800 mb-1">10+</div>
                  <div className="text-sm text-navy-600">Years Experience</div>
                </div>
                <div className="text-center p-4 bg-navy-50 rounded-xl border border-navy-200">
                  <div className="text-3xl font-bold text-navy-800 mb-1">250+</div>
                  <div className="text-sm text-navy-600">Properties Sold</div>
                </div>
                <div className="text-center p-4 bg-navy-50 rounded-xl border border-navy-200">
                  <div className="text-3xl font-bold text-navy-800 mb-1">98%</div>
                  <div className="text-sm text-navy-600">Client Satisfaction</div>
                </div>
              </div>

              {/* Learn More Button */}
              <Link
                href="/about"
                className="inline-flex items-center px-8 py-4 bg-navy-800 hover:bg-navy-900 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Learn More About Me
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIALS CAROUSEL */}
      <section className="py-20 bg-navy-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-navy-200 max-w-2xl mx-auto">
              Don&apos;t just take our word for it - hear from our satisfied clients
            </p>
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: 'Mike & Jennifer Thompson',
                review: 'Sarah made our home buying experience absolutely seamless. Her knowledge of the local market and attention to detail helped us find the perfect home for our growing family.',
                rating: 5,
                type: 'First-time Buyers'
              },
              {
                name: 'Robert Chen',
                review: 'Professional, knowledgeable, and always available when we had questions. Sarah helped us sell our home above asking price in just two weeks.',
                rating: 5,
                type: 'Home Seller'
              },
              {
                name: 'Lisa Martinez',
                review: 'As a first-time homebuyer, I was nervous about the process. Sarah guided me through every step with patience and expertise. I love my new home!',
                rating: 5,
                type: 'First-time Buyer'
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow duration-300">
                {/* Star Rating */}
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-6 h-6 text-gold-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className="text-gray-700 text-center mb-6 italic text-lg leading-relaxed">
                  &ldquo;{testimonial.review}&rdquo;
                </blockquote>

                {/* Client Info */}
                <div className="text-center">
                  <div className="relative w-16 h-16 mx-auto mb-3">
                    <Image
                      src={
                        index === 0 
                          ? 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
                          : index === 1
                          ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
                          : 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80'
                      }
                      alt={testimonial.name}
                      fill
                      className="object-cover rounded-full"
                    />
                  </div>
                  <div className="font-bold text-navy-900 text-lg">{testimonial.name}</div>
                  <div className="text-gold-600 font-medium">{testimonial.type}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RECENT BLOG POSTS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-navy-900 mb-4">
              Latest Market Insights
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Stay informed with our latest market updates and expert tips
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Always show beautiful demo posts with Unsplash images */}
            {(
              /* Sample Blog Posts for Demo */
              [
                {
                  title: '2024 Market Trends: What Buyers Need to Know',
                  excerpt: 'Discover the latest trends in the real estate market and how they affect your home buying decisions.',
                  category: 'Market Updates',
                  image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&v=2'
                },
                {
                  title: 'First-Time Buyer Guide: Tips for Success',
                  excerpt: 'Essential tips and strategies for first-time homebuyers to navigate the market with confidence.',
                  category: 'Buyer Tips',
                  image: 'https://images.unsplash.com/photo-1560520653-9e0e4c89eb11?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&v=2'
                },
                {
                  title: 'Selling Your Home: Maximize Your Return',
                  excerpt: 'Learn proven strategies to prepare your home for sale and achieve the best possible price.',
                  category: 'Seller Tips',
                  image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&v=2'
                }
              ].map((post, index) => (
                <article key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <div className="relative h-48">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 33vw"
                      priority={index === 0}
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-gold-500 text-navy-900 rounded-full text-sm font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-navy-900 mb-3">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {post.excerpt}
                    </p>
                    <Link
                      href="/posts"
                      className="inline-flex items-center text-navy-800 hover:text-gold-600 font-medium transition-colors duration-300"
                    >
                      Read More
                      <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </article>
              ))
            )}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/posts"
              className="inline-flex items-center px-8 py-4 bg-white border-2 border-navy-800 text-navy-800 hover:bg-navy-800 hover:text-white font-semibold rounded-lg transition-all duration-300"
            >
              View All Posts
            </Link>
          </div>
        </div>
      </section>

      {/* 6. CONTACT CTA SECTION */}
      <section className="py-20 bg-gradient-to-br from-slate-800 to-slate-900">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* CTA Content */}
              <div className="text-white">
                <h2 className="text-4xl md:text-5xl font-bold mb-6">
                  Ready to Find Your
                  <span className="block text-gold-400">Dream Home?</span>
                </h2>
                <p className="text-xl text-navy-200 mb-8 leading-relaxed">
                  Let&apos;s start your real estate journey today. Whether you&apos;re buying your first home or selling your current one, I&apos;m here to help you every step of the way.
                </p>

                {/* Contact Info & Office Hours */}
                <div className="space-y-4 mb-8">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold">Call or Text</div>
                      <a href="tel:5551234567" className="text-gold-300 hover:text-gold-200 transition-colors">
                        (555) 123-4567
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold">Email</div>
                      <a href="mailto:sarah@example.com" className="text-gold-300 hover:text-gold-200 transition-colors">
                        sarah@example.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center mr-4">
                      <svg className="w-6 h-6 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold">Office Hours</div>
                      <div className="text-navy-200">Mon-Fri: 9AM-7PM, Weekends: 10AM-4PM</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-white rounded-2xl p-8 shadow-2xl">
                <h3 className="text-2xl font-bold text-navy-900 mb-6">Get Started Today</h3>
                
                <form action="/api/leads" method="POST" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-1">Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent bg-white text-gray-900"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-900 mb-1">Email *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent bg-white text-gray-900"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent bg-white text-gray-900"
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-1">Message *</label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy-500 focus:border-transparent bg-white text-gray-900 resize-none"
                      placeholder="Tell me about your real estate goals..."
                      defaultValue="I&apos;m interested in learning more about your real estate services. Please contact me to discuss my needs."
                    ></textarea>
                  </div>

                  <input type="hidden" name="leadType" value="general-inquiry" />
                  <input type="hidden" name="source" value="homepage-contact" />

                  <button
                    type="submit"
                    className="w-full px-6 py-4 bg-gold-500 hover:bg-gold-600 text-navy-900 font-bold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export const metadata: Metadata = {
  title: 'Your Trusted Guide to Downtown Real Estate | Sarah Johnson',
  description: 'Find your dream home with Sarah Johnson, your trusted real estate expert with 10+ years of experience and 250+ successful transactions in Downtown.',
  keywords: 'real estate agent, Downtown real estate, homes for sale, property search, Sarah Johnson, buy home, sell home',
  openGraph: {
    title: 'Your Trusted Guide to Downtown Real Estate',
    description: 'Find your dream home with expert guidance from experienced real estate agent Sarah Johnson.',
    type: 'website',
    images: [
      {
        url: '/media/image-hero1.webp',
        width: 1200,
        height: 630,
        alt: 'Luxury Real Estate',
      },
    ],
  },
}
