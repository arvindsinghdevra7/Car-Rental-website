'use client';

import CarsHero from '@/components/cars/CarsHero';
import FleetShowroom from '@/components/cars/FleetShowroom';
import CarsCta from '@/components/cars/CarsCta';

export default function CarsPage() {
  return (
    <main className="bg-[#fbfbfa] min-h-screen text-zinc-900">
      
      {/* SECTION 1: Cars Hero Header Banner */}
      <CarsHero />

      {/* SECTION 2: Interactive Filters & Fleet Grid */}
      <FleetShowroom />

      {/* SECTION 3: Bottom Call to Action Guidance */}
      <CarsCta />

    </main>
  );
}
