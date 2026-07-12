'use client';

import { useBooking } from '@/context/BookingContext';
import { FaPhoneAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function ServicesCta() {
  const { openBooking } = useBooking();

  return (
    <section className="py-12 sm:py-16 bg-[#f5f3ef] border-t border-zinc-200/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Banner Card Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-zinc-200/80 rounded-2xl py-10 sm:py-12 px-6 sm:px-12 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-8 shadow-[0_4px_20px_rgba(0,0,0,0.01)]"
        >
          {/* Text block */}
          <div className="space-y-3 max-w-2xl">
            <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-900 tracking-tight">
              Need a custom rental package?
            </h3>
            <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
              Whether it is for long-term business travel, a movie shoot, or a custom tour across multiple cities in Rajasthan, our team will configure the perfect package for you.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto shrink-0">
            <a
              href="tel:+919876543210"
              className="flex items-center justify-center gap-2 bg-transparent border-2 border-zinc-200 hover:border-red-600 hover:text-red-600 text-zinc-700 font-bold px-6 py-3 rounded-xl transition-all duration-300 text-sm"
            >
              <FaPhoneAlt size={12} />
              <span>Call Coordinator</span>
            </a>
            <button
              onClick={() => openBooking()}
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg hover:shadow-red-600/20 hover:scale-105 transition-all duration-300 cursor-pointer text-center text-sm"
            >
              Book Service Now
            </button>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
