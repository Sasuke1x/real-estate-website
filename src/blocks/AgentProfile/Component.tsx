import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import RichText from '@/components/RichText'
import { getMediaUrl } from '@/utilities/getMediaUrl'
import { formatCurrency } from '@/utilities/formatCurrency'

import type { AgentProfileBlock } from '@/payload-types'

type Props = {
  blockType: 'agentProfile'
} & AgentProfileBlock

export const AgentProfileBlockComponent: React.FC<Props> = (props) => {
  const {
    title = 'Meet Your Agent',
    subtitle,
    agent,
    showStats = true,
    showContactButton = true,
    contactButtonText = 'Contact Me',
    layout = 'side-by-side',
    backgroundColor = 'white',
  } = props

  if (!agent || typeof agent !== 'object') {
    return null
  }

  const {
    name,
    title: agentTitle,
    bio,
    photo,
    email,
    phone,
    yearsExperience,
    propertiesSold,
    totalSalesVolume,
    clientSatisfactionRate,
    specialties,
    certifications,
  } = agent

  const photoUrl = photo 
    ? getMediaUrl(typeof photo === 'object' ? photo.url : undefined)
    : '/media/agent-placeholder.jpg'

  const backgroundClasses = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    blue: 'bg-blue-50',
  }

  const containerClasses = layout === 'centered' 
    ? 'text-center'
    : 'grid grid-cols-1 lg:grid-cols-2 gap-12 items-center'

  const imageClasses = layout === 'centered'
    ? 'w-48 h-48 mx-auto mb-8'
    : 'w-full h-96 lg:h-full'

  return (
    <section className={`py-16 ${backgroundClasses[backgroundColor || 'white']}`}>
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

        {/* Agent Profile */}
        <div className={containerClasses}>
          {/* Agent Photo */}
          <div className={layout === 'side-by-side' ? 'order-1 lg:order-1' : ''}>
            <div className={`relative ${imageClasses} rounded-lg overflow-hidden`}>
              <Image
                src={photoUrl}
                alt={name || 'Agent photo'}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Agent Info */}
          <div className={layout === 'side-by-side' ? 'order-2 lg:order-2' : ''}>
            <div className={layout === 'centered' ? 'max-w-2xl mx-auto' : ''}>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                {name}
              </h3>
              <p className="text-lg text-blue-600 font-medium mb-6">
                {agentTitle}
              </p>

              {/* Bio */}
              {bio && (
                <div className="prose prose-gray max-w-none mb-6">
                  <RichText data={bio} />
                </div>
              )}

              {/* Statistics */}
              {showStats && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {yearsExperience && (
                    <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                      <div className="text-2xl font-bold text-blue-600">
                        {yearsExperience}+
                      </div>
                      <div className="text-sm text-gray-600">Years Experience</div>
                    </div>
                  )}
                  
                  {propertiesSold && (
                    <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                      <div className="text-2xl font-bold text-blue-600">
                        {propertiesSold}+
                      </div>
                      <div className="text-sm text-gray-600">Properties Sold</div>
                    </div>
                  )}
                  
                  {totalSalesVolume && (
                    <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                      <div className="text-2xl font-bold text-blue-600">
                        {formatCurrency(totalSalesVolume).replace('$', '$').slice(0, -3)}M+
                      </div>
                      <div className="text-sm text-gray-600">Sales Volume</div>
                    </div>
                  )}
                  
                  {clientSatisfactionRate && (
                    <div className="text-center p-4 bg-white rounded-lg shadow-sm">
                      <div className="text-2xl font-bold text-blue-600">
                        {clientSatisfactionRate}%
                      </div>
                      <div className="text-sm text-gray-600">Client Satisfaction</div>
                    </div>
                  )}
                </div>
              )}

              {/* Specialties */}
              {specialties && specialties.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Specialties</h4>
                  <div className="flex flex-wrap gap-2">
                    {specialties.map((specialty, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                      >
                        {specialty.specialty}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Certifications */}
              {certifications && certifications.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-900 mb-3">Certifications</h4>
                  <div className="flex flex-wrap gap-2">
                    {certifications.map((cert, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium"
                      >
                        {cert.certification}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact Info */}
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                <div className="flex flex-col gap-2">
                  {phone && (
                    <a
                      href={`tel:${phone}`}
                      className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      {phone}
                    </a>
                  )}
                  
                  {email && (
                    <a
                      href={`mailto:${email}`}
                      className="flex items-center text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      {email}
                    </a>
                  )}
                </div>

                {/* Contact Button */}
                {showContactButton && (
                  <Link
                    href="/contact"
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-md transition-colors duration-200"
                  >
                    {contactButtonText}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AgentProfileBlockComponent
