import HeroSection from '@/components/home/HeroSection';
import FeaturedCars from '@/components/home/FeaturedCars';
import FeaturedBikes from '@/components/home/FeaturedBikes';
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

// Fetch live fleet server-side to prevent loading flashes and boost crawls
async function fetchServerFleet() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cars`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error('Error fetching fleet server-side on Home Page:', err);
    return [];
  }
}

export default async function Home() {
  // Fetch SEO and fleet concurrently
  const [seoData, fleet] = await Promise.all([
    fetchSeoData(SLUG),
    fetchServerFleet()
  ]);

  // Filter available cars and bikes for homepage features
  const availableCars = fleet.filter(c => c.category !== 'Bike' && c.isAvailable).slice(0, 4);
  const availableBikes = fleet.filter(c => c.category === 'Bike' && c.isAvailable).slice(0, 4);

  return (
    <>
      <SeoSchema schema={seoData} />
      <main>
        {/* HeroSection handles booking modal clicks internally */}
        <HeroSection />
        
        {/* FeaturedCars section rendering with preloaded SSR data */}
        <FeaturedCars initialCars={availableCars} />
        
        {/* Call support CTA underneath Featured Cars */}
        <CarsCta title="Not sure which car to choose?" />
        
        {/* FeaturedBikes section rendering with preloaded SSR data */}
        <FeaturedBikes initialBikes={availableBikes} />
        
        {/* Call support CTA underneath Featured Bikes */}
        <CarsCta title="Not sure which bike to choose?" />
        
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
