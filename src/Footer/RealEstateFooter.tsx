import React from 'react'
import Link from 'next/link'

export const RealEstateFooter: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-navy-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gold-500 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-navy-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6" />
                </svg>
              </div>
              <div>
                <div className="text-xl font-bold">Sarah Johnson</div>
                <div className="text-sm text-navy-300">Real Estate</div>
              </div>
            </div>
            <p className="text-navy-200 mb-4 leading-relaxed">
              Your trusted guide to Downtown real estate. Helping families find their perfect home with expertise and dedication.
            </p>
            
            {/* Social Media */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-navy-800 hover:bg-gold-500 rounded-lg flex items-center justify-center transition-colors duration-200 group"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5 text-navy-300 group-hover:text-navy-900" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-navy-800 hover:bg-gold-500 rounded-lg flex items-center justify-center transition-colors duration-200 group"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5 text-navy-300 group-hover:text-navy-900" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.73-3.016-1.789C4.318 13.883 5.541 12 7.423 12c1.297 0 2.448.73 3.016 1.789 1.115 1.316-.108 3.199-1.99 3.199zm7.138 0c-1.882 0-3.105-1.883-1.99-3.199C14.165 12.73 15.316 12 16.613 12c1.882 0 3.105 1.883 1.99 3.199-.568 1.059-1.719 1.789-3.016 1.789z"/>
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-navy-800 hover:bg-gold-500 rounded-lg flex items-center justify-center transition-colors duration-200 group"
                aria-label="LinkedIn"
              >
                <svg className="w-5 h-5 text-navy-300 group-hover:text-navy-900" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gold-400">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/properties" className="text-navy-200 hover:text-gold-300 transition-colors">
                  Browse Properties
                </Link>
              </li>
              <li>
                <Link href="/properties?propertyType=single-family" className="text-navy-200 hover:text-gold-300 transition-colors">
                  Single Family Homes
                </Link>
              </li>
              <li>
                <Link href="/properties?propertyType=condo" className="text-navy-200 hover:text-gold-300 transition-colors">
                  Condos & Townhomes
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-navy-200 hover:text-gold-300 transition-colors">
                  About Our Team
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-navy-200 hover:text-gold-300 transition-colors">
                  Schedule Consultation
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gold-400">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-navy-200">Residential Sales</li>
              <li className="text-navy-200">Property Valuations</li>
              <li className="text-navy-200">Investment Properties</li>
              <li className="text-navy-200">First-Time Buyer Assistance</li>
              <li className="text-navy-200">Luxury Home Sales</li>
              <li className="text-navy-200">Relocation Services</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gold-400">Contact Info</h3>
            <div className="space-y-3">
              <div>
                <div className="text-sm text-navy-300 mb-1">Office</div>
                <a
                  href="tel:5551234567"
                  className="text-navy-200 hover:text-gold-300 transition-colors font-medium"
                >
                  (555) 123-4567
                </a>
              </div>
              
              <div>
                <div className="text-sm text-navy-300 mb-1">Email</div>
                <a
                  href="mailto:sarah@example.com"
                  className="text-navy-200 hover:text-gold-300 transition-colors"
                >
                  sarah@example.com
                </a>
              </div>

              <div>
                <div className="text-sm text-navy-300 mb-1">Address</div>
                <div className="text-navy-200">
                  123 Main Street<br />
                  Downtown, CA 90210
                </div>
              </div>

              <div>
                <div className="text-sm text-navy-300 mb-1">Hours</div>
                <div className="text-navy-200 text-sm">
                  Mon-Fri: 9AM-7PM<br />
                  Weekends: 10AM-4PM
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-navy-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-navy-300 text-sm mb-4 md:mb-0">
              © {currentYear} Sarah Johnson Real Estate. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <Link href="/privacy" className="text-navy-300 hover:text-gold-300 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-navy-300 hover:text-gold-300 transition-colors">
                Terms of Service
              </Link>
              <div className="text-navy-400">
                License #: RE123456789
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
