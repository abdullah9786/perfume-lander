import type { Metadata } from 'next'
import { Poppins, Inter } from 'next/font/google'
import './globals.css'

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://your-domain.com'),
  title: {
    default: 'Premium Perfume Oils | B2B Wholesale Fragrance Supplier',
    template: '%s | Luxe Essence',
  },
  description: 'Leading B2B supplier of premium perfume oils and fragrance concentrates. Wholesale pricing, custom formulations, and private label solutions for perfume manufacturers, retailers, and distributors worldwide.',
  keywords: [
    'perfume oil wholesale',
    'B2B fragrance supplier',
    'bulk perfume oil',
    'fragrance concentrates',
    'private label perfume',
    'attar wholesale',
    'essential oil supplier',
    'perfume manufacturer',
    'wholesale fragrances',
    'bulk fragrance oils',
  ],
  authors: [{ name: 'Luxe Essence' }],
  creator: 'Luxe Essence',
  publisher: 'Luxe Essence',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://your-domain.com',
    siteName: 'Luxe Essence - Premium Perfume Oils',
    title: 'Premium Perfume Oils | B2B Wholesale Fragrance Supplier',
    description: 'Leading B2B supplier of premium perfume oils and fragrance concentrates. Wholesale pricing, custom formulations, and private label solutions.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Luxe Essence - Premium Perfume Oils',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Premium Perfume Oils | B2B Wholesale Fragrance Supplier',
    description: 'Leading B2B supplier of premium perfume oils and fragrance concentrates.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://your-domain.com',
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#1a1a1a" />
      </head>
      <body>{children}</body>
    </html>
  )
}

