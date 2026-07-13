'use client';

import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function WhatsAppButton() {
  // Pre-filled WhatsApp message template
  const phoneNumber = '918619221676'; // User can replace this with their actual business number
  const message = encodeURIComponent('Hello Parth Rental, I would like to inquire about renting a vehicle in Udaipur.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center group">

      {/* Dynamic Hover Tooltip Label */}
      <span className="mr-3 bg-zinc-950/95 backdrop-blur text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg border border-zinc-800 tracking-wide whitespace-nowrap">
        Chat on WhatsApp
      </span>

      {/* WhatsApp Button Wrapper */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="relative bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-[0_8px_30px_rgba(37,211,102,0.4)] flex items-center justify-center cursor-pointer transition-colors duration-300"
        title="Chat on WhatsApp"
      >
        {/* Pulsing Outer Ring Glow */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-ping opacity-75"></span>

        {/* Main Icon */}
        <FaWhatsapp size={26} className="relative z-10" />
      </motion.a>

    </div>
  );
}
