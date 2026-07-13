import CarsHero from '@/components/cars/CarsHero';
import FleetShowroom from '@/components/cars/FleetShowroom';
import CarsCta from '@/components/cars/CarsCta';
import { fetchSeoData, buildMetadata } from '@/lib/seoHelper';
import SeoSchema from '@/components/SeoSchema';

const SLUG = '/cars';

export async function generateMetadata() {
  const seo = await fetchSeoData(SLUG);
  return buildMetadata(seo, SLUG);
}

export default async function CarsPage() {
  const seoData = await fetchSeoData(SLUG);

  return (
    <>
      <SeoSchema schema={seoData} />
      <main className="bg-[#fbfbfa] min-h-screen text-zinc-900">
        
        {/* SECTION 1: Cars Hero Header Banner */}
        <CarsHero />

        {/* SECTION 2: Interactive Filters & Fleet Grid */}
        <FleetShowroom />

        {/* SECTION 3: Bottom Call to Action Guidance */}
        <CarsCta />

      </main>
    </>
  );
}
