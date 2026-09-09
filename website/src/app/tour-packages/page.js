import Image from 'next/image';
import Link from 'next/link';
import { fetchSeoData, buildMetadata } from '@/lib/seoHelper';
import SeoSchema from '@/components/SeoSchema';

const SLUG = '/tour-packages';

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
    console.error('Error fetching tour packages:', err);
    return [];
  }
}

export default async function TourPackagesPage() {
  const tourPackagesData = await fetchTourPackages();
  return (
    <>
      <SeoSchema seoData={await fetchSeoData(SLUG)} fallbackSchema={null} />
      {/* Hero Banner */}
      <div className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] w-full bg-zinc-900">
        <Image
          src="/tour_packages_hero.png"
          alt="Rajasthan Tour Packages"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-5 sm:p-12 max-w-7xl mx-auto flex flex-col justify-end h-full">
          <span className="text-red-500 font-bold tracking-wider uppercase text-xs sm:text-sm mb-2 block">
            Explore Rajasthan
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-white leading-tight mb-3 sm:mb-4">
            Premium Tour Packages
          </h1>
          <p className="text-zinc-200 max-w-2xl text-xs sm:text-lg font-medium">
            Find the best places to visit in Rajasthan, specifically around Udaipur, with our premium tour packages and luxury car rentals.
          </p>
        </div>
      </div>

      <main className="bg-[#fbfbfa] min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {tourPackagesData.map((pkg) => (
            <div key={pkg._id || pkg.slug} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col border border-zinc-100">
              <div className="relative w-full group overflow-hidden bg-zinc-50 border-b border-zinc-100">
                <Image
                  src={pkg.heroImage}
                  alt={pkg.title}
                  width={0}
                  height={0}
                  sizes="100vw"
                  style={{ width: '100%', height: 'auto', maxHeight: '350px' }}
                  className="object-contain group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold text-zinc-900 mb-2 uppercase text-center group-hover:text-red-600 transition-colors">
                  {pkg.title}
                </h3>
                <p className="text-zinc-600 text-sm text-center mb-6 flex-grow line-clamp-3">
                  {pkg.shortDescription}
                </p>
                <Link
                  href={`/tour-packages/${pkg.slug}`}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded transition-colors text-center uppercase tracking-wider text-sm"
                >
                  Click Here
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
    </>
  );
}
