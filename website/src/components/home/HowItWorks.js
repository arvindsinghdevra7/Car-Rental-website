'use client';

import { FaCar, FaCalendarAlt, FaKey } from 'react-icons/fa';
import { motion } from 'framer-motion';

// How It Works Steps Data
const STEPS = [
  {
    id: 1,
    title: 'Choose Car',
    description: 'Select your favorite vehicle from our premium fleet of selected cars.',
    icon: <FaCar className="text-3xl sm:text-4xl text-red-500" />
  },
  {
    id: 2,
    title: 'Select Dates',
    description: 'Pick your check-in and check-out dates easily with our flexible calendar.',
    icon: <FaCalendarAlt className="text-3xl sm:text-4xl text-red-500" />
  },
  {
    id: 3,
    title: 'Drive Away',
    description: 'Your car is ready! Grab the keys and begin your ultimate driving journey.',
    icon: <FaKey className="text-3xl sm:text-4xl text-red-500" />
  }
];

export default function HowItWorks() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-12 sm:py-20 bg-zinc-50 text-zinc-950 relative border-t border-zinc-200/80">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16 space-y-2 sm:space-y-3"
        >
          <p className="text-red-600 uppercase tracking-widest text-xs sm:text-sm font-bold">Booking Process</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900">How It Works</h2>
          <div className="w-12 sm:w-16 h-[3px] bg-red-600 mx-auto mt-2 sm:mt-4"></div>
        </motion.div>

        {/* Steps Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10 relative"
        >
          
          {/* Connector Line (Only for desktop) */}
          <div className="hidden md:block absolute top-[25%] left-[12%] right-[12%] h-[2px] bg-zinc-200 -z-0"></div>

          {STEPS.map((step, index) => (
            <motion.div 
              key={step.id} 
              variants={stepVariants}
              className="relative z-10 flex flex-row md:flex-col items-start md:items-center text-left md:text-center gap-5 md:gap-0 group"
            >
              {/* Circle Wrapper to hold icon and line */}
              <div className="relative shrink-0 flex flex-col items-center">
                {/* Icon Circle Container */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white border border-zinc-200 group-hover:border-red-600/50 rounded-full flex items-center justify-center shadow-md transition-all duration-300 group-hover:translate-y-[-4px] relative z-10">
                  {step.icon}
                  
                  {/* Step Number Circle */}
                  <div className="absolute -top-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold border-2 border-white">
                    {step.id}
                  </div>
                </div>

                {/* Vertical Connector Line (Only for mobile, hides on last item) */}
                {index !== STEPS.length - 1 && (
                  <div className="block md:hidden absolute top-16 bottom-[-32px] w-[2px] bg-zinc-200 z-0"></div>
                )}
              </div>

              {/* Step Text Contents */}
              <div className="pt-2 md:pt-0">
                <h3 className="text-base sm:text-lg md:text-xl font-bold mt-0 md:mt-6 text-zinc-900 group-hover:text-red-600 transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-zinc-600 text-xs sm:text-sm mt-1.5 md:mt-3 max-w-[260px] leading-relaxed">
                  {step.description}
                </p>
              </div>

            </motion.div>
          ))}

        </motion.div>

      </div>
    </section>
  );
}