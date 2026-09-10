'use client';

import { useBooking } from '@/context/BookingContext';
import { FaPhoneAlt, FaWhatsapp, FaCrown } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function WeddingCta() {
  const { settings } = useBooking();
  const phone = settings?.phone || '+91 93523 35772';
  const rawPhone = phone.replace(/[^0-9]/g, '');

  return (
    <section className="py-12 sm:py-16 bg-[#f5f3ef] border-t border-zinc-200/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

        {/* Banner Card Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-zinc-950 text-white border border-zinc-900 rounded-2xl py-10 sm:py-12 px-6 sm:px-12 text-center md:text-left flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl relative overflow-hidden"
        >
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-600/15 rounded-full blur-3xl pointer-events-none"></div>

          {/* Text block */}
          <div className="space-y-3 max-w-2xl relative z-10">
            <span className="text-amber-400 text-xs font-black uppercase tracking-widest flex items-center justify-center md:justify-start gap-1.5">
              <FaCrown /> Royal Wedding Logistics
            </span>
            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Ready to Book Your Udaipur Wedding Cars?
            </h3>
            <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed">
              Connect directly with our dedicated wedding transport manager. Get instant customized quotes for Baraat entries, guest shuttles, and multi-day packages.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto shrink-0 relative z-10">
            <a
              href={`https://wa.me/${rawPhone}?text=${encodeURIComponent('Hello Parth Car Rental, I want to discuss car rental booking for a wedding in Udaipur.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-extrabold px-6 py-3.5 rounded-xl shadow-lg transition-all duration-300 text-xs sm:text-sm uppercase tracking-wider"
            >
              <FaWhatsapp size={16} />
              <span>WhatsApp Planner</span>
            </a>
            <a
              href={`tel:${rawPhone}`}
              className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-6 py-3.5 rounded-xl transition-all duration-300 text-xs sm:text-sm"
            >
              <FaPhoneAlt size={12} className="text-red-400" />
              <span>{phone}</span>
            </a>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
