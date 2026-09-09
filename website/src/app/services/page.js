import ServicesHero from '@/components/services/ServicesHero';
import ServicesList from '@/components/services/ServicesList';
import ServiceGuarantees from '@/components/services/ServiceGuarantees';
import Testimonials from '@/components/home/Testimonials';
import Faq from '@/components/home/Faq';
import ServicesCta from '@/components/services/ServicesCta';
import { fetchSeoData, buildMetadata } from '@/lib/seoHelper';
import SeoSchema from '@/components/SeoSchema';

const SLUG = '/services';

export async function generateMetadata() {
  const seo = await fetchSeoData(SLUG);
  return buildMetadata(seo, SLUG);
}

export default async function ServicesPage() {
  const seoData = await fetchSeoData(SLUG);

  return (
    <>
      <SeoSchema schema={seoData} />
      <main className="bg-[#fbfbfa] min-h-screen text-zinc-900">
        
        {/* SECTION 1: Services Hero Banner */}
        <ServicesHero />

        {/* SECTION 2: Core Services Grid */}
        <ServicesList />

        {/* SECTION 3: Service Guarantees (Trust Badges) */}
        <ServiceGuarantees />

        {/* SECTION 4: Customer Testimonials Reviews */}
        <Testimonials />

        {/* SECTION 5: Frequently Asked Questions */}
        <Faq />

        {/* SECTION 6: Bottom Custom Package CTA Banner */}
        <ServicesCta />

      </main>
    </>
  );
}
