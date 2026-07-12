'use client';

import { motion } from 'framer-motion';
import { FaQuoteLeft, FaQuoteRight } from 'react-icons/fa';

export default function FounderMessage() {
  return (
    <section className="py-16 sm:py-24 bg-[#f5f3ef] text-zinc-900 overflow-hidden border-t border-zinc-200/40">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative text-center">
        
        {/* Quote watermark icon */}
        <div className="flex justify-center mb-6">
          <FaQuoteLeft className="text-red-600/10 text-6xl sm:text-7xl" />
        </div>

        {/* Message Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="space-y-6"
        >
          <blockquote className="text-xl sm:text-3xl font-bold italic tracking-tight text-zinc-800 leading-snug max-w-3xl mx-auto">
            "Our goal is simple: to make premium car rentals as transparent and friendly as borrowing a car from a friend, but with the quality, hygiene, and roadside support of a 5-star service."
          </blockquote>
          
          <div className="space-y-1">
            <h4 className="text-base sm:text-lg font-extrabold uppercase text-zinc-900 tracking-wider">
              Jaswant Singh Devra
            </h4>
            <p className="text-zinc-400 text-xs font-semibold uppercase tracking-widest">
              Founder & CEO, ParthCarRental
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
