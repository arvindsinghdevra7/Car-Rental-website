'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

export default function TourPackages({ packages = [] }) {
  // Only show max 6 packages on the homepage
  const displayPackages = packages.slice(0, 6);

  if (displayPackages.length === 0) return null;

  return (
    <section className="py-16 sm:py-24 bg-[#fbfbfa] border-t border-zinc-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-red-600 font-bold tracking-wider uppercase text-xs sm:text-sm block mb-2">
              Explore Rajasthan
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-900 leading-tight">
              Premium Tour <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">Packages</span>
            </h2>
            <p className="mt-4 text-zinc-500 max-w-2xl mx-auto text-sm sm:text-base font-medium">
              Discover Rajasthan&apos;s most popular tourist destinations with our premium tour packages and luxury car rentals.
            </p>
          </motion.div>
        </div>

        {/* Packages Grid - 2 per row on mobile, 3 on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
          {displayPackages.map((pkg, index) => (
            <motion.div
              key={pkg._id || pkg.slug || index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="flex flex-col h-full"
            >
              <div className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-zinc-200/80 group">
                {/* Image Poster Box */}
                <div className="relative w-full overflow-hidden bg-zinc-50 border-b border-zinc-100 flex items-center justify-center">
                  <Image
                    src={pkg.heroImage || pkg.image || '/tour_packages_hero.png'}
                    alt={pkg.title}
                    width={0}
                    height={0}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
                    style={{ width: '100%', height: 'auto', maxHeight: '350px' }}
                    className="object-contain group-hover:scale-105 transition-transform duration-700"
                    priority={index < 2}
                  />
                </div>

                {/* Content Box */}
                <div className="p-3 sm:p-5 lg:p-6 flex flex-col flex-grow text-center">
                  <h3 className="text-xs sm:text-lg lg:text-2xl font-bold text-zinc-900 group-hover:text-red-600 transition-colors mb-1.5 sm:mb-2 uppercase leading-snug line-clamp-2">
                    {pkg.title}
                  </h3>
                  <p className="text-zinc-600 text-[11px] sm:text-sm mb-3 sm:mb-5 flex-grow line-clamp-2 sm:line-clamp-3 leading-relaxed font-normal">
                    {pkg.shortDescription}
                  </p>
                  
                  <div className="mt-auto">
                    <Link
                      href={`/tour-packages/${pkg.slug}`}
                      className="w-full inline-flex items-center justify-center gap-1 sm:gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 sm:py-3 px-2 sm:px-4 rounded-md sm:rounded-lg transition-colors text-center uppercase tracking-wider text-[11px] sm:text-sm shadow-sm"
                    >
                      Click Here
                      <FaArrowRight className="text-[9px] sm:text-xs" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Explore All Packages Button */}
        <div className="mt-12 sm:mt-16 text-center">
          <Link
            href="/tour-packages"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-3.5 px-8 sm:px-10 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-red-600/20 hover:-translate-y-1 text-sm sm:text-base uppercase tracking-wider"
          >
            Explore All Tour Packages
            <FaArrowRight className="text-sm" />
          </Link>
        </div>

      </div>
    </section>
  );
}
