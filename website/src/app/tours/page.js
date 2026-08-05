import { fetchSeoData, buildMetadata } from '@/lib/seoHelper';
import SeoSchema from '@/components/SeoSchema';
import Image from 'next/image';
import Link from 'next/link';
import { FaClock, FaArrowRight, FaMapMarkerAlt } from 'react-icons/fa';
import InquiryForm from '@/components/tours/InquiryForm';
import CarsCta from '@/components/cars/CarsCta';

const SLUG = '/tours';

export async function generateMetadata() {
  const seo = await fetchSeoData(SLUG);
  return buildMetadata(seo, SLUG);
}

async function fetchTours() {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tours`, { cache: 'no-store' });
    if (!res.ok) return [];
    return await res.json();
  } catch (err) {
    console.error('Error fetching tours:', err);
    return [];
  }
}

export default async function ToursPage() {
  const [seoData, tours] = await Promise.all([
    fetchSeoData(SLUG),
    fetchTours()
  ]);

  return (
    <>
      <SeoSchema schema={seoData} />
      <main className="bg-[#fbfbfa] min-h-screen text-zinc-900">
        
        {/* Hero Banner */}
        <div className="relative h-[50vh] sm:h-[60vh] lg:h-[70vh] w-full bg-zinc-900">
          <Image
            src="/blog-road-trip.webp"
            alt="Rajasthan Tours"
            fill
            className="object-cover opacity-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
          
          <div className="absolute bottom-0 left-0 w-full p-6 sm:p-12 max-w-7xl mx-auto">
            <span className="text-red-500 font-bold tracking-wider uppercase text-xs sm:text-sm mb-2 block flex items-center gap-2">
              <FaMapMarkerAlt /> Explore Rajasthan
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-4">
              Day Trips & Excursions
            </h1>
            <p className="text-zinc-300 max-w-2xl text-sm sm:text-base font-medium">
              Browse our curated one-day trips from Udaipur to discover breathtaking historical palaces, major forts, temples, and scenic lakes.
            </p>
          </div>
        </div>

        {/* Content Section with Sidebar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            
            {/* Left: Tours Grid */}
            <div className="w-full lg:w-2/3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {tours.length === 0 ? (
                  <div className="col-span-full py-10 text-center text-zinc-500">
                    No tours available at the moment.
                  </div>
                ) : tours.map((tour, index) => (
                  <div key={tour._id || tour.slug} className="block">
                    <Link
                      href={`/tours/${tour.slug}`}
                      className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-zinc-200 shadow-sm hover:shadow-xl transition-all duration-300"
                    >
                      {/* Image Container */}
                      <div className="relative w-full overflow-hidden shrink-0 bg-zinc-50 border-b border-zinc-100">
                        <Image
                          src={tour.image}
                          alt={tour.title}
                          width={0}
                          height={0}
                          sizes="100vw"
                          style={{ width: '100%', height: 'auto', maxHeight: '350px' }}
                          priority={index < 2}
                          className="object-contain group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                        <div className="absolute bottom-4 left-4 right-4 text-white">
                          <h3 className="text-xl sm:text-2xl font-black leading-tight drop-shadow-md">
                            {tour.title}
                          </h3>
                        </div>
                      </div>

                      {/* Content Box */}
                      <div className="p-5 flex flex-col flex-grow">
                        <p className="text-zinc-600 text-sm line-clamp-3 mb-6 flex-grow">
                          {tour.shortDescription}
                        </p>
                        
                        <div className="mt-auto">
                          <div className="flex justify-center items-center gap-2 w-full bg-zinc-100 hover:bg-red-600 text-zinc-900 hover:text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 shadow-sm text-sm group/btn">
                            View Details
                            <FaArrowRight className="group-hover/btn:translate-x-1 transition-transform text-xs" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Sticky Inquiry Form */}
            <div className="w-full lg:w-1/3">
              <InquiryForm tourTitle="Custom/General Tour" />
            </div>

          </div>
        </div>
        
        {/* Call Expert CTA */}
        <div className="pb-12">
          <CarsCta 
            title="Confused about which day tour to pick?"
            subtitle="Call our local Udaipur expert for free guidance and custom itineraries."
          />
        </div>
        
      </main>
    </>
  );
}
