'use client';

import { motion } from 'framer-motion';
import { FaWhatsapp, FaPhoneAlt, FaCrown } from 'react-icons/fa';
import { useBooking } from '@/context/BookingContext';

export default function WeddingHero() {
  const { settings } = useBooking();
  const phone = settings?.phone || '+91 93523 35772';
  const rawPhone = phone.replace(/[^0-9]/g, '');

  return (
    <section 
      className="relative h-[45vh] sm:h-[70vh] flex items-center justify-center bg-zinc-950 text-white overflow-hidden"
      style={{
        backgroundImage: "linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.55)), url('/wedding_car_udaipur.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Faint Red Glow Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[150px] bg-red-600/10 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-4 sm:space-y-5">
        
        {/* Top Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 bg-black/60 border border-white/20 px-3.5 py-1 rounded-full text-white text-xs sm:text-sm font-bold tracking-wide backdrop-blur-md shadow-md"
        >
          <FaCrown className="text-amber-400" />
          <span>Destination Wedding Car Rental in Udaipur</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight drop-shadow-lg"
        >
          Royal Wedding Cars <br />
          <span className="text-amber-400 drop-shadow-md">
            Decorated Cars & Guest Fleet
          </span>
        </motion.h1>

        {/* Short & Important Text Only */}
        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-zinc-100 text-sm sm:text-base md:text-lg max-w-xl mx-auto font-medium leading-relaxed drop-shadow-md bg-black/40 px-4 py-2 rounded-xl backdrop-blur-xs"
        >
          Baraat procession cars, multi-day ritual packages, and full guest fleet coordination.
        </motion.p>

        {/* Call to Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-3.5 pt-2"
        >
          <a
            href={`https://wa.me/${rawPhone}?text=${encodeURIComponent('Hello Parth Car Rental, I am planning a wedding in Udaipur and would like to get a custom quote for car rental / guest fleet.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-extrabold px-7 py-3.5 rounded-xl shadow-lg shadow-green-950/40 hover:-translate-y-0.5 transition-all text-sm sm:text-base uppercase tracking-wider"
          >
            <FaWhatsapp size={20} />
            <span>Get a Custom Quote</span>
          </a>

          <a
            href={`tel:${rawPhone}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-black/60 hover:bg-black/80 border border-white/30 text-white font-bold px-6 py-3.5 rounded-xl backdrop-blur-md hover:-translate-y-0.5 transition-all text-sm sm:text-base shadow-lg"
          >
            <FaPhoneAlt size={14} className="text-red-400" />
            <span>Call: {phone}</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
