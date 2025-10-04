import React from 'react'
import type { Metadata } from 'next'
import { ContactForm } from '@/components/ContactForm'
import { OfficeInfo } from '@/components/OfficeInfo'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Contact Us
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ready to start your real estate journey? Get in touch with our expert team today.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <ContactForm />
          </div>

          {/* Office Information */}
          <div>
            <OfficeInfo />
          </div>
        </div>
      </div>
    </div>
  )
}

export const metadata: Metadata = {
  title: 'Contact Us | Your Real Estate Team',
  description: 'Get in touch with our experienced real estate team. Schedule a consultation, ask questions, or request a property valuation.',
  keywords: 'contact real estate agent, real estate consultation, property valuation, schedule showing',
}
