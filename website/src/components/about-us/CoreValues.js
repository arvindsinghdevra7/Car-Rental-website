'use client';

import { motion } from 'framer-motion';
import { FaShieldAlt, FaEye, FaHeadphones } from 'react-icons/fa';

const VALUES = [
  {
    id: 1,
    title: 'Safety First',
    description: 'Every vehicle in our fleet goes through rigorous multi-point mechanical inspections and deep sanitization before key handover.',
    icon: <FaShieldAlt className="text-3xl text-red-600" />
  },
  {
    id: 2,
    title: '100% Transparency',
    description: 'Strict zero hidden charge policy. No surprises on delivery, no handling fees, just honest pricing.',
    icon: <FaEye className="text-3xl text-red-600" />
  },
  {
    id: 3,
    title: 'Customer Centricity',
    description: 'We offer flexible rental terms, custom booking packages, and dedicated 24/7 emergency roadside support.',
    icon: <FaHeadphones className="text-3xl text-red-600" />
  }
];

export default function CoreValues() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-12 sm:py-20 bg-[#f5f3ef] text-zinc-900 overflow-hidden border-t border-zinc-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 space-y-2 sm:space-y-3"
        >
          <p className="text-red-600 uppercase tracking-widest text-xs sm:text-sm font-bold">OUR PILLARS</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">Core Values That Define Us</h2>
          <div className="w-12 sm:w-16 h-[3px] bg-red-600 mx-auto mt-2 sm:mt-4"></div>
        </motion.div>

        {/* Values Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {VALUES.map((value) => (
            <motion.div
              key={value.id}
              variants={cardVariants}
              className="bg-white border border-zinc-200/80 p-8 rounded-2xl flex flex-col justify-between group hover:border-red-600/30 hover:translate-y-[-4px] transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
            >
              <div className="space-y-5">
                {/* Icon Wrapper */}
                <div className="w-14 h-14 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  {value.icon}
                </div>
                
                {/* Value Text */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-zinc-900 group-hover:text-red-600 transition-colors duration-300">
                    {value.title}
                  </h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">
                    {value.description}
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
