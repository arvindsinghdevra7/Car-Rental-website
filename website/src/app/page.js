import HeroSection from '@/components/home/HeroSection';
import ServiceCategories from '@/components/home/ServiceCategories';
import WelcomeAbout from '@/components/home/WelcomeAbout';
import TourPackages from '@/components/home/TourPackages';
import CarsCta from '@/components/cars/CarsCta';
import HowItWorks from '@/components/home/HowItWorks';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Testimonials from '@/components/home/Testimonials';
import Faq from '@/components/home/Faq';
import { fetchSeoData, buildMetadata } from '@/lib/seoHelper';
import SeoSchema from '@/components/SeoSchema';

const SLUG = '/';

export async function generateMetadata() {
  const seo = await fetchSeoData(SLUG);
  return buildMetadata(seo, SLUG);
}

async function fetchTours() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tours`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error('Error fetching tours on homepage:', err);
    return [];
  }
}

export default async function Home() {
  // Fetch SEO data and Tours
  const [seoData, tours] = await Promise.all([
    fetchSeoData(SLUG),
    fetchTours()
  ]);

  return (
    <>
      <SeoSchema schema={seoData} />
      <main>
        {/* HeroSection handles booking modal clicks internally */}
        <HeroSection />

        {/* Welcome / About Us Block */}
        <WelcomeAbout />
        
        {/* Day Trips & Tour Packages */}
        <TourPackages tours={tours} />

        {/* Service Categories Block (Choose Your Ride) */}
        <ServiceCategories />
        
        {/* WhyChooseUs section rendering */}
        <WhyChooseUs />
        
        {/* HowItWorks section rendering */}
        <HowItWorks />
        
        {/* Testimonials section rendering */}
        <Testimonials />
        
        {/* Faq section rendering */}
        <Faq />
        
        {/* Call expert CTA */}
        <CarsCta title="Not sure which vehicle to choose? Talk to our expert." />
        
      </main>
    </>
  );
}
