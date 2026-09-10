'use client';

import { motion } from 'framer-motion';
import { FaPlane, FaIdCard, FaCarSide } from 'react-icons/fa';

const STEPS = [
  {
    id: 1,
    title: 'Share Flight & Pickup Details',
    description: 'Provide your flight number, arrival date/time, destination hotel, and preferred car type via WhatsApp or quick call.',
    icon: <FaPlane className="text-2xl sm:text-3xl text-red-600" />
  },
  {
    id: 2,
    title: 'Live Tracking & Meet-and-Greet',
    description: 'We track your flight in real time. Your chauffeur waits right at the arrival terminal holding a personalized name board.',
    icon: <FaIdCard className="text-2xl sm:text-3xl text-red-600" />
  },
  {
    id: 3,
    title: 'Comfortable Ride to Hotel',
    description: 'Enjoy a cool, sanitized ride to your hotel, palace resort, or outstation destination with zero hassle or delays.',
    icon: <FaCarSide className="text-2xl sm:text-3xl text-red-600" />
  }
];

export default function AirportHowItWorks() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section className="py-16 sm:py-24 bg-zinc-50 text-zinc-900 border-t border-zinc-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3"
        >
          <span className="text-red-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">
            Simple 3-Step Process
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            How Airport Cab Booking Works
          </h2>
          <div className="w-16 h-[3px] bg-red-600 mx-auto mt-2"></div>
          <p className="text-zinc-500 text-xs sm:text-base font-medium pt-2 leading-relaxed">
            Booking an airport transfer with Parth Car Rental takes under 60 seconds with instant booking confirmation.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 relative"
        >
          {/* Connector Line (Desktop Only) */}
          <div className="hidden md:block absolute top-[28%] left-[15%] right-[15%] h-[2px] bg-zinc-200 -z-0"></div>

          {STEPS.map((step, index) => (
            <motion.div 
              key={step.id} 
              variants={stepVariants}
              className="relative z-10 flex flex-row md:flex-col items-start md:items-center text-left md:text-center gap-5 md:gap-0 group"
            >
              {/* Circle Wrapper to hold icon and line */}
              <div className="relative shrink-0 flex flex-col items-center">
                {/* Icon Circle Container */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white border border-zinc-200 group-hover:border-red-600/50 rounded-full flex items-center justify-center shadow-md transition-all duration-300 group-hover:-translate-y-1 relative z-10">
                  {step.icon}
                  
                  {/* Step Number Badge */}
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold border-2 border-white shadow-sm">
                    {step.id}
                  </div>
                </div>

                {/* Vertical Connector Line for mobile */}
                {index !== STEPS.length - 1 && (
                  <div className="block md:hidden absolute top-16 bottom-[-40px] w-[2px] bg-zinc-200 z-0"></div>
                )}
              </div>

              {/* Step Text Contents */}
              <div className="pt-2 md:pt-0">
                <h3 className="text-base sm:text-lg md:text-xl font-bold mt-0 md:mt-6 text-zinc-900 group-hover:text-red-600 transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-zinc-600 text-xs sm:text-sm mt-1.5 md:mt-2.5 max-w-[280px] leading-relaxed">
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
