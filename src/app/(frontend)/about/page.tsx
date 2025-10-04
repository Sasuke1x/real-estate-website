import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                About Our Team
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                With over 50 years of combined experience, our team is dedicated to providing 
                exceptional real estate service and helping you achieve your property goals.
              </p>
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-600">500+</div>
                  <div className="text-sm text-gray-600">Properties Sold</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">98%</div>
                  <div className="text-sm text-gray-600">Client Satisfaction</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-blue-600">15+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="relative h-96 lg:h-full">
              <div className="bg-gray-200 rounded-lg h-full overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Real Estate Team"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our experienced agents are here to guide you through every step of your real estate journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Team Member Cards */}
              {[
                {
                  name: 'Sarah Johnson',
                  title: 'Senior Real Estate Agent & Team Lead',
                  phone: '(555) 123-4567',
                  email: 'sarah@yourrealestate.com',
                  specialties: ['First-time buyers', 'Luxury homes', 'Investment properties'],
                  experience: '10+ years',
                  photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
                },
                {
                  name: 'Michael Rodriguez',
                  title: 'Real Estate Agent',
                  phone: '(555) 123-4568',
                  email: 'michael@yourrealestate.com',
                  specialties: ['Commercial properties', 'New construction', 'Relocation'],
                  experience: '8+ years',
                  photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
                },
                {
                  name: 'Emily Chen',
                  title: 'Real Estate Agent',
                  phone: '(555) 123-4569',
                  email: 'emily@yourrealestate.com',
                  specialties: ['Condos & townhomes', 'Downsizing', 'Senior living'],
                  experience: '6+ years',
                  photo: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
                },
              ].map((agent, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <Image
                    src={agent.photo}
                    alt={agent.name}
                    fill
                    className="object-cover rounded-full border-4 border-navy-100"
                  />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-1">{agent.name}</h3>
                <p className="text-blue-600 font-medium mb-4">{agent.title}</p>
                
                <div className="space-y-2 mb-4">
                  <a href={`tel:${agent.phone}`} className="block text-gray-600 hover:text-blue-600 transition-colors">
                    {agent.phone}
                  </a>
                  <a href={`mailto:${agent.email}`} className="block text-gray-600 hover:text-blue-600 transition-colors">
                    {agent.email}
                  </a>
                </div>

                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-900 mb-2">Specialties:</div>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {agent.specialties.map((specialty, i) => (
                      <span key={i} className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-sm text-gray-600">
                  <strong>{agent.experience}</strong> of experience
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Our Story
              </h2>
              <p className="text-lg text-gray-600">
                Building lasting relationships through exceptional real estate service
              </p>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-gray-700 mb-6">
                Founded in 2010, our real estate team has been serving the local community with 
                integrity, professionalism, and unmatched market expertise. We believe that buying 
                or selling a home is one of life&apos;s most important decisions, and we&apos;re committed 
                to making the process as smooth and successful as possible.
              </p>

              <p className="text-gray-700 mb-6">
                Our team combines cutting-edge technology with personal service to deliver results 
                that exceed expectations. Whether you&apos;re a first-time homebuyer, looking to upgrade, 
                or ready to downsize, we have the knowledge and resources to help you achieve your goals.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                  <p className="text-gray-700">
                    To provide exceptional real estate service that puts our clients first, 
                    leveraging our deep local market knowledge and innovative marketing strategies 
                    to achieve outstanding results.
                  </p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Values</h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Integrity in every transaction
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Client-focused service
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Local market expertise
                    </li>
                    <li className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      Innovative marketing strategies
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-600">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Work with Us?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                    Let&apos;s discuss your real estate goals and create a plan to achieve them.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-gray-50 transition-colors"
            >
              Schedule Consultation
            </Link>
            <Link
              href="/properties"
              className="inline-flex items-center justify-center px-8 py-3 border border-white text-base font-medium rounded-md text-white hover:bg-blue-700 transition-colors"
            >
              Browse Properties
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export const metadata: Metadata = {
  title: 'About Our Real Estate Team | Local Market Experts',
  description: 'Learn about our experienced real estate team. With years of local market expertise, we help clients buy and sell properties with confidence.',
  keywords: 'real estate team, local agents, property experts, real estate experience, market knowledge',
}
