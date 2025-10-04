import React from 'react'

export const OfficeInfo: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Contact Information */}
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h2>
        
        <div className="space-y-4">
          <div className="flex items-start">
            <svg className="w-6 h-6 text-blue-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <div>
              <h3 className="font-semibold text-gray-900">Office Address</h3>
              <p className="text-gray-600">
                123 Main Street<br />
                Downtown, CA 90210
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <svg className="w-6 h-6 text-blue-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <div>
              <h3 className="font-semibold text-gray-900">Phone</h3>
              <a href="tel:+15551234567" className="text-blue-600 hover:text-blue-700 transition-colors">
                (555) 123-4567
              </a>
            </div>
          </div>

          <div className="flex items-start">
            <svg className="w-6 h-6 text-blue-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <div>
              <h3 className="font-semibold text-gray-900">Email</h3>
              <a href="mailto:info@yourrealestate.com" className="text-blue-600 hover:text-blue-700 transition-colors">
                info@yourrealestate.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Office Hours */}
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Office Hours</h2>
        
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-700">Monday - Friday</span>
            <span className="text-gray-900 font-medium">9:00 AM - 7:00 PM</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-700">Saturday</span>
            <span className="text-gray-900 font-medium">9:00 AM - 5:00 PM</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-700">Sunday</span>
            <span className="text-gray-900 font-medium">12:00 PM - 4:00 PM</span>
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Emergency Contact:</strong> Available 24/7 for urgent real estate matters at (555) 123-4567
          </p>
        </div>
      </div>

      {/* Google Maps Embed */}
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Find Our Office</h2>
        
        <div className="space-y-4">
          <div className="rounded-lg overflow-hidden border border-gray-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3304.8334620524517!2d-118.2526904!3d34.0522342!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDAzJzA4LjAiTiAxMTjCsDE1JzA5LjciVw!5e0!3m2!1sen!2sus!4v1234567890123"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location Map"
            />
          </div>
          
          <div className="flex items-center justify-between bg-gray-50 rounded-lg p-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-sm text-gray-500">Office Address</p>
                <p className="text-gray-900 font-semibold">123 Main Street, Downtown, CA 90210</p>
              </div>
            </div>
            <a 
              href="https://www.google.com/maps/dir//123+Main+Street+Downtown+CA+90210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium whitespace-nowrap"
            >
              Get Directions
            </a>
          </div>
        </div>
      </div>

      {/* Additional Services */}
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Services</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            'Residential Sales',
            'Property Valuations',
            'Investment Properties',
            'First-Time Buyer Assistance',
            'Luxury Home Sales',
            'Relocation Services',
            'Market Analysis',
            'Property Management',
          ].map((service, index) => (
            <div key={index} className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-gray-700">{service}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
