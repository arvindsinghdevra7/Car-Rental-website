import AirportHero from '@/components/airport-taxi/AirportHero';
import AirportWhyChooseUs from '@/components/airport-taxi/AirportWhyChooseUs';
import AirportPricingTable from '@/components/airport-taxi/AirportPricingTable';
import AirportVehicles from '@/components/airport-taxi/AirportVehicles';
import AirportHowItWorks from '@/components/airport-taxi/AirportHowItWorks';
import AirportFaq from '@/components/airport-taxi/AirportFaq';
import { AIRPORT_FAQS } from '@/data/airportFaqs';
import AirportCta from '@/components/airport-taxi/AirportCta';
import Testimonials from '@/components/home/Testimonials';
import HomeBlogSection from '@/components/home/HomeBlogSection';
import { fetchSeoData, buildMetadata } from '@/lib/seoHelper';
import SeoSchema from '@/components/SeoSchema';

const SLUG = '/udaipur-airport-taxi';

export async function generateMetadata() {
  const seo = await fetchSeoData(SLUG);
  return buildMetadata(seo, SLUG);
}

export default async function UdaipurAirportTaxiPage() {
  const seoData = await fetchSeoData(SLUG);

  let siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://parthcarrental.com';
  if (process.env.NODE_ENV === 'production' && siteUrl.includes('localhost')) {
    siteUrl = 'https://parthcarrental.com';
  }
  const pageUrl = `${siteUrl}/udaipur-airport-taxi`;

  // Airport Taxi specific Schema.org JSON-LD
  const airportSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TaxiService',
        '@id': `${pageUrl}/#service`,
        name: 'Udaipur Airport Taxi Service',
        provider: {
          '@type': 'LocalBusiness',
          name: 'Parth Car Rental',
          image: `${siteUrl}/ParthCarRental_logo_v2.png`,
          telephone: '+91 93523 35772',
          email: 'Parthrentalsudaipur@gmail.com',
          address: {
            '@type': 'PostalAddress',
            streetAddress: '6, Chittor Rd, Before Transport Nagar, Adarsh Nagar, Nakoda Nagar',
            addressLocality: 'Udaipur',
            addressRegion: 'Rajasthan',
            postalCode: '313001',
            addressCountry: 'IN'
          },
          priceRange: '₹₹',
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.9',
            reviewCount: '184'
          }
        },
        serviceType: 'Airport Transfer, Cab & Taxi Service',
        areaServed: [
          {
            '@type': 'AdministrativeArea',
            name: 'Maharana Pratap Airport (UDR), Udaipur'
          },
          {
            '@type': 'City',
            name: 'Udaipur'
          },
          {
            '@type': 'AdministrativeArea',
            name: 'Rajasthan'
          }
        ],
        description: 'Premium airport pickup and drop taxi services at Maharana Pratap Airport (UDR), Udaipur with real-time flight tracking, AC cabs, and transparent pricing.'
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}/#faq`,
        mainEntity: AIRPORT_FAQS.map(faq => ({
          '@type': 'Question',
          name: faq.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.a
          }
        }))
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteUrl
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: `${siteUrl}/services`
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Udaipur Airport Taxi',
            item: pageUrl
          }
        ]
      }
    ]
  };

  return (
    <>
      {/* Dynamic SEO schema script */}
      <SeoSchema schema={seoData} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(airportSchema) }}
      />

      <main className="bg-[#fbfbfa] min-h-screen text-zinc-900 overflow-x-hidden w-full">
        
        {/* 1. Hero Section */}
        <AirportHero />

        {/* 2. Why Choose Us Feature Grid */}
        <AirportWhyChooseUs />

        {/* 3. Vehicle Options */}
        <AirportVehicles />

        {/* 4. Fixed Pricing / Destination Table */}
        <AirportPricingTable />

        {/* 5. How It Works (3 Steps) */}
        <AirportHowItWorks />

        {/* 6. Customer Reviews / Testimonials */}
        <Testimonials />

        {/* 7. FAQ Accordion */}
        <AirportFaq />

        {/* 8. Latest Travel & Rental Guides */}
        <HomeBlogSection />

        {/* 9. Bottom Call to Action Banner */}
        <AirportCta />

      </main>
    </>
  );
}
