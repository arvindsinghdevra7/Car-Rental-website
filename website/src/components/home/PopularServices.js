'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaPlaneDeparture, FaRing, FaArrowRight, FaCheckCircle } from 'react-icons/fa';

export default function PopularServices() {
  const services = [
    {
      id: 'airport-taxi',
      badge: 'FLIGHT TRANSFERS',
      title: 'Udaipur Airport Taxi',
      shortLine: 'On-time pickup with live flight tracking, fixed pricing, and no surge charges.',
      icon: FaPlaneDeparture,
      image: '/udaipur_airport_terminal.png',
      imageAlt: 'Maharana Pratap Airport Udaipur Taxi Pickup - Parth Car Rental',
      link: '/udaipur-airport-taxi',
      buttonText: 'Book Airport Taxi',
      mobileBtnText: 'Airport Taxi',
      features: ['Maharana Pratap Airport (UDR) Pick & Drop', 'Live Flight Delay Tracking & Meet/Greet', 'Clean AC Sedans & Luxury SUVs']
    },
    {
      id: 'wedding-cars',
      badge: 'DESTINATION WEDDINGS',
      title: 'Wedding Car Rental',
      shortLine: 'Decorated Thar & Fortuner for baraat, plus full guest fleet coordination.',
      icon: FaRing,
      image: '/wedding_car_udaipur.jpg',
      imageAlt: 'Decorated luxury wedding car at Udaipur royal palace courtyard - Parth Car Rental',
      link: '/wedding-car-rental-udaipur',
      buttonText: 'Plan Wedding Fleet',
      mobileBtnText: 'Wedding Cars',
      features: ['Floral Decorated Groom & Bride Entry Cars', '10+ Guest Fleet & Procession Coordination', 'Single Dedicated Event Coordinator']
    }
  ];

  return (
    <section className="py-12 sm:py-20 bg-[#fbfbfa] border-t border-zinc-200/60 relative overflow-hidden">
      {/* Background Subtle Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/[0.02] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/[0.02] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-red-600 font-bold tracking-wider uppercase text-xs sm:text-sm block mb-1.5 sm:mb-2">
              Book For Your Occasion
            </span>
            <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-zinc-900 leading-tight">
              Popular <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-800">Services</span>
            </h2>
            <p className="mt-2 sm:mt-3 text-zinc-600 max-w-2xl mx-auto text-xs sm:text-base font-normal px-2">
              Specialized chauffeur-driven transport in Udaipur — from timely airport pickups to grand royal wedding convoys.
            </p>
          </motion.div>
        </div>

        {/* 2 Call-to-Action Cards Side-by-Side on Mobile (grid-cols-2) and Desktop */}
        <div className="grid grid-cols-2 gap-2.5 sm:gap-6 lg:gap-8 max-w-5xl mx-auto">
          {services.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group relative bg-white border border-zinc-200/90 rounded-xl sm:rounded-3xl p-3 sm:p-7 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-red-500/40 transition-all duration-300 hover:-translate-y-0.5 overflow-hidden"
              >
                <div>
                  {/* Photo Container */}
                  <div className="relative h-28 sm:h-56 md:h-64 w-full rounded-lg sm:rounded-2xl overflow-hidden mb-2.5 sm:mb-6 bg-zinc-100">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-in-out"
                      sizes="(max-width: 768px) 50vw, 50vw"
                    />
                    
                    {/* Subtle Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />

                    {/* Top-Left Category Badge */}
                    <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 z-10">
                      <span className="text-[7px] sm:text-xs font-extrabold uppercase tracking-wider px-1.5 sm:px-3 py-0.5 sm:py-1 bg-white/95 text-zinc-900 rounded-full shadow-md backdrop-blur-sm truncate block max-w-[85px] sm:max-w-none">
                        {item.badge}
                      </span>
                    </div>

                    {/* Top-Right Icon Badge */}
                    <div className="absolute top-1.5 right-1.5 sm:top-3 sm:right-3 w-6 h-6 sm:w-10 sm:h-10 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg z-10 text-[10px] sm:text-sm">
                      <IconComponent />
                    </div>
                  </div>

                  {/* Heading & Short line */}
                  <h3 className="text-xs sm:text-2xl md:text-3xl font-black text-zinc-900 group-hover:text-red-600 transition-colors mb-1 sm:mb-2 leading-tight truncate">
                    {item.title}
                  </h3>
                  <p className="text-zinc-600 text-[10px] sm:text-sm sm:leading-relaxed mb-2.5 sm:mb-5 font-normal line-clamp-2 sm:line-clamp-none">
                    {item.shortLine}
                  </p>

                  {/* Feature Checklist (2 items on mobile, all on desktop) */}
                  <ul className="space-y-1 sm:space-y-2 mb-3 sm:mb-6 border-t border-zinc-100 pt-2 sm:pt-4">
                    {item.features.slice(0, 2).map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-1 sm:gap-2 text-[9px] sm:text-sm text-zinc-700 font-medium">
                        <FaCheckCircle className="text-red-600 shrink-0 text-[8px] sm:text-xs" />
                        <span className="truncate">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom CTA Button */}
                <div className="mt-auto pt-1 sm:pt-2">
                  <Link
                    href={item.link}
                    className="w-full inline-flex items-center justify-center sm:justify-between bg-zinc-900 hover:bg-red-600 text-white font-bold py-2 sm:py-3.5 px-2.5 sm:px-6 rounded-lg sm:rounded-xl transition-all duration-300 shadow-md hover:shadow-red-600/20 group/btn text-[10px] sm:text-sm uppercase tracking-wider"
                  >
                    <span className="hidden sm:inline">{item.buttonText}</span>
                    <span className="sm:hidden">{item.mobileBtnText}</span>
                    <FaArrowRight className="text-[9px] sm:text-sm ml-1 sm:ml-0 transform group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
