import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import configPromise from '@payload-config'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const {
      name,
      email,
      phone,
      message,
      leadType = 'general-inquiry',
      propertyOfInterest,
      source = 'website-contact',
      priceRange,
      bedrooms,
      bathrooms,
      propertyType,
      neighborhoods,
      timeline,
    } = body

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json(
        { error: 'Name and email are required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address' },
        { status: 400 }
      )
    }

    const payload = await getPayload({ config: configPromise })

    // Create lead record
    const lead = await payload.create({
      collection: 'leads',
      data: {
        name,
        email,
        phone: phone || undefined,
        message: message || undefined,
        leadType,
        propertyOfInterest: propertyOfInterest || undefined,
        source,
        status: 'new',
        priority: 'medium',
        priceRange: priceRange ? {
          min: priceRange.min || undefined,
          max: priceRange.max || undefined,
        } : undefined,
        bedrooms: bedrooms || undefined,
        bathrooms: bathrooms || undefined,
        propertyType: propertyType || undefined,
        neighborhoods: neighborhoods || undefined,
        timeline: timeline || undefined,
        createdAt: new Date().toISOString(),
      },
    })

    // Here you could add email notification logic
    // For example, send email to agent or add to CRM

    return NextResponse.json(
      { 
        success: true, 
        message: 'Your inquiry has been submitted successfully',
        leadId: lead.id,
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Error creating lead:', error)
    
    return NextResponse.json(
      { 
        error: 'There was an error processing your request. Please try again.',
        details: process.env.NODE_ENV === 'development' ? error : undefined,
      },
      { status: 500 }
    )
  }
}
