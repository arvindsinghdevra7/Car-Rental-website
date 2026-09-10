'use client';

import { motion } from 'framer-motion';
import { 
  FaPlaneArrival, 
  FaIdBadge, 
  FaTag, 
  FaPumpSoap, 
  FaClock, 
  FaUserTie 
} from 'react-icons/fa';

const FEATURES = [
  {
    id: 1,
    title: 'Real-Time Flight Tracking',
    description: 'We track your flight live. Even if your flight is delayed by hours, your chauffeur will adjust pickup timing automatically with zero waiting penalty.',
    icon: FaPlaneArrival
  },
  {
    id: 2,
    title: 'Terminal Meet & Greet',
    description: 'Step out of Maharana Pratap Airport arrivals to a warm welcome. Our chauffeur waits holding a personalized name board for instant identification.',
    icon: FaIdBadge
  },
  {
    id: 3,
    title: '100% Fixed Transparent Pricing',
    description: 'No hidden taxes, zero midnight surge pricing, and no surprise toll add-ons. You pay the exact pre-agreed fare for your destination.',
    icon: FaTag
  },
  {
    id: 4,
    title: 'Clean, Sanitized & AC Vehicles',
    description: 'Every cab undergoes rigorous sanitization before your ride. Enjoy powerful air-conditioning, plush seating, and spotless interiors.',
    icon: FaPumpSoap
  },
  {
    id: 5,
    title: '24/7 Availability for All Flights',
    description: 'Whether you land on the first 6:00 AM flight or arrive on late-night red-eye transfers, our fleet operates around the clock 365 days a year.',
    icon: FaClock
  },
  {
    id: 6,
    title: 'Professional Chauffeurs',
    description: 'Polite, uniformed, and verified local drivers who know every hotel, heritage resort, and scenic shortcut in Udaipur and Rajasthan.',
    icon: FaUserTie
  }
];

export default function AirportWhyChooseUs() {
  return (
    <section className="py-12 sm:py-20 md:py-24 bg-white text-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-3 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-16 space-y-2 sm:space-y-3">
          <span className="text-red-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">
            Why Choose Us
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            Stress-Free Airport Transfers in Udaipur
          </h2>
          <div className="w-16 h-[3px] bg-red-600 mx-auto mt-2"></div>
          <p className="text-zinc-500 text-xs sm:text-base font-medium pt-1.5 leading-relaxed px-2">
            Skip the long airport taxi queues and surge fares. Here is why thousands of business travellers, families, and vacationers trust Parth Car Rental for Maharana Pratap Airport (UDR) cab services.
          </p>
        </div>

        {/* Features Grid: 2 columns on mobile, 3 columns on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6 md:gap-8">
          {FEATURES.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="bg-zinc-50/70 border border-zinc-200/80 rounded-xl sm:rounded-2xl p-3 sm:p-6 md:p-8 hover:bg-white hover:border-red-600/40 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-red-50 border border-red-100 flex items-center justify-center mb-2.5 sm:mb-5 group-hover:bg-red-600 transition-colors duration-300">
                    <IconComponent className="text-red-600 group-hover:text-white transition-colors duration-300 text-sm sm:text-2xl" />
                  </div>
                  <h3 className="text-xs sm:text-lg md:text-xl font-bold text-zinc-900 mb-1.5 sm:mb-2.5 group-hover:text-red-600 transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-zinc-600 text-[10px] sm:text-sm leading-relaxed font-normal line-clamp-3 sm:line-clamp-none">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
