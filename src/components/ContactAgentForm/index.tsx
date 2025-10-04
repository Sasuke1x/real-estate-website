'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { getMediaUrl } from '@/utilities/getMediaUrl'

import type { Property, Agent } from '@/payload-types'

interface ContactAgentFormProps {
  property: Property
  agent?: Agent | null
}

export const ContactAgentForm: React.FC<ContactAgentFormProps> = ({
  property,
  agent,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: `I'm interested in ${property.title} at ${property.address}, ${property.city}, ${property.state}. Please contact me with more information.`,
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          leadType: 'property-inquiry',
          propertyOfInterest: property.id,
          source: 'property-page',
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to submit form')
      }

      setIsSubmitted(true)
    } catch (err) {
      setError('There was an error submitting your request. Please try again.')
      console.error('Form submission error:', err)
    } finally {
      setIsSubmitting(false)
    }
  }

  const agentPhoto = agent?.photo 
    ? getMediaUrl(typeof agent.photo === 'object' ? agent.photo.url : undefined)
    : '/media/agent-placeholder.jpg'

  if (isSubmitted) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Thank You!</h3>
        <p className="text-gray-600 mb-4">
          Your message has been sent successfully. {agent?.name || 'Our team'} will contact you soon.
        </p>
        <Button
          onClick={() => setIsSubmitted(false)}
          variant="outline"
          className="w-full"
        >
          Send Another Message
        </Button>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      {/* Agent Info */}
      {agent && (
        <div className="flex items-center mb-6 pb-6 border-b">
          <div className="relative w-16 h-16 mr-4">
            <Image
              src={agentPhoto}
              alt={agent.name || 'Agent photo'}
              fill
              className="object-cover rounded-full"
            />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{agent.name}</h3>
            <p className="text-gray-600">{agent.title}</p>
            <div className="flex items-center mt-2 space-x-4">
              {agent.phone && (
                <a
                  href={`tel:${agent.phone}`}
                  className="text-blue-600 hover:text-blue-700 text-sm"
                >
                  {agent.phone}
                </a>
              )}
              {agent.email && (
                <a
                  href={`mailto:${agent.email}`}
                  className="text-blue-600 hover:text-blue-700 text-sm"
                >
                  Email
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Contact Form */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Contact {agent?.name || 'Agent'}
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Your full name"
            />
          </div>

          <div>
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              placeholder="your.email@example.com"
            />
          </div>

          <div>
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              placeholder="(555) 123-4567"
            />
          </div>

          <div>
            <Label htmlFor="message">Message *</Label>
            <Textarea
              id="message"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => handleInputChange('message', e.target.value)}
              placeholder="Tell us about your interest in this property..."
            />
          </div>

          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending...
              </>
            ) : (
              'Send Message'
            )}
          </Button>
        </form>

        {/* Quick Actions */}
        <div className="mt-6 pt-6 border-t space-y-3">
          {agent?.phone && (
            <Button
              variant="outline"
              className="w-full"
              asChild
            >
              <a href={`tel:${agent.phone}`}>
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call {agent.phone}
              </a>
            </Button>
          )}
          
          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              const subject = encodeURIComponent(`Inquiry about ${property.title}`)
              const body = encodeURIComponent(`I'm interested in the property at ${property.address}, ${property.city}, ${property.state}. Please contact me with more information.`)
              window.location.href = `mailto:${agent?.email || 'info@example.com'}?subject=${subject}&body=${body}`
            }}
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Send Email
          </Button>
        </div>
      </div>
    </div>
  )
}
