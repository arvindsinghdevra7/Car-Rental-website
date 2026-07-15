import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useBooking } from '@/context/BookingContext';

export default function WhatsAppButton() {
  const { settings } = useBooking();
  
  // Dynamic WhatsApp configurations
  const message = encodeURIComponent(settings.whatsappMessage);
  const whatsappUrl = `https://wa.me/${settings.whatsappNumber}?text=${message}`;

  return (
    <div className="fixed bottom-20 right-6 z-50 flex items-center group">

      {/* Dynamic Hover Tooltip Label */}
      <span className="mr-3 bg-zinc-950/95 backdrop-blur text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-lg border border-zinc-800 tracking-wide whitespace-nowrap">
        {settings.whatsappTooltip}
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
