'use client';

import Link from 'next/link';
import Image from 'next/image';
import { MdLocationOn, MdPhone, MdEmail } from 'react-icons/md';
import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { useBooking } from '@/context/BookingContext';

export default function Footer() {
  const { settings } = useBooking();

  return (
    <footer className="bg-[#0f1115] text-white border-t border-zinc-800/40 pt-16 pb-8 relative overflow-hidden">

      {/* Decorative Glow */}
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-red-600/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">

        {/* Footer Top Grid - 4 Well-Organized Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 items-start">

          {/* Column 1: Brand Info */}
          <div className="space-y-4 text-center sm:text-left">
            <Link href="/" className="inline-block bg-white/95 px-4 py-2.5 rounded-xl shadow-sm hover:bg-white transition-colors">
              <Image
                src="/ParthCarRental_logo_v2.png"
                alt="ParthCarRental Logo"
                width={200}
                height={70}
                className="w-44 h-auto object-contain"
              />
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-xs mx-auto sm:mx-0">
              Udaipur’s trusted car &amp; bike rental service. Premium self-drive cars, royal wedding fleets, on-time airport taxis, and two-wheelers.
            </p>
            {/* Social Icons */}
            <div className="flex gap-4 justify-center sm:justify-start pt-2">
              {settings.facebookUrl && (
                <a href={settings.facebookUrl} target="_blank" rel="noopener noreferrer" className="bg-zinc-900 hover:bg-red-600 p-2.5 rounded-full transition-colors duration-300">
                  <FaFacebook size={18} />
                </a>
              )}
              {settings.instagramUrl && (
                <a href={settings.instagramUrl} target="_blank" rel="noopener noreferrer" className="bg-zinc-900 hover:bg-red-600 p-2.5 rounded-full transition-colors duration-300">
                  <FaInstagram size={18} />
                </a>
              )}
              <a 
                href={`https://wa.me/${(settings.whatsapp || settings.phone || '919352335772').replace(/[^0-9]/g, '')}`} 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="WhatsApp"
                className="bg-zinc-900 hover:bg-[#25D366] text-white p-2.5 rounded-full transition-colors duration-300"
              >
                <FaWhatsapp size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Our Rental Services (Airport, Wedding, Bikes, Self-Drive) */}
          <div className="space-y-4 text-center sm:text-left">
            <div className="h-8 flex items-center justify-center sm:justify-start">
              <h4 className="text-xs uppercase font-extrabold tracking-widest text-zinc-300 flex items-center gap-1.5">
                Our Services
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block"></span>
              </h4>
            </div>
            <ul className="space-y-2.5 text-zinc-400 text-sm pt-2">
              <li>
                <Link href="/udaipur-airport-taxi" className="hover:text-red-500 transition-colors duration-200 flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-red-500 font-bold">›</span>
                  <span className="font-semibold text-zinc-200 hover:text-red-500">Airport Taxi Udaipur</span>
                </Link>
              </li>
              <li>
                <Link href="/wedding-car-rental-udaipur" className="hover:text-red-500 transition-colors duration-200 flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-red-500 font-bold">›</span>
                  <span className="font-semibold text-zinc-200 hover:text-red-500">Wedding Car Rental</span>
                </Link>
              </li>
              <li>
                <Link href="/cars?category=Bike" className="hover:text-red-500 transition-colors duration-200 flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-red-500 font-bold">›</span>
                  <span className="font-semibold text-zinc-200 hover:text-red-500">Bike &amp; Scooter Rental</span>
                </Link>
              </li>
              <li>
                <Link href="/cars?category=Cars" className="hover:text-red-500 transition-colors duration-200 flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-red-500 font-bold">›</span>
                  <span>Self Drive Cars</span>
                </Link>
              </li>
              <li>
                <Link href="/cars" className="hover:text-red-500 transition-colors duration-200 flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-red-500 font-bold">›</span>
                  <span>Taxi With Chauffeur</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links (Exact Same as Navbar) */}
          <div className="space-y-4 text-center sm:text-left">
            <div className="h-8 flex items-center justify-center sm:justify-start">
              <h4 className="text-xs uppercase font-extrabold tracking-widest text-zinc-300 flex items-center gap-1.5">
                Quick Links
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block"></span>
              </h4>
            </div>
            <ul className="space-y-2.5 text-zinc-400 text-sm pt-2">
              <li>
                <Link href="/" className="hover:text-red-500 transition-colors duration-200">Home</Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-red-500 transition-colors duration-200">About Us</Link>
              </li>
              <li>
                <Link href="/cars" className="hover:text-red-500 transition-colors duration-200">Cars</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-red-500 transition-colors duration-200">Services</Link>
              </li>
              <li>
                <Link href="/tours" className="hover:text-red-500 transition-colors duration-200">Day Tours</Link>
              </li>
              <li>
                <Link href="/tour-packages" className="hover:text-red-500 transition-colors duration-200">Tour Packages</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-red-500 transition-colors duration-200">Blog</Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-red-500 transition-colors duration-200">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Hours */}
          <div className="space-y-4 text-center sm:text-left">
            <div className="h-8 flex items-center justify-center sm:justify-start">
              <h4 className="text-xs uppercase font-extrabold tracking-widest text-zinc-300 flex items-center gap-1.5">
                Contact &amp; Support
                <span className="w-1.5 h-1.5 rounded-full bg-red-600 inline-block"></span>
              </h4>
            </div>
            <ul className="space-y-3 text-zinc-400 text-sm pt-2">
              <li className="flex items-start justify-center sm:justify-start gap-3">
                <MdLocationOn size={20} className="text-red-500 shrink-0 mt-0.5" />
                <span className="text-left max-w-[250px] sm:max-w-none">{settings.address}</span>
              </li>
              <li className="flex items-center justify-center sm:justify-start gap-3">
                <MdPhone size={18} className="text-red-500 shrink-0" />
                <a href={`tel:${settings.phone.replace(/\s+/g, '')}`} className="hover:text-red-500 transition-colors duration-200">{settings.phone}</a>
              </li>
              <li className="flex items-center justify-center sm:justify-start gap-3">
                <MdEmail size={18} className="text-red-500 shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-red-500 transition-colors duration-200">{settings.email}</a>
              </li>
            </ul>
            <div className="pt-2 border-t border-zinc-900">
              <p className="text-xs text-zinc-400 font-medium">{settings.timings}</p>
              <p className="text-red-400 text-[11px] font-bold uppercase tracking-wider pt-1">⚠️ 24/7 Roadside breakdown support</p>
            </div>
          </div>

        </div>

        {/* Footer Bottom Block */}
        <div className="border-t border-zinc-900 pt-8 mt-12 flex flex-col sm:flex-row justify-between items-center gap-4 text-zinc-500 text-xs px-1">
          <p>© {new Date().getFullYear()} ParthCarRental. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="/privacy-policy" className="hover:text-zinc-300 transition-colors duration-200">Privacy Policy</a>
            <a href="/terms-and-conditions" className="hover:text-zinc-300 transition-colors duration-200">Terms &amp; Conditions</a>
            <a href="/sitemap-html" className="hover:text-zinc-300 transition-colors duration-200">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
