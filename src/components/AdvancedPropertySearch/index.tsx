'use client'

import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { useDebounce } from '@/utilities/useDebounce'
import { DualRangeSlider } from '@/components/DualRangeSlider'

import type { Neighborhood } from '@/payload-types'

interface AdvancedPropertySearchProps {
  initialFilters: {
    location: string
    minPrice: string
    maxPrice: string
    propertyType: string
    bedrooms: string
    bathrooms: string
    minSqft: string
    maxSqft: string
    sort: string
  }
  neighborhoods: Neighborhood[]
  priceRange: {
    min: number
    max: number
  }
}

export const AdvancedPropertySearch: React.FC<AdvancedPropertySearchProps> = ({
  initialFilters,
  neighborhoods,
  priceRange,
}) => {
  const router = useRouter()
  
  const [filters, setFilters] = useState(initialFilters)
  const [priceSlider, setPriceSlider] = useState({
    min: parseInt(initialFilters.minPrice) || priceRange.min,
    max: parseInt(initialFilters.maxPrice) || priceRange.max,
  })
  const [sqftSlider, setSqftSlider] = useState({
    min: parseInt(initialFilters.minSqft) || 0,
    max: parseInt(initialFilters.maxSqft) || 5000,
  })

  // Debounce search to avoid too many API calls
  const debouncedFilters = useDebounce(filters, 500)

  const propertyTypes = [
    { id: 'single-family', label: 'Single Family' },
    { id: 'condo', label: 'Condo' },
    { id: 'townhouse', label: 'Townhouse' },
    { id: 'multi-family', label: 'Multi-Family' },
    { id: 'land', label: 'Land' },
    { id: 'commercial', label: 'Commercial' },
  ]

  const sortOptions = [
    { value: 'newest', label: 'Newest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'size-large', label: 'Largest First' },
    { value: 'size-small', label: 'Smallest First' },
  ]

  const handleFilterChange = (field: string, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }))
  }

  const handlePropertyTypeChange = (type: string, checked: boolean) => {
    const currentTypes = filters.propertyType ? filters.propertyType.split(',') : []
    let newTypes: string[]
    
    if (checked) {
      newTypes = [...currentTypes, type]
    } else {
      newTypes = currentTypes.filter(t => t !== type)
    }
    
    setFilters(prev => ({ ...prev, propertyType: newTypes.join(',') }))
  }

  const handlePriceSliderChange = (value: [number, number]) => {
    const [min, max] = value
    setPriceSlider({ min, max })
    setFilters(prev => ({ 
      ...prev, 
      minPrice: min.toString(), 
      maxPrice: max.toString() 
    }))
  }

  const handleSqftSliderChange = (value: [number, number]) => {
    const [min, max] = value
    setSqftSlider({ min, max })
    setFilters(prev => ({ 
      ...prev, 
      minSqft: min.toString(), 
      maxSqft: max.toString() 
    }))
  }

  const clearFilters = () => {
    const clearedFilters = {
      location: '',
      minPrice: '',
      maxPrice: '',
      propertyType: '',
      bedrooms: '',
      bathrooms: '',
      minSqft: '',
      maxSqft: '',
      sort: 'newest',
    }
    setFilters(clearedFilters)
    setPriceSlider({ min: priceRange.min, max: priceRange.max })
    setSqftSlider({ min: 0, max: 5000 })
    router.push('/properties')
  }

  // Update URL when filters change (debounced)
  useEffect(() => {
    const params = new URLSearchParams()
    
    Object.entries(debouncedFilters).forEach(([key, value]) => {
      if (value && value !== 'newest') {
        params.append(key, value)
      }
    })

    const newUrl = params.toString() ? `/properties?${params.toString()}` : '/properties'
    router.push(newUrl, { scroll: false })
  }, [debouncedFilters, router])

  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `$${(price / 1000000).toFixed(1)}M`
    }
    if (price >= 1000) {
      return `$${(price / 1000).toFixed(0)}K`
    }
    return `$${price.toLocaleString()}`
  }

  const formatSqft = (sqft: number) => {
    if (sqft >= 1000) {
      return `${(sqft / 1000).toFixed(1)}K`
    }
    return sqft.toString()
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-lg shadow-sm border p-6 sticky top-4 space-y-6"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-navy-900">Search & Filter</h2>
        <Button
          variant="outline"
          size="sm"
          onClick={clearFilters}
          className="text-xs"
        >
          Clear All
        </Button>
      </div>
      
      {/* Location Search */}
      <div>
        <Label htmlFor="location" className="text-navy-700 font-medium">Location</Label>
        <Input
          id="location"
          type="text"
          placeholder="City, neighborhood, or ZIP"
          value={filters.location}
          onChange={(e) => handleFilterChange('location', e.target.value)}
          className="mt-1"
        />
      </div>

      {/* Price Range Slider */}
      <div>
        <Label className="text-navy-700 font-medium mb-3 block">
          Price Range
        </Label>
        <DualRangeSlider
          min={priceRange.min}
          max={priceRange.max}
          step={25000}
          value={[priceSlider.min, priceSlider.max]}
          onChange={handlePriceSliderChange}
          formatValue={formatPrice}
          className="px-2"
        />
      </div>

      {/* Property Type Checkboxes */}
      <div>
        <Label className="text-navy-700 font-medium mb-3 block">Property Type</Label>
        <div className="space-y-2">
          {propertyTypes.map((type) => {
            const isChecked = filters.propertyType.split(',').includes(type.id)
            return (
              <div key={type.id} className="flex items-center space-x-2">
                <Checkbox
                  id={type.id}
                  checked={isChecked}
                  onCheckedChange={(checked) => handlePropertyTypeChange(type.id, checked as boolean)}
                />
                <Label htmlFor={type.id} className="text-sm text-gray-700 cursor-pointer">
                  {type.label}
                </Label>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bedrooms & Bathrooms */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="bedrooms" className="text-navy-700 font-medium">Bedrooms</Label>
          <select
            id="bedrooms"
            value={filters.bedrooms}
            onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent text-sm"
          >
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
          </select>
        </div>
        
        <div>
          <Label htmlFor="bathrooms" className="text-navy-700 font-medium">Bathrooms</Label>
          <select
            id="bathrooms"
            value={filters.bathrooms}
            onChange={(e) => handleFilterChange('bathrooms', e.target.value)}
            className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent text-sm"
          >
            <option value="">Any</option>
            <option value="1">1+</option>
            <option value="1.5">1.5+</option>
            <option value="2">2+</option>
            <option value="2.5">2.5+</option>
            <option value="3">3+</option>
            <option value="3.5">3.5+</option>
            <option value="4">4+</option>
          </select>
        </div>
      </div>

      {/* City/Neighborhood Dropdown */}
      <div>
        <Label htmlFor="neighborhood" className="text-navy-700 font-medium">Neighborhood</Label>
        <select
          id="neighborhood"
          value={filters.location}
          onChange={(e) => handleFilterChange('location', e.target.value)}
          className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent"
        >
          <option value="">All Areas</option>
          {neighborhoods.map((neighborhood) => (
            <option key={neighborhood.id} value={neighborhood.name}>
              {neighborhood.name}, {neighborhood.city}
            </option>
          ))}
        </select>
      </div>

      {/* Square Footage Range */}
      <div>
        <Label className="text-navy-700 font-medium mb-3 block">
          Square Footage
        </Label>
        <DualRangeSlider
          min={0}
          max={5000}
          step={100}
          value={[sqftSlider.min, sqftSlider.max]}
          onChange={handleSqftSliderChange}
          formatValue={(val) => `${formatSqft(val)} sq ft`}
          className="px-2"
        />
      </div>

      {/* Sort Options */}
      <div>
        <Label htmlFor="sort" className="text-navy-700 font-medium">Sort By</Label>
        <select
          id="sort"
          value={filters.sort}
          onChange={(e) => handleFilterChange('sort', e.target.value)}
          className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-navy-500 focus:border-transparent"
        >
          {sortOptions.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {/* Active Filters */}
      <div className="pt-4 border-t">
        <h3 className="text-sm font-medium text-navy-900 mb-2">Active Filters:</h3>
        <div className="flex flex-wrap gap-2">
          {Object.entries(filters).map(([key, value]) => {
            if (!value || key === 'sort' || (key === 'propertyType' && !value)) return null
            
            let displayValue = value
            if (key === 'minPrice' || key === 'maxPrice') {
              displayValue = formatPrice(parseInt(value))
            } else if (key === 'propertyType') {
              displayValue = value.split(',').map(type => 
                propertyTypes.find(pt => pt.id === type)?.label || type
              ).join(', ')
            } else if (key === 'bedrooms') {
              displayValue = `${value}+ bed`
            } else if (key === 'bathrooms') {
              displayValue = `${value}+ bath`
            } else if (key === 'minSqft' || key === 'maxSqft') {
              displayValue = `${formatSqft(parseInt(value))} sq ft`
            }
            
            return (
              <motion.span
                key={key}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-navy-100 text-navy-800"
              >
                {displayValue}
                <button
                  type="button"
                  onClick={() => handleFilterChange(key, '')}
                  className="ml-1 inline-flex items-center justify-center w-4 h-4 rounded-full text-navy-400 hover:bg-navy-200 hover:text-navy-600"
                >
                  ×
                </button>
              </motion.span>
            )
          })}
        </div>
      </div>

      {/* Quick Preset Filters */}
      <div className="pt-4 border-t">
        <h3 className="text-sm font-medium text-navy-900 mb-3">Quick Filters:</h3>
        <div className="grid grid-cols-1 gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setFilters(prev => ({ ...prev, propertyType: 'single-family', minPrice: '300000', maxPrice: '600000' }))
            }}
            className="justify-start text-xs"
          >
            Family Homes ($300K-$600K)
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setFilters(prev => ({ ...prev, propertyType: 'condo', maxPrice: '500000' }))
            }}
            className="justify-start text-xs"
          >
            Condos Under $500K
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setFilters(prev => ({ ...prev, minPrice: '750000', propertyType: 'single-family' }))
            }}
            className="justify-start text-xs"
          >
            Luxury Homes ($750K+)
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
