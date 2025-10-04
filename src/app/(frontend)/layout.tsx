import type { Metadata } from 'next'

import { cn } from '@/utilities/ui'
import { GeistMono } from 'geist/font/mono'
import { GeistSans } from 'geist/font/sans'
import React from 'react'

import { AdminBar } from '@/components/AdminBar'
import { RealEstateFooter } from '@/Footer/RealEstateFooter'
import { RealEstateHeader } from '@/Header/RealEstateHeader'
import { Providers } from '@/providers'
import { InitTheme } from '@/providers/Theme/InitTheme'
import { mergeOpenGraph } from '@/utilities/mergeOpenGraph'
import { draftMode } from 'next/headers'

import './globals.css'
import { getServerSideURL } from '@/utilities/getURL'

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { isEnabled } = await draftMode()

  return (
    <html className={cn(GeistSans.variable, GeistMono.variable)} lang="en" suppressHydrationWarning>
      <head>
        <InitTheme />
        <link href="/favicon.ico" rel="icon" sizes="32x32" />
        <link href="/favicon.svg" rel="icon" type="image/svg+xml" />
      </head>
      <body>
        <Providers>
          <AdminBar
            adminBarProps={{
              preview: isEnabled,
            }}
          />

          <RealEstateHeader />
          {children}
          <RealEstateFooter />
        </Providers>
      </body>
    </html>
  )
}

export const metadata: Metadata = {
  metadataBase: new URL(getServerSideURL()),
  title: {
    template: '%s | Sarah Johnson Real Estate',
    default: 'Sarah Johnson Real Estate | Your Trusted Guide to Downtown Properties',
  },
  description: 'Find your dream home with Sarah Johnson, Downtown\'s trusted real estate expert. Browse properties, get market insights, and experience exceptional service.',
  keywords: 'real estate, Downtown properties, homes for sale, Sarah Johnson, property search, buy home, sell home',
  authors: [{ name: 'Sarah Johnson Real Estate' }],
  openGraph: mergeOpenGraph({
    title: 'Sarah Johnson Real Estate | Your Trusted Guide to Downtown Properties',
    description: 'Find your dream home with Downtown\'s trusted real estate expert.',
    url: '/',
    siteName: 'Sarah Johnson Real Estate',
    images: [
      {
        url: '/media/image-hero1.webp',
        width: 1200,
        height: 630,
        alt: 'Sarah Johnson Real Estate',
      },
    ],
  }),
  twitter: {
    card: 'summary_large_image',
    title: 'Sarah Johnson Real Estate',
    description: 'Your trusted guide to Downtown real estate',
    creator: '@sarahjohnsonre',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}
