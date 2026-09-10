import HeroSection from '@/components/home/HeroSection';
import ServiceCategories from '@/components/home/ServiceCategories';
import PopularServices from '@/components/home/PopularServices';
import WelcomeAbout from '@/components/home/WelcomeAbout';
import TourPackages from '@/components/home/TourPackages';
import CarsCta from '@/components/cars/CarsCta';
import HowItWorks from '@/components/home/HowItWorks';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Testimonials from '@/components/home/Testimonials';
import HomeBlogSection from '@/components/home/HomeBlogSection';
import { fetchSeoData, buildMetadata } from '@/lib/seoHelper';
import SeoSchema from '@/components/SeoSchema';

const SLUG = '/';

export async function generateMetadata() {
  const seo = await fetchSeoData(SLUG);
  return buildMetadata(seo, SLUG);
}

async function fetchTourPackages() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tour-packages`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error('Error fetching tour packages on homepage:', err);
    return [];
  }
}

export default async function Home() {
  // Fetch SEO data and Tour Packages
  const [seoData, tourPackages] = await Promise.all([
    fetchSeoData(SLUG),
    fetchTourPackages()
  ]);

  return (
    <>
      <SeoSchema schema={seoData} />
      <main>
        {/* HeroSection handles booking modal clicks internally */}
        <HeroSection />

        {/* Welcome / About Us Block */}
        <WelcomeAbout />
        
        {/* Popular / Dedicated Occasion Services Block (Airport Taxi & Wedding Cars) */}
        <PopularServices />

        {/* Rajasthan Tour Packages */}
        <TourPackages packages={tourPackages} />

        {/* Service Categories Block (Choose Your Ride) */}
        <ServiceCategories />
        
        {/* WhyChooseUs section rendering */}
        <WhyChooseUs />
        
        {/* HowItWorks section rendering */}
        <HowItWorks />
        
        {/* Testimonials section rendering */}
        <Testimonials />

        {/* Latest Blog Posts Section */}
        <HomeBlogSection />
        
        {/* Call expert CTA */}
        <CarsCta title="Not sure which vehicle to choose? Talk to our expert." />
        
      </main>
    </>
  );
}
