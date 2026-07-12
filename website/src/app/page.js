'use client';

import HeroSection from '@/components/home/HeroSection';
import FeaturedCars from '@/components/home/FeaturedCars';
import FeaturedBikes from '@/components/home/FeaturedBikes';
import CarsCta from '@/components/cars/CarsCta';
import HowItWorks from '@/components/home/HowItWorks';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Testimonials from '@/components/home/Testimonials';
import Faq from '@/components/home/Faq';
import CallToAction from '@/components/home/CallToAction';
import { useBooking } from '@/context/BookingContext';

export default function Home() {
  // Global context se booking modal open karne ka function liya
  const { openBooking } = useBooking();

  return (
    <main>
      {/* HeroSection ko click handler pass kar rahe hain */}
      <HeroSection onBookClick={openBooking} />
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
  );
}
