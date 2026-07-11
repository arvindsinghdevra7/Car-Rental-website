import { MdEmail, MdPhone } from 'react-icons/md';
import { FaFacebook, FaInstagram } from 'react-icons/fa';

export default function TopBar() {
  return (
    <div className="bg-red-600 text-white text-sm px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Left — Email & Phone */}
        <div className="flex items-center gap-6">
          <a href="mailto:info@parthcarrental.com" className="flex items-center gap-2 hover:text-gray-200 transition">
            <MdEmail size={16} />
            info@parthcarrental.com
          </a>
          <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-gray-200 transition">
            <MdPhone size={16} />
            +91 98765 43210
          </a>
        </div>

        {/* Right — Social Icons */}
        <div className="flex items-center gap-4">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-200 transition">
            <FaFacebook size={18} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-gray-200 transition">
            <FaInstagram size={18} />
          </a>
        </div>

      </div>
    </div>
  );
}
