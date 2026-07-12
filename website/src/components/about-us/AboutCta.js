'use client';

import Link from 'next/link';
import { useBooking } from '@/context/BookingContext';
import { motion } from 'framer-motion';

export default function AboutCta() {
  const { openBooking } = useBooking();

  return (
    <section className="py-12 sm:py-16 bg-[#fbfbfa] relative border-t border-zinc-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Banner Inner Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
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
              Ready to find your perfect ride?
            </h3>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
              Explore our premium collection of fully sanitised vehicles and start your Rajasthan adventure today.
            </p>
          </div>

          {/* Action Trigger Buttons */}
          <div className="relative z-10 shrink-0 flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link
              href="/cars"
              className="bg-transparent border-2 border-white hover:bg-white hover:text-zinc-900 text-white font-bold px-8 py-3.5 rounded-xl transition-all duration-300 text-center text-sm sm:text-base"
            >
              Browse Cars
            </Link>
            <button
              onClick={() => openBooking()}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-red-600/20 hover:scale-105 transition-all duration-300 cursor-pointer text-center text-sm sm:text-base"
            >
              Book Now
            </button>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
