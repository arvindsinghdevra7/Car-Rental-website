'use client';

import { useBooking } from '@/context/BookingContext';
import { motion } from 'framer-motion';

export default function CallToAction() {
  const { openBooking } = useBooking();

  return (
    <section className="py-10 bg-[#fbfbfa] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Banner Inner Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-zinc-900 rounded-3xl overflow-hidden py-12 sm:py-16 px-6 sm:px-12 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-8 shadow-xl"
        >
          {/* Faint Red Glow inside banner */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[150px] bg-red-600/10 rounded-full blur-[80px] pointer-events-none"></div>

          {/* Text Content Block */}
          <div className="space-y-4 max-w-2xl relative z-10">
            <h3 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Ready to hit the road?
            </h3>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Book your premium vehicle now and get fully insured cars, transparent pricing, and 24/7 roadside assistance on all trips.
            </p>
          </div>

          {/* Action Trigger Button */}
          <div className="relative z-10 shrink-0">
            <button
              onClick={() => openBooking()}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-red-600/20 hover:scale-105 transition-all duration-300 cursor-pointer text-sm sm:text-base"
            >
              Book Your Car Now
            </button>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
