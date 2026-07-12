'use client';

import { FaPhoneAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function CarsCta({ 
  title = "Not sure which car to choose?", 
  subtitle = "Call our Rajasthan local tour expert for instant booking guidance and custom packages." 
}) {
  return (
    <section className="py-12 bg-[#f5f3ef] border-t border-zinc-200/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Banner container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white border border-zinc-200/80 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-[0_4px_20px_rgba(0,0,0,0.01)]"
        >
          {/* Text Content */}
          <div className="text-center md:text-left space-y-2">
            <h3 className="text-lg sm:text-xl font-bold text-zinc-900">
              {title}
            </h3>
            <p className="text-zinc-500 text-xs sm:text-sm">
              {subtitle}
            </p>
          </div>

          {/* Call Trigger Button */}
          <a
            href="tel:+919876543210"
            className="flex items-center gap-2.5 bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3 rounded-xl shadow-md hover:shadow-red-600/10 hover:scale-105 transition-all duration-300 cursor-pointer text-sm"
          >
            <FaPhoneAlt size={14} />
            <span>Call Expert Guidance</span>
          </a>

        </motion.div>

      </div>
    </section>
  );
}
