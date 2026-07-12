'use client';

import HeroSection from '@/components/home/HeroSection';
import { useBooking } from '@/context/BookingContext';

export default function Home() {
  // Global context se booking modal open karne ka function liya
  const { openBooking } = useBooking();

  return (
    <main>
      {/* HeroSection ko click handler pass kar rahe hain */}
      <HeroSection onBookClick={openBooking} />
    </main>
  );
}
