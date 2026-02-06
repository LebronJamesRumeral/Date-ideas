import React from "react"
import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { PwaRegister } from '@/components/pwa-register'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Date Ideas for Couples',
  description: 'Discover simple, meaningful date ideas for couples. Roll for a random activity, budget level, and conversation starter.',
  generator: 'v0.app',
  manifest: '/manifest.webmanifest',
  themeColor: '#d16347',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Date Ideas',
  },
  openGraph: {
    type: 'website',
    title: 'Date Ideas for Couples',
    description: 'Discover simple, meaningful date ideas for couples. Roll for a random activity, budget level, and conversation starter.',
    images: ['/og-image.svg'],
    siteName: 'Date Ideas',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Date Ideas for Couples',
    description: 'Discover simple, meaningful date ideas for couples. Roll for a random activity, budget level, and conversation starter.',
    images: ['/og-image.svg'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <PwaRegister />
        <Analytics />
      </body>
    </html>
  )
}
