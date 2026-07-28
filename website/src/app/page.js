import HeroSection from '@/components/home/HeroSection';
import ServiceCategories from '@/components/home/ServiceCategories';
import WelcomeAbout from '@/components/home/WelcomeAbout';
import CarsCta from '@/components/cars/CarsCta';
import HowItWorks from '@/components/home/HowItWorks';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Testimonials from '@/components/home/Testimonials';
import Faq from '@/components/home/Faq';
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

        {/* Welcome / About Us Block */}
        <WelcomeAbout />
        
        {/* WhyChooseUs section rendering */}
        <WhyChooseUs />
        
        {/* HowItWorks section rendering */}
        <HowItWorks />
        
        {/* Testimonials section rendering */}
        <Testimonials />
        
        {/* Faq section rendering */}
        <Faq />

        {/* New Service Categories Block (Choose Your Ride) */}
        <ServiceCategories />
        
        {/* Call expert CTA */}
        <CarsCta title="Not sure which vehicle to choose? Talk to our expert." />
        
        {/* CallToAction section rendering */}
        <CallToAction />
      </main>
    </>
  );
}
