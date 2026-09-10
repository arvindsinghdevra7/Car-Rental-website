'use client';

import { motion } from 'framer-motion';
import { FaCalendarCheck, FaClipboardList, FaFileInvoiceDollar, FaGlassCheers } from 'react-icons/fa';

const STEPS = [
  {
    id: 1,
    title: 'Share Dates & Guests',
    description: 'Tell us your wedding dates, venue locations, rituals schedule, and estimated guest counts.',
    icon: <FaCalendarCheck className="text-lg sm:text-2xl text-red-600" />
  },
  {
    id: 2,
    title: 'Custom Fleet Plan',
    description: 'We suggest the ideal mix of Baraat entry cars, guest sedans, SUVs, and custom floral themes.',
    icon: <FaClipboardList className="text-lg sm:text-2xl text-red-600" />
  },
  {
    id: 3,
    title: 'Advance Booking',
    description: 'Lock your dates and vehicle fleet with simple confirmation. Receive driver and car manifests.',
    icon: <FaFileInvoiceDollar className="text-lg sm:text-2xl text-red-600" />
  },
  {
    id: 4,
    title: 'Flawless Execution',
    description: 'Spotless decorated cars arrive on time for every ritual with a dedicated on-ground coordinator.',
    icon: <FaGlassCheers className="text-lg sm:text-2xl text-red-600" />
  }
];

export default function WeddingHowItWorks() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const stepVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } }
  };

  return (
    <section className="py-12 sm:py-20 md:py-24 bg-[#fbfbfa] text-zinc-900 border-t border-zinc-200/80 relative">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-8 sm:mb-14 space-y-2 sm:space-y-3"
        >
          <span className="text-red-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">
            Seamless Coordination
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            How Wedding Fleet Booking Works
          </h2>
          <div className="w-16 h-[3px] bg-red-600 mx-auto mt-2"></div>
          <p className="text-zinc-500 text-xs sm:text-base font-medium pt-1.5 leading-relaxed px-2">
            Four simple steps to secure Udaipur’s most reliable wedding transportation for your big day.
          </p>
        </motion.div>

        {/* Steps Grid: 2 columns on mobile, 4 columns on desktop */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-6 relative"
        >
          {STEPS.map((step, index) => (
            <motion.div 
              key={step.id} 
              variants={stepVariants}
              className="bg-white border border-zinc-200/90 rounded-xl sm:rounded-2xl p-3 sm:p-6 flex flex-col items-center text-center group hover:shadow-lg hover:border-red-600/30 transition-all duration-300 justify-between"
            >
              {/* Icon Container */}
              <div className="w-10 h-10 sm:w-16 sm:h-16 bg-zinc-50 border border-zinc-200 group-hover:border-red-600/50 rounded-xl sm:rounded-2xl flex items-center justify-center shadow-sm transition-all duration-300 group-hover:-translate-y-0.5 relative mb-2.5 sm:mb-5 shrink-0">
                {step.icon}
                
                {/* Step Number Badge */}
                <div className="absolute -top-1.5 -right-1.5 w-5 h-5 sm:w-6 sm:h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold border-2 border-white shadow-sm">
                  {step.id}
                </div>
              </div>

              {/* Step Text Contents */}
              <div>
                <h3 className="text-xs sm:text-base font-bold text-zinc-900 group-hover:text-red-600 transition-colors duration-300 mb-1 sm:mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-zinc-500 text-[10px] sm:text-xs leading-relaxed">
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
