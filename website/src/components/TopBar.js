import { MdEmail, MdPhone } from 'react-icons/md';
import { FaFacebook, FaInstagram } from 'react-icons/fa';
import { useBooking } from '@/context/BookingContext';

export default function TopBar() {
  const { settings } = useBooking();

  return (
    <div className="bg-red-600 text-white text-xs sm:text-sm px-4 sm:px-6 py-3 sm:py-4">
      <div className="max-w-7xl mx-auto flex justify-center sm:justify-between items-center">

        {/* Left — Email & Phone (Mobile par side-by-side with smaller font) */}
        <div className="flex flex-row items-center justify-center gap-2 sm:gap-6 w-full sm:w-auto text-[10px] xs:text-[11px] sm:text-sm">
          <a href={`mailto:${settings.email}`} className="flex items-center gap-1 hover:text-gray-200 transition">
            <MdEmail className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
            <span className="whitespace-nowrap">{settings.email}</span>
          </a>

          {/* Ek chota divider line */}
          <span className="inline-block text-white/40">|</span>

          <a href={`tel:${settings.phone.replace(/\s+/g, '')}`} className="flex items-center gap-1 hover:text-gray-200 transition">
            <MdPhone className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
            <span className="whitespace-nowrap">{settings.phone}</span>
          </a>
        </div>

        {/* Right — Social Icons (Mobile phone par pure 'hidden' rahega, sm:flex se desktop par dikhega) */}
        <div className="hidden sm:flex items-center gap-4">
          {settings.facebookUrl && (
            <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gray-200 transition">
              <FaFacebook size={18} />
            </a>
          )}
          {settings.instagramUrl && (
            <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gray-200 transition">
              <FaInstagram size={18} />
            </a>
          )}
        </div>

      </div>
    </div>
  );
}