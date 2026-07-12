'use client';

import ServicesHero from '@/components/services/ServicesHero';
import ServicesList from '@/components/services/ServicesList';
import ServiceGuarantees from '@/components/services/ServiceGuarantees';
import Testimonials from '@/components/home/Testimonials';
import ServicesCta from '@/components/services/ServicesCta';

export default function ServicesPage() {
  return (
    <main className="bg-[#fbfbfa] min-h-screen text-zinc-900">
      
      {/* SECTION 1: Services Hero Banner */}
      <ServicesHero />

      {/* SECTION 2: Core Services Grid */}
      <ServicesList />

      {/* SECTION 3: Service Guarantees (Trust Badges) */}
      <ServiceGuarantees />

      {/* SECTION 4: Customer Testimonials Reviews */}
      <Testimonials />

      {/* SECTION 5: Bottom Custom Package CTA Banner */}
      <ServicesCta />

    </main>
  );
}
