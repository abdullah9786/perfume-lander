import { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import About from '@/components/About'
import Products from '@/components/Products'
import Stats from '@/components/Stats'
import WhyUs from '@/components/WhyUs'
import LeadForm from '@/components/LeadForm'
import Footer from '@/components/Footer'

// Force dynamic rendering to ensure SSR
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Premium Perfume Oils | B2B Wholesale Fragrance Supplier | Luxe Essence',
  description: 'Leading B2B supplier of premium perfume oils and fragrance concentrates. Wholesale pricing starting from $15/kg, custom formulations, and private label solutions for perfume manufacturers, retailers, and distributors worldwide. Request a free sample today.',
  keywords: [
    'perfume oil wholesale',
    'B2B fragrance supplier',
    'bulk perfume oil',
    'fragrance concentrates wholesale',
    'private label perfume',
    'attar wholesale supplier',
    'essential oil B2B',
    'perfume manufacturer supplier',
    'wholesale fragrances India',
    'bulk fragrance oils supplier',
    'oud oil wholesale',
    'rose oil supplier',
    'musk perfume oil',
  ],
}

// Structured data for SEO (JSON-LD)
const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Luxe Essence',
  description: 'Premium B2B perfume oil and fragrance concentrate supplier',
  url: 'https://your-domain.com',
  logo: 'https://your-domain.com/logo.png',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+91-XXXXXXXXXX',
    contactType: 'sales',
    areaServed: 'Worldwide',
    availableLanguage: ['English', 'Hindi', 'Arabic'],
  },
  sameAs: [
    'https://www.linkedin.com/company/luxe-essence',
    'https://www.instagram.com/luxeessence',
  ],
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'USD',
    lowPrice: '15',
    highPrice: '500',
    offerCount: '200+',
    itemOffered: {
      '@type': 'Product',
      name: 'Premium Perfume Oils',
      category: 'Fragrance Concentrates',
    },
  },
}

const productStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      item: {
        '@type': 'Product',
        name: 'Oud Collection',
        description: 'Premium Arabian oud oils for luxury perfumery',
        category: 'Fragrance Oils',
      },
    },
    {
      '@type': 'ListItem',
      position: 2,
      item: {
        '@type': 'Product',
        name: 'Floral Essences',
        description: 'Rose, jasmine, and exotic floral concentrates',
        category: 'Fragrance Oils',
      },
    },
    {
      '@type': 'ListItem',
      position: 3,
      item: {
        '@type': 'Product',
        name: 'Oriental Blends',
        description: 'Complex oriental fragrance compositions',
        category: 'Fragrance Oils',
      },
    },
    {
      '@type': 'ListItem',
      position: 4,
      item: {
        '@type': 'Product',
        name: 'Fresh & Citrus',
        description: 'Light, refreshing citrus and aquatic oils',
        category: 'Fragrance Oils',
      },
    },
  ],
}

export default function Home() {
  return (
    <>
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productStructuredData) }}
      />
      
      <main>
        <Navigation />
        
        <article>
          {/* Hero with Lead Form - Primary CTA at top */}
          <Hero />
          
          <section aria-label="Company Statistics">
            <Stats />
          </section>
          
          <section id="about" aria-labelledby="about-heading">
            <About />
          </section>
          
          <section id="products" aria-labelledby="products-heading">
            <Products />
          </section>
          
          <section id="why-us" aria-labelledby="why-us-heading">
            <WhyUs />
          </section>
          
          {/* Secondary Lead Form at bottom */}
          <section id="contact" aria-labelledby="contact-heading">
            <LeadForm />
          </section>
        </article>
        
        <Footer />
      </main>
    </>
  )
}
