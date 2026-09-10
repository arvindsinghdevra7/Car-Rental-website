'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaCar, FaUserTie, FaPlaneArrival, FaGlassCheers, FaArrowRight } from 'react-icons/fa';

const SERVICES = [
  {
    id: 1,
    title: 'Self-Drive Rentals',
    description: 'Enjoy absolute freedom of travel. Pick up the keys, select your favorite SUV or hatchback, and explore Rajasthan at your own pace with unlimited kilometers options.',
    icon: <FaCar className="text-3xl text-red-600" />,
    link: '/cars',
    linkText: 'Browse Fleet'
  },
  {
    id: 2,
    title: 'Chauffeur Driven Tours',
    description: 'Sit back and relax. Our professional, highly experienced local Rajasthan chauffeurs will guide you safely through historical spots, lakes, and desert routes.',
    icon: <FaUserTie className="text-3xl text-red-600" />,
    link: '/tours',
    linkText: 'View Day Tours'
  },
  {
    id: 3,
    title: 'Airport Transfer Services',
    description: 'Timely airport pick and drop services to guarantee zero stress. Our drivers will monitor your flight schedule to coordinate terminal greetings and direct hotel drops.',
    icon: <FaPlaneArrival className="text-3xl text-red-600" />,
    link: '/udaipur-airport-taxi',
    linkText: 'Airport Taxi Rates'
  },
  {
    id: 4,
    title: 'Wedding & Event Rentals',
    description: 'Make your special occasion extra luxurious. Rent premium vehicles like Mahindra Thar and Toyota Fortuner for grand entrances, corporate VIPs, and special wedding delegations.',
    icon: <FaGlassCheers className="text-3xl text-red-600" />,
    link: '/wedding-car-rental-udaipur',
    linkText: 'Wedding Packages'
  }
];

export default function ServicesList() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-12 sm:py-20 bg-[#fbfbfa] text-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 space-y-2 sm:space-y-3"
        >
          <p className="text-red-600 uppercase tracking-widest text-xs sm:text-sm font-bold">WHAT WE OFFER</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">Our Professional Services</h2>
          <div className="w-12 sm:w-16 h-[3px] bg-red-600 mx-auto mt-2 sm:mt-4"></div>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
        >
          {SERVICES.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="bg-white border border-zinc-200/80 p-6 sm:p-8 rounded-2xl flex flex-col justify-between group hover:border-red-600/30 hover:translate-y-[-4px] transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
            >
              <div className="space-y-5">
                {/* Icon Container */}
                <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center transition-transform duration-300 group-hover:scale-105 shrink-0">
                  {service.icon}
                </div>
                
                {/* Content Block */}
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-zinc-900 group-hover:text-red-600 transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="pt-5 mt-4 border-t border-zinc-100">
                <Link
                  href={service.link}
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-red-600 hover:text-red-700 uppercase tracking-wider group/link"
                >
                  <span>{service.linkText}</span>
                  <FaArrowRight size={10} className="group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
