import HeroSection from '@/components/home/HeroSection';
import ServiceCategories from '@/components/home/ServiceCategories';
import CarsCta from '@/components/cars/CarsCta';
import HowItWorks from '@/components/home/HowItWorks';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Testimonials from '@/components/home/Testimonials';
import Faq from '@/components/home/Faq';
import LocationSection from '@/components/home/LocationSection';
import CallToAction from '@/components/home/CallToAction';
import { fetchSeoData, buildMetadata } from '@/lib/seoHelper';
import SeoSchema from '@/components/SeoSchema';

const SLUG = '/';

export async function generateMetadata() {
  const seo = await fetchSeoData(SLUG);
  return buildMetadata(seo, SLUG);
}

export default async function Home() {
  // Fetch SEO data
  const seoData = await fetchSeoData(SLUG);

  return (
    <>
      <SeoSchema schema={seoData} />
      <main>
        {/* HeroSection handles booking modal clicks internally */}
        <HeroSection />

        {/* New Service Categories Block */}
        <ServiceCategories />
        
        {/* Call expert CTA */}
        <CarsCta title="Not sure which vehicle to choose? Talk to our expert." />
        
        {/* HowItWorks section rendering */}
        <HowItWorks />
        
        {/* WhyChooseUs section rendering */}
        <WhyChooseUs />
        
        {/* Testimonials section rendering */}
        <Testimonials />
        
        {/* Faq section rendering */}
        <Faq />
        
        {/* Location Section Map rendering */}
        <LocationSection />
        
        {/* CallToAction section rendering */}
        <CallToAction />
      </main>
    </>
  );
}
