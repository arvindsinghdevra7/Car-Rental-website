import HeroSection from '@/components/home/HeroSection';
import FeaturedCars from '@/components/home/FeaturedCars';
import FeaturedBikes from '@/components/home/FeaturedBikes';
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
  const seoData = await fetchSeoData(SLUG);

  return (
    <>
      <SeoSchema schema={seoData} />
      <main>
        {/* HeroSection handles booking modal clicks internally now */}
        <HeroSection />
        {/* FeaturedCars section rendering */}
        <FeaturedCars />
        {/* Call support CTA underneath Featured Cars */}
        <CarsCta title="Not sure which car to choose?" />
        {/* FeaturedBikes section rendering */}
        <FeaturedBikes />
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
        {/* CallToAction section rendering */}
        <CallToAction />
      </main>
    </>
  );
}
