import WeddingHero from '@/components/wedding-car-rental/WeddingHero';
import WeddingOffers from '@/components/wedding-car-rental/WeddingOffers';
import WeddingFleet from '@/components/wedding-car-rental/WeddingFleet';
import WeddingHowItWorks from '@/components/wedding-car-rental/WeddingHowItWorks';
import WeddingTestimonials from '@/components/wedding-car-rental/WeddingTestimonials';
import WeddingFaq from '@/components/wedding-car-rental/WeddingFaq';
import { WEDDING_FAQS } from '@/data/weddingFaqs';
import WeddingCta from '@/components/wedding-car-rental/WeddingCta';
import HomeBlogSection from '@/components/home/HomeBlogSection';
import { fetchSeoData, buildMetadata } from '@/lib/seoHelper';
import SeoSchema from '@/components/SeoSchema';

const SLUG = '/wedding-car-rental-udaipur';

export async function generateMetadata() {
  const seo = await fetchSeoData(SLUG);
  return buildMetadata(seo, SLUG);
}

export default async function WeddingCarRentalPage() {
  const seoData = await fetchSeoData(SLUG);

  let siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://parthcarrental.com';
  if (process.env.NODE_ENV === 'production' && siteUrl.includes('localhost')) {
    siteUrl = 'https://parthcarrental.com';
  }
  const pageUrl = `${siteUrl}/wedding-car-rental-udaipur`;

  // Wedding Car Rental specific Schema.org JSON-LD
  const weddingSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${pageUrl}/#service`,
        name: 'Wedding & Event Car Rental Udaipur',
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
          priceRange: '₹₹₹',
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.9',
            reviewCount: '184'
          }
        },
        serviceType: 'Wedding Car Rental, Baraat Cars & Guest Fleet Logistics',
        areaServed: [
          {
            '@type': 'City',
            name: 'Udaipur'
          },
          {
            '@type': 'AdministrativeArea',
            name: 'Rajasthan'
          }
        ],
        description: 'Luxury wedding car rental services in Udaipur featuring decorated Mahindra Thar for Baraat, Toyota Fortuner, and large guest fleet coordination for destination weddings.'
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}/#faq`,
        mainEntity: WEDDING_FAQS.map(faq => ({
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
            name: 'Wedding Car Rental Udaipur',
            item: pageUrl
          }
        ]
      }
    ]
  };

  return (
    <>
      {/* Dynamic SEO schema */}
      <SeoSchema schema={seoData} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(weddingSchema) }}
      />

      <main className="bg-[#fbfbfa] min-h-screen text-zinc-900 overflow-x-hidden w-full">
        
        {/* 1. Hero Section */}
        <WeddingHero />

        {/* 2. What We Offer Grid */}
        <WeddingOffers />

        {/* 3. Curated Wedding Fleet */}
        <WeddingFleet />


        {/* 5. How It Works (4 Steps) */}
        <WeddingHowItWorks />

        {/* 6. Wedding Client Testimonials */}
        <WeddingTestimonials />

        {/* 7. FAQ Accordion */}
        <WeddingFaq />

        {/* 8. Latest Travel & Rental Guides */}
        <HomeBlogSection />

        {/* 9. Bottom Call to Action Banner */}
        <WeddingCta />

      </main>
    </>
  );
}
