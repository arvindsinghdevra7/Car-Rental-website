import { notFound } from 'next/navigation';
import Image from 'next/image';
import { FaClock, FaCheckCircle, FaMapMarkerAlt } from 'react-icons/fa';
import InquiryForm from '@/components/tours/InquiryForm';
import CarsCta from '@/components/cars/CarsCta';
import { buildMetadata, fetchSeoData } from '@/lib/seoHelper';
import SeoSchema from '@/components/SeoSchema';

async function fetchTour(slug) {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/tours/${slug}`, { cache: 'no-store' });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error(`Error fetching tour ${slug}:`, err);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tourPath = `/tours/${slug}`;
  
  // 1. Try fetching custom SEO from the SEO Manager
  const customSeo = await fetchSeoData(tourPath);
  if (customSeo) {
    return buildMetadata(customSeo, tourPath);
  }

  // 2. Fallback to Empty SEO if not defined in Admin Panel
  const emptySeo = {
    metaTitle: 'Parth Car Rental Udaipur',
    metaDescription: 'Book your tour with Parth Car Rental Udaipur.',
    keywords: 'udaipur, car rental, tours'
  };

  return buildMetadata(emptySeo, tourPath);
}

export default async function TourDetailsPage({ params }) {
  const { slug } = await params;
  const tour = await fetchTour(slug);

  if (!tour) {
    notFound();
  }

  // Check if custom SEO exists for SeoSchema
  const customSeo = await fetchSeoData(`/tours/${slug}`);

  const seoData = customSeo || {
    metaTitle: 'Parth Car Rental Udaipur',
    metaDescription: 'Book your tour with Parth Car Rental Udaipur.',
    structuredData: null
  };

  return (
    <>
      <SeoSchema schema={seoData} />
      <main className="bg-[#fbfbfa] min-h-screen">
        
        {/* Hero Banner */}
        <div className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] w-full bg-zinc-900">
          <Image
            src={tour.image}
            alt={tour.title}
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
          
          <div className="absolute bottom-0 left-0 w-full p-6 sm:p-12 max-w-7xl mx-auto">
            <span className="text-red-500 font-bold tracking-wider uppercase text-xs sm:text-sm mb-2 block flex items-center gap-2">
              <FaMapMarkerAlt /> Rajasthan Tours
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white leading-tight mb-4">
              {tour.title}
            </h1>
            <div className="flex items-center gap-4 text-zinc-300 font-medium">
              <span className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
                <FaClock className="text-red-500" />
                {tour.duration}
              </span>
              <span className="bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
                Starting from <strong className="text-white ml-1">{tour.price}</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            
            {/* Left Column: Tour Details */}
            <div className="w-full lg:w-2/3">
              
              {/* Overview */}
              <div className="mb-12">
                <h2 className="text-3xl font-black text-zinc-900 mb-6 flex items-center gap-3">
                  <span className="w-1.5 h-6 bg-red-600 rounded-full inline-block"></span>
                  Tour Overview
                </h2>
                <p className="text-zinc-600 leading-relaxed text-lg">
                  {tour.overview}
                </p>
              </div>

              {/* Highlights */}
              <div className="mb-12 bg-white rounded-3xl p-8 border border-zinc-200 shadow-sm">
                <h3 className="text-2xl font-bold text-zinc-900 mb-6">Key Highlights</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {tour.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <FaCheckCircle className="text-[#25D366] mt-1 shrink-0" />
                      <span className="text-zinc-700 font-medium">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Itinerary */}
              <div>
                <h2 className="text-3xl font-black text-zinc-900 mb-8 flex items-center gap-3">
                  <span className="w-1.5 h-6 bg-red-600 rounded-full inline-block"></span>
                  Detailed Itinerary
                </h2>
                
                <div className="space-y-6">
                  {tour.itinerary.map((item, idx) => (
                    <div key={idx} className="flex gap-4 sm:gap-6">
                      <div className="flex flex-col items-center">
                        <div className="w-12 h-12 rounded-full bg-red-50 border border-red-100 flex items-center justify-center shrink-0">
                          <span className="text-red-600 font-bold text-sm">{(idx + 1).toString().padStart(2, '0')}</span>
                        </div>
                        {idx !== tour.itinerary.length - 1 && (
                          <div className="w-0.5 h-full bg-red-100 my-2"></div>
                        )}
                      </div>
                      <div className="pb-8">
                        <div className="flex items-baseline gap-3 mb-2">
                          <h4 className="text-xl font-bold text-zinc-900">{item.title}</h4>
                          {item.time && <span className="text-sm font-bold text-red-600">{item.time}</span>}
                        </div>
                        <p className="text-zinc-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Sticky Form */}
            <div className="w-full lg:w-1/3">
              <InquiryForm tourTitle={tour.title} />
            </div>

          </div>
        </div>

        {/* Call Expert CTA */}
        <div className="pb-12">
          <CarsCta 
            title="Want to customize this tour?"
            subtitle="Call our local expert to add/remove spots or upgrade your vehicle."
          />
        </div>

      </main>
    </>
  );
}
