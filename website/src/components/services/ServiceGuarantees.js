'use client';

import { motion } from 'framer-motion';
import { FaHandSparkles, FaMapMarkerAlt, FaHandshake, FaClock } from 'react-icons/fa';

const GUARANTEES = [
  {
    id: 1,
    title: '100% Sanitized Vehicles',
    description: 'Every car is thoroughly deep-cleaned and sanitized before key handover.',
    icon: <FaHandSparkles className="text-3xl text-red-600" />
  },
  {
    id: 2,
    title: 'GPS Equipped',
    description: 'Real-time vehicle status tracking to ensure high security and assistance.',
    icon: <FaMapMarkerAlt className="text-3xl text-red-600" />
  },
  {
    id: 3,
    title: 'No Cancellation Fee',
    description: 'Change of plans? Cancel for free up to 24 hours before your trip starts.',
    icon: <FaHandshake className="text-3xl text-red-600" />
  },
  {
    id: 4,
    title: 'Punctual Delivery',
    description: 'We guarantee on-time doorstep delivery, so your travel timeline never delays.',
    icon: <FaClock className="text-3xl text-red-600" />
  }
];

export default function ServiceGuarantees() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section className="py-12 sm:py-20 bg-[#f5f3ef] text-zinc-900 border-t border-zinc-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 space-y-2 sm:space-y-3"
        >
          <p className="text-red-600 uppercase tracking-widest text-xs sm:text-sm font-bold">OUR COMMITMENT</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">Our Service Guarantees</h2>
          <div className="w-12 sm:w-16 h-[3px] bg-red-600 mx-auto mt-2 sm:mt-4"></div>
        </motion.div>

        {/* Guarantees Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center"
        >
          {GUARANTEES.map((item) => (
            <motion.div
              key={item.id}
              variants={itemVariants}
              className="p-6 sm:p-8 bg-white border border-zinc-200/85 rounded-2xl flex flex-col items-center justify-between group hover:border-red-600/30 hover:translate-y-[-4px] transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
            >
              <div className="flex flex-col items-center space-y-4">
                {/* Icon Wrapper */}
                <div className="w-14 h-14 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shrink-0">
                  {item.icon}
                </div>
                
                {/* Text Block */}
                <div className="space-y-1.5">
                  <h4 className="text-sm sm:text-base font-bold text-zinc-900 group-hover:text-red-600 transition-colors duration-300">
                    {item.title}
                  </h4>
                  <p className="text-zinc-500 text-xs leading-relaxed max-w-[200px] mx-auto">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
