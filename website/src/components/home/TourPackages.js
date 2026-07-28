'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaClock, FaArrowRight } from 'react-icons/fa';

export default function TourPackages({ tours = [] }) {
  // Only show max 6 tours on the homepage (2 rows of 3 on desktop)
  const displayTours = tours.slice(0, 6);

  if (displayTours.length === 0) return null;

  return (
    <section className="py-16 sm:py-24 bg-zinc-50 border-t border-zinc-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-red-600 font-bold tracking-wider uppercase text-sm sm:text-base block mb-2">
              Explore Rajasthan
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 leading-tight">
              Day Trips & <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">Excursions</span>
            </h2>
            <p className="mt-4 text-zinc-500 max-w-2xl mx-auto text-sm sm:text-base">
              Browse our curated one-day trips from Udaipur to discover breathtaking historical palaces, major forts, temples, and scenic lakes.
            </p>
          </motion.div>
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8 lg:gap-10">
          {displayTours.map((tour, index) => (
            <motion.div
              key={tour._id || tour.slug || index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="block"
            >
              <Link
                href={`/tours/${tour.slug}`}
                className="group flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-zinc-200 shadow-sm hover:shadow-xl transition-all duration-300"
              >
              {/* Image Container */}
              <div className="relative h-48 sm:h-[400px] w-full overflow-hidden shrink-0">
                <Image
                  src={tour.image}
                  alt={tour.title}
                  fill
                  priority={index < 2}
                  className={`object-cover ${tour.imagePosition || 'object-center'} group-hover:scale-105 transition-transform duration-700`}
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Duration Badge */}
                <div className="absolute top-2 sm:top-4 right-2 sm:right-4 bg-white/90 backdrop-blur-sm text-zinc-900 text-[9px] sm:text-xs font-bold px-2 py-1 sm:px-3 sm:py-1.5 rounded-full flex items-center gap-1 sm:gap-1.5 shadow-lg">
                  <FaClock className="text-red-600 text-[10px] sm:text-sm" />
                  {tour.duration}
                </div>

                {/* Title inside Image (Competitor style) */}
                <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4 text-white">
                  <h3 className="text-sm sm:text-2xl font-black leading-tight drop-shadow-md">
                    {tour.title}
                  </h3>
                </div>
              </div>

              {/* Content Box */}
              <div className="p-3 sm:p-6 lg:p-8 flex flex-col flex-grow">
                <p className="hidden sm:block text-zinc-600 text-sm sm:text-base line-clamp-3 mb-4 sm:mb-6 flex-grow">
                  {tour.shortDescription}
                </p>
                
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <span className="block text-[8px] sm:text-xs text-zinc-400 uppercase font-bold tracking-wider mb-0.5">Starting From</span>
                    <span className="text-xs sm:text-xl font-black text-zinc-900">{tour.price}</span>
                  </div>
                  
                  <div 
                    className="inline-flex items-center gap-1 sm:gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-1.5 px-3 sm:py-2.5 sm:px-6 rounded-lg sm:rounded-xl transition-colors duration-300 group-hover:bg-red-700 shadow-md shadow-red-600/20 text-[10px] sm:text-base"
                  >
                    Details
                    <FaArrowRight className="hidden sm:block group-hover:translate-x-1 transition-transform text-sm" />
                  </div>
                </div>
              </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Explore All Tours Button */}
        <div className="mt-12 sm:mt-16 text-center">
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-8 sm:px-10 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-red-600/20 hover:-translate-y-1 text-sm sm:text-base"
          >
            Explore All Day Tours
            <FaArrowRight className="text-sm" />
          </Link>
        </div>

      </div>
    </section>
  );
}
