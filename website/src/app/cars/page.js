import CarsHero from '@/components/cars/CarsHero';
import FleetShowroom from '@/components/cars/FleetShowroom';
import CarsCta from '@/components/cars/CarsCta';
import HomeBlogSection from '@/components/home/HomeBlogSection';
import { fetchSeoData, buildMetadata } from '@/lib/seoHelper';
import SeoSchema from '@/components/SeoSchema';

const SLUG = '/cars';

export async function generateMetadata() {
  const seo = await fetchSeoData(SLUG);
  return buildMetadata(seo, SLUG);
}

// Fetch available fleet list server-side to generate crawlers schema and remove loading flashes
async function fetchServerFleet() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/cars`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error('Error fetching fleet server-side on Cars Page:', err);
    return [];
  }
}

export default async function CarsPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const categoryParam = resolvedSearchParams?.category || 'Cars';

  // Fetch SEO configuration and live fleet concurrently
  const [seoData, fleet] = await Promise.all([
    fetchSeoData(SLUG),
    fetchServerFleet()
  ]);

  return (
    <>
      {/* Pass fleet details to SeoSchema to build search engine index graphs for each car/bike */}
      <SeoSchema schema={seoData} vehicles={fleet} />
      
      <main className="bg-[#fbfbfa] min-h-screen text-zinc-900">
        
        {/* SECTION 1: Cars Hero Header Banner */}
        <CarsHero />

        {/* SECTION 2: Interactive Filters & Fleet Grid with preloaded data */}
        <FleetShowroom initialVehicles={fleet} initialCategoryProp={categoryParam} />

        {/* SECTION 3: Latest Travel & Rental Guides */}
        <HomeBlogSection />

        {/* SECTION 4: Bottom Call to Action Guidance */}
        <CarsCta />

      </main>
    </>
  );
}
