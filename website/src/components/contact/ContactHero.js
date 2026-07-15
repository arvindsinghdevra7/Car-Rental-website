'use client';

import { motion } from 'framer-motion';

export default function ContactHero() {
  return (
    <section 
      className="relative h-[40vh] sm:h-[70vh] flex items-center justify-center bg-zinc-950 text-white overflow-hidden"
      style={{
        backgroundImage: "linear-gradient(to bottom, rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.5)), url('/hero-contact.webp')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Faint Red Glow Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[150px] bg-red-600/10 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10 space-y-4">
        {/* Heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-5xl font-extrabold tracking-tight"
        >
          Contact Our Team
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-zinc-400 text-xs sm:text-base max-w-lg mx-auto font-medium"
        >
          Get in touch with us for custom tour bookings, luxury event fleet setups, or self-drive queries in Udaipur.
        </motion.p>
      </div>
    </section>
  );
}
