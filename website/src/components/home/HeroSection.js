'use client';

import { motion } from 'framer-motion';
import { useBooking } from '@/context/BookingContext';

export default function HeroSection() {
  const { openBooking } = useBooking();
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section
      className="min-h-screen flex flex-col justify-center pt-24 relative overflow-hidden"
      style={{
        backgroundImage: "url('/hero.webp')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Dark Overlay with smooth fade */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.45 }}
        transition={{ duration: 1.5 }}
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.45)',
          zIndex: 0,
        }}
      />

      {/* Alignment Wrapper - Align with Navbar and Topbar */}
      <div className="max-w-7xl mx-auto w-full px-6 relative z-10">
        {/* Hero Content Wrapper */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl text-white w-full"
        >
          {/* Mobile par text size adjust aur margin maintain kiya hai */}
          <motion.p 
            variants={itemVariants} 
            className="text-red-400 uppercase tracking-widest text-xs sm:text-sm font-semibold mb-3"
          >
            Best Car & Bike Rental Service
          </motion.p>
          
          {/* Heading sizes: text-3xl for small screens, text-5xl for tablets, text-6xl for desktop */}
          <motion.h1 
            variants={itemVariants} 
            className="text-3xl sm:text-5xl md:text-6xl font-bold leading-tight mb-4 sm:mb-6"
          >
            Drive Your <span className="text-red-500">Dream Vehicle</span><br className="hidden sm:inline" />
            {" "}Without the Wait
          </motion.h1>
          
          {/* Description text responsive sizing */}
          <motion.p 
            variants={itemVariants} 
            className="text-base sm:text-lg md:text-xl text-gray-200 mb-6 sm:mb-8 max-w-xl"
          >
            Premium cars and bikes at affordable prices. Book in minutes, ride in style.<br className="hidden md:inline" />
            Parth Rental — No Stress, Just Ride & Drive!
          </motion.p>
          
          {/* Mobile par elements stretch na ho isliye gap aur wrap responsive kiya hai */}
          <motion.div 
            variants={itemVariants} 
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto"
          >
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/cars"
              className="bg-red-600 hover:bg-red-700 text-white font-bold px-8 py-3 rounded transition text-base sm:text-lg text-center block sm:inline-block"
            >
              View Fleet
            </motion.a>
            
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: '#ffffff', color: '#000000' }}
              whileTap={{ scale: 0.95 }}
              onClick={openBooking}
              className="border-2 border-white text-white font-bold px-8 py-3 rounded transition text-base sm:text-lg text-center block sm:inline-block cursor-pointer"
            >
              Book Now
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}