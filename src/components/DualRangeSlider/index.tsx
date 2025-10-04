'use client'

import React, { useState, useEffect, useRef } from 'react'

interface DualRangeSliderProps {
  min: number
  max: number
  step?: number
  value: [number, number]
  onChange: (value: [number, number]) => void
  formatValue?: (value: number) => string
  className?: string
}

export const DualRangeSlider: React.FC<DualRangeSliderProps> = ({
  min,
  max,
  step = 1,
  value,
  onChange,
  formatValue = (val) => val.toString(),
  className = '',
}) => {
  const [isDragging, setIsDragging] = useState<'min' | 'max' | null>(null)
  const sliderRef = useRef<HTMLDivElement>(null)

  const [minVal, maxVal] = value
  const range = max - min

  const getPercent = (val: number) => ((val - min) / range) * 100

  const handleMouseDown = (type: 'min' | 'max') => (e: React.MouseEvent) => {
    e.preventDefault()
    setIsDragging(type)
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !sliderRef.current) return

    const rect = sliderRef.current.getBoundingClientRect()
    const percent = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100))
    const newValue = Math.round((percent / 100) * range + min)

    if (isDragging === 'min') {
      const newMin = Math.min(newValue, maxVal - step)
      onChange([Math.max(min, newMin), maxVal])
    } else {
      const newMax = Math.max(newValue, minVal + step)
      onChange([minVal, Math.min(max, newMax)])
    }
  }

  const handleMouseUp = () => {
    setIsDragging(null)
  }

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove)
      document.addEventListener('mouseup', handleMouseUp)
      return () => {
        document.removeEventListener('mousemove', handleMouseMove)
        document.removeEventListener('mouseup', handleMouseUp)
      }
    }
  }, [isDragging, minVal, maxVal, min, max, range, step])

  const minPercent = getPercent(minVal)
  const maxPercent = getPercent(maxVal)

  return (
    <div className={`relative ${className}`}>
      {/* Track */}
      <div
        ref={sliderRef}
        className="relative h-2 bg-gray-200 rounded-lg cursor-pointer"
      >
        {/* Active Range */}
        <div
          className="absolute h-2 bg-navy-500 rounded-lg"
          style={{
            left: `${minPercent}%`,
            width: `${maxPercent - minPercent}%`,
          }}
        />

        {/* Min Thumb */}
        <div
          className="absolute w-5 h-5 bg-white border-2 border-navy-500 rounded-full cursor-pointer transform -translate-x-1/2 -translate-y-1/2 top-1/2 hover:border-navy-600 transition-colors shadow-md"
          style={{ left: `${minPercent}%` }}
          onMouseDown={handleMouseDown('min')}
        />

        {/* Max Thumb */}
        <div
          className="absolute w-5 h-5 bg-white border-2 border-navy-500 rounded-full cursor-pointer transform -translate-x-1/2 -translate-y-1/2 top-1/2 hover:border-navy-600 transition-colors shadow-md"
          style={{ left: `${maxPercent}%` }}
          onMouseDown={handleMouseDown('max')}
        />
      </div>

      {/* Value Labels */}
      <div className="flex justify-between text-xs text-gray-500 mt-2">
        <span>{formatValue(min)}</span>
        <span>{formatValue(max)}</span>
      </div>

      {/* Current Values */}
      <div className="text-center mt-2 text-sm font-medium text-navy-700">
        {formatValue(minVal)} - {formatValue(maxVal)}
      </div>
    </div>
  )
}
