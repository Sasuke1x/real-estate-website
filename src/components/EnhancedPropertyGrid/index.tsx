'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { EnhancedPropertyCard } from '@/components/EnhancedPropertyCard'
import { Pagination } from '@/components/Pagination'

import type { Property } from '@/payload-types'

interface EnhancedPropertyGridProps {
  properties: Property[]
  totalPages: number
  currentPage: number
  hasNextPage: boolean
  hasPrevPage: boolean
  totalDocs: number
  currentSort: string
}

export const EnhancedPropertyGrid: React.FC<EnhancedPropertyGridProps> = ({
  properties,
  totalPages,
  currentPage,
  hasNextPage,
  totalDocs,
  currentSort,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'size-large', label: 'Largest First' },
    { value: 'size-small', label: 'Smallest First' },
  ]

  const handleSortChange = (newSort: string) => {
    const url = new URL(window.location.href)
    url.searchParams.set('sort', newSort)
    window.location.href = url.toString()
  }

  if (!properties.length) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-16"
      >
        <div className="max-w-md mx-auto">
          <motion.svg
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mx-auto h-16 w-16 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-5 0H3m2 0h4M9 7h6m-6 4h6m-6 4h6"
            />
          </motion.svg>
          
          <motion.h3
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-xl font-medium text-navy-900"
          >
            No properties found
          </motion.h3>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-2 text-gray-500"
          >
            Try adjusting your search criteria to find more properties.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-6 space-y-2"
          >
            <p className="text-sm text-gray-600 font-medium">Suggestions:</p>
            <ul className="text-sm text-gray-500 space-y-1">
              <li>• Increase your price range</li>
              <li>• Try a different neighborhood</li>
              <li>• Reduce bedroom/bathroom requirements</li>
              <li>• Consider different property types</li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-8"
          >
            <Link
              href="/properties"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-navy-600 hover:bg-navy-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy-500 transition-colors"
            >
              View All Properties
            </Link>
          </motion.div>
        </div>
      </motion.div>
    )
  }

  return (
    <div>
      {/* Results Header with View Toggle and Sort */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between mb-6 p-4 bg-white rounded-lg shadow-sm"
      >
        <div className="mb-4 md:mb-0">
          <p className="text-sm text-gray-700">
            Showing <span className="font-medium">{(currentPage - 1) * 12 + 1}</span> to{' '}
            <span className="font-medium">
              {Math.min(currentPage * 12, totalDocs)}
            </span>{' '}
            of <span className="font-medium">{totalDocs}</span> results
          </p>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* View Mode Toggle */}
          <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'grid'
                  ? 'bg-white text-navy-900 shadow-sm'
                  : 'text-gray-600 hover:text-navy-900'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewMode === 'list'
                  ? 'bg-white text-navy-900 shadow-sm'
                  : 'text-gray-600 hover:text-navy-900'
              }`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center">
            <label htmlFor="sort" className="mr-2 text-sm text-gray-700 whitespace-nowrap">
              Sort by:
            </label>
            <select
              id="sort"
              value={currentSort}
              onChange={(e) => handleSortChange(e.target.value)}
              className="px-3 py-1 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent"
            >
              {sortOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </motion.div>

      {/* Properties Grid/List */}
      <AnimatePresence mode="wait">
        <motion.div
          key={viewMode}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className={
            viewMode === 'grid'
              ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8'
              : 'space-y-6 mb-8'
          }
        >
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
            >
              <EnhancedPropertyCard 
                property={property} 
                viewMode={viewMode}
                index={index}
              />
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Pagination */}
      {totalPages > 1 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center"
        >
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            basePath="/properties?page"
          />
        </motion.div>
      )}

      {/* Load More Button Alternative */}
      {hasNextPage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center mt-8"
        >
          <button
            onClick={() => {
              const url = new URL(window.location.href)
              url.searchParams.set('page', (currentPage + 1).toString())
              window.location.href = url.toString()
            }}
            className="px-8 py-3 bg-navy-800 hover:bg-navy-900 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Load More Properties
          </button>
        </motion.div>
      )}
    </div>
  )
}
