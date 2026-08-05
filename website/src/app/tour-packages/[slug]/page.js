import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import InquiryForm from '@/components/tours/InquiryForm';

import { buildMetadata, fetchSeoData } from '@/lib/seoHelper';
import SeoSchema from '@/components/SeoSchema';

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const pathSlug = `/tour-packages/${resolvedParams.slug}`;
  
  // Try fetching custom SEO from Admin Panel
  const customSeo = await fetchSeoData(pathSlug);
  if (customSeo) return buildMetadata(customSeo, pathSlug);

  // Fallback to basic canonical URL if not defined in Admin Panel
  return buildMetadata(null, pathSlug);
}

export default async function TourPackageDetailsPage({ params }) {
  const resolvedParams = await params;
  
  let pkg = null;
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tour-packages/${resolvedParams.slug}`, { cache: 'no-store' });
    if (res.ok) {
      pkg = await res.json();
    }
  } catch (err) {
    console.error('Error fetching tour package:', err);
  }

  if (!pkg) {
    notFound();
  }

  return (
    <>
      <SeoSchema seoData={await fetchSeoData(`/tour-packages/${resolvedParams.slug}`)} fallbackSchema={null} />
      {/* Hero Banner */}
      <div className="relative h-[40vh] sm:h-[50vh] lg:h-[60vh] w-full bg-zinc-900">
        <Image
          src={pkg.heroImage}
          alt={pkg.title}
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/40 to-transparent" />
        
        <div className="absolute bottom-0 left-0 w-full p-5 sm:p-12 max-w-7xl mx-auto flex flex-col justify-end h-full">
          <Link href="/tour-packages" className="text-red-500 hover:text-red-400 font-bold tracking-wider uppercase text-xs sm:text-sm mb-3 sm:mb-4 flex items-center gap-2">
            <span>&larr;</span> Back to Tour Packages
          </Link>
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-white leading-tight mb-2 sm:mb-4">
            {pkg.title}
          </h1>
        </div>
      </div>

      <main className="bg-[#fbfbfa] min-h-screen py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left Column: Content & Places */}
          <div className="w-full lg:w-2/3">
            <div className="mb-10 sm:mb-16">
              <p className="text-zinc-700 text-base sm:text-lg md:text-xl font-medium leading-relaxed">
                {pkg.shortDescription}
              </p>
            </div>

            <h2 className="text-3xl font-black text-zinc-900 mb-8 flex items-center gap-3">
              <span className="w-1.5 h-6 bg-red-600 rounded-full inline-block"></span>
              Places to Visit
            </h2>

            {/* Places Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 sm:gap-x-8 gap-y-10 sm:gap-y-12">
              {pkg.places.map((place, idx) => (
                <div key={idx} className="flex flex-col bg-white sm:bg-transparent rounded-xl sm:rounded-none overflow-hidden sm:overflow-visible shadow-sm sm:shadow-none border border-zinc-100 sm:border-none">
                  {/* Image */}
                  <div className="relative w-full mb-4 sm:mb-6 overflow-hidden sm:rounded-lg bg-zinc-50">
                    <Image
                      src={place.image}
                      alt={place.title}
                      width={0}
                      height={0}
                      sizes="100vw"
                      style={{ width: '100%', height: 'auto', maxHeight: '450px' }}
                      className="object-contain hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Content */}
                  <div className="p-5 sm:p-0">
                    <h3 className="text-xl sm:text-2xl font-black text-zinc-900 mb-2 sm:mb-4">
                      {place.title}
                    </h3>
                    <p className="text-zinc-600 leading-relaxed text-sm">
                      {place.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Sticky Inquiry Form */}
          <div className="w-full lg:w-1/3">
            <InquiryForm tourTitle={pkg.title} />
          </div>
        </div>

      </div>
    </main>
    </>
  );
}
