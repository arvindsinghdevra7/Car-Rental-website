'use client';

import HeroSection from '@/components/home/HeroSection';
import FeaturedCars from '@/components/home/FeaturedCars';
import HowItWorks from '@/components/home/HowItWorks';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Testimonials from '@/components/home/Testimonials';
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
      {/* HowItWorks section rendering */}
      <HowItWorks />
      {/* WhyChooseUs section rendering */}
      <WhyChooseUs />
      {/* Testimonials section rendering */}
      <Testimonials />
    </main>
  );
}
