'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { FaUserFriends, FaWhatsapp, FaShieldAlt, FaRibbon, FaCrown } from 'react-icons/fa';
import { useBooking } from '@/context/BookingContext';

const WEDDING_FLEET = [
  {
    id: 'entry-thar',
    title: 'Mahindra Thar 4x4',
    role: 'Groom Entry & Baraat Lead',
    category: 'Baraat & Entry',
    image: 'https://res.cloudinary.com/bmndy6fe/image/upload/v1788324326/parth_rental/yvhhcxxi2kzzq60zksjr.avif',
    passengers: '4 Passengers',
    tag: 'Top Groom Choice',
    tagColor: 'bg-red-600',
    features: ['Bold Rugged Baraat Entry', 'Optional Floral Ribbon Decor', 'Uniformed Experienced Driver', 'High Road Visibility'],
    badge: 'Popular for Baraat'
  },
  {
    id: 'entry-fortuner',
    title: 'Toyota Fortuner VIP SUV',
    role: 'Bridal Doli & VIP Family Escort',
    category: 'Baraat & Entry',
    image: '/fortuner.webp',
    passengers: '6-7 Passengers',
    tag: 'VIP Luxury Escort',
    tagColor: 'bg-zinc-900',
    features: ['Royal Palace Entrance Presence', 'Plush Leather Reclining Seats', 'Dual-Zone Air Conditioning', 'Grand Doli Setup Compatible'],
    badge: 'Doli & VIP Escort'
  },
  {
    id: 'scorpio-classic',
    title: 'Mahindra Scorpio Classic',
    role: 'Baraat Convoy & Family VIP',
    category: 'Baraat & Entry',
    image: 'https://res.cloudinary.com/bmndy6fe/image/upload/v1788324772/parth_rental/aioz81zyfpw9qsemgp0j.avif',
    passengers: '7 Passengers',
    tag: 'Baraat Convoy',
    tagColor: 'bg-amber-600',
    features: ['Commanding Convoy Presence', 'Spacious 7-Passenger Layout', 'Powerful Chilled Dual AC', 'Muscular Road Stance'],
    badge: 'Baraat Convoy'
  },
  {
    id: 'safari-suv',
    title: 'TATA Safari',
    role: 'VIP Family & Executive Escort',
    category: 'Baraat & Entry',
    image: 'https://res.cloudinary.com/bmndy6fe/image/upload/v1788324916/parth_rental/ohni9hthajyoxgx85mhu.avif',
    passengers: '7 Passengers',
    tag: 'Executive SUV',
    tagColor: 'bg-purple-700',
    features: ['Plush Captain Leather Seats', 'Smooth Highway & Resort Transit', 'Advanced Safety & Ride', 'Uniformed Chauffeur'],
    badge: 'VIP Family SUV'
  },
  {
    id: 'guest-ertiga',
    title: 'Maruti Suzuki Ertiga',
    role: 'Family & Relatives Transfers',
    category: 'Family & Guests',
    image: 'https://res.cloudinary.com/bmndy6fe/image/upload/v1788324220/parth_rental/cuxpc7fgdotl7mymtyx1.png',
    passengers: '7 Passengers',
    tag: 'Family Favorite',
    tagColor: 'bg-emerald-600',
    features: ['Comfortable Long Ritual Drives', 'Generous Saree/Sherwani Legroom', 'Rear Roof AC Vents', 'Ample Luggage Capacity'],
    badge: 'Guest Logistics'
  },
  {
    id: 'creta-suv',
    title: 'Hyundai Creta',
    role: 'Rituals & Personal Escort',
    category: 'Family & Guests',
    image: '/creta.webp',
    passengers: '5 Passengers',
    tag: 'Personal Escort',
    tagColor: 'bg-teal-700',
    features: ['Chilled Climate Control', 'High Ground Clearance', 'Smooth Highway Drive', 'Personal Assistant Cab'],
    badge: 'VIP Escort'
  },
  {
    id: 'guest-dzire',
    title: 'Maruti Suzuki Dzire',
    role: 'Airport & Hotel Shuttle for Guests',
    category: 'Family & Guests',
    image: 'https://res.cloudinary.com/bmndy6fe/image/upload/v1788324613/parth_rental/uxmgg8byineai2calnqi.png',
    passengers: '4 Passengers',
    tag: 'Cost-Effective Fleet',
    tagColor: 'bg-blue-600',
    features: ['Smooth Airport Pickup/Drop', 'Chilled Air Conditioning', 'Fuel-Efficient Multi-Trip Fleet', 'Punctual Shuttles'],
    badge: 'Airport Shuttles'
  }
];

export default function WeddingFleet() {
  const { settings } = useBooking();
  const phone = settings?.phone || '+91 93523 35772';
  const rawPhone = phone.replace(/[^0-9]/g, '');

  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Baraat & Entry', 'Family & Guests'];

  const filteredFleet = activeCategory === 'All' 
    ? WEDDING_FLEET 
    : WEDDING_FLEET.filter(v => v.category === activeCategory);

  return (
    <section className="py-12 sm:py-20 md:py-24 bg-[#fbfbfa] text-zinc-900 border-t border-zinc-200/80 relative">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14 space-y-2 sm:space-y-3">
          <span className="text-red-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">
            Curated Wedding Fleet
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            Vehicles Handpicked for Royal Wedding Entrances
          </h2>
          <div className="w-16 h-[3px] bg-red-600 mx-auto mt-2"></div>
          <p className="text-zinc-600 text-xs sm:text-base font-medium pt-1.5 leading-relaxed max-w-2xl mx-auto px-2">
            From royal Baraat Thars and VIP Fortuners to Scorpio convoys and guest multi-car fleets — every vehicle is mechanically certified with formal uniformed chauffeurs.
          </p>

          {/* Category Filter Pills */}
          <div className="flex items-center justify-start sm:justify-center gap-1.5 sm:gap-2 pt-3 overflow-x-auto scrollbar-none pb-1 -mx-2.5 px-2.5 sm:mx-0 sm:px-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? 'bg-zinc-900 text-white shadow-md'
                    : 'bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-400 hover:text-zinc-900'
                }`}
              >
                {cat === 'All' ? `All Wedding Fleet (${WEDDING_FLEET.length})` : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Fleet Grid: 2 columns on mobile, 4 columns on desktop */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 md:gap-6 mb-12">
          {filteredFleet.map((vehicle, index) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.04 }}
              className="bg-white border border-zinc-200 rounded-xl sm:rounded-2xl overflow-hidden hover:shadow-xl hover:border-red-600/40 transition-all duration-300 flex flex-col group shadow-sm justify-between"
            >
              {/* Image & Badge Box */}
              <div className="relative h-32 sm:h-48 bg-white flex items-center justify-center p-2 sm:p-4 border-b border-zinc-100">
                <span className={`absolute top-1.5 left-1.5 sm:top-3 sm:left-3 ${vehicle.tagColor} text-white text-[7px] sm:text-[9px] font-extrabold uppercase tracking-wider px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full shadow-sm z-10 truncate max-w-[95px] sm:max-w-none`}>
                  {vehicle.tag}
                </span>

                <div className="relative w-full h-full flex items-center justify-center pt-2 sm:pt-3">
                  <Image
                    src={vehicle.image}
                    alt={vehicle.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-contain group-hover:scale-105 transition-transform duration-500 p-1 sm:p-2"
                  />
                </div>
              </div>

              {/* Card Details */}
              <div className="p-2.5 sm:p-4 md:p-5 flex flex-col flex-grow justify-between space-y-2 sm:space-y-3">
                <div>
                  <span className="text-[9px] sm:text-[11px] font-bold text-red-600 uppercase tracking-wider block truncate">
                    {vehicle.role}
                  </span>
                  <h3 className="text-xs sm:text-base md:text-lg font-extrabold text-zinc-900 group-hover:text-red-600 transition-colors leading-tight mt-0.5 truncate">
                    {vehicle.title}
                  </h3>

                  <div className="flex items-center gap-1 sm:gap-2 text-[9px] sm:text-xs font-semibold text-zinc-600 py-1 sm:py-1.5 border-y border-zinc-100 my-1.5 sm:my-2">
                    <span className="flex items-center gap-1">
                      <FaUserFriends className="text-red-500 shrink-0" />
                      <span>{vehicle.passengers}</span>
                    </span>
                    <span className="text-zinc-300">•</span>
                    <span className="flex items-center gap-1 truncate">
                      <FaRibbon className="text-amber-500 shrink-0" />
                      <span className="truncate">{vehicle.badge}</span>
                    </span>
                  </div>

                  {/* Feature Bullet Points (2 on mobile, all on desktop) */}
                  <ul className="space-y-1 text-[9px] sm:text-xs text-zinc-600">
                    {vehicle.features.slice(0, 2).map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-1">
                        <FaShieldAlt className="text-green-600 shrink-0 text-[8px] sm:text-[10px]" />
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Book Vehicle Button */}
                <div className="pt-1 sm:pt-2">
                  <a
                    href={`https://wa.me/${rawPhone}?text=${encodeURIComponent(`Hello Parth Rental, I want to inquire about renting ${vehicle.title} (${vehicle.role}) for a wedding event in Udaipur.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 bg-zinc-900 hover:bg-red-600 active:scale-[0.99] text-white font-extrabold py-2 sm:py-2.5 px-2 rounded-lg sm:rounded-xl text-[10px] sm:text-xs uppercase tracking-wider transition-all duration-200 shadow-sm mt-auto"
                  >
                    <FaWhatsapp size={13} />
                    <span>Inquire Vehicle</span>
                  </a>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Bulk Booking Note Box */}
        <div className="bg-gradient-to-r from-zinc-900 via-zinc-950 to-zinc-900 text-white rounded-2xl p-5 sm:p-8 border border-zinc-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-extrabold uppercase tracking-widest">
              <FaCrown /> Large Gathering Logistics
            </div>
            <h4 className="text-lg sm:text-2xl font-black text-white">
              Planning 10+ Vehicles for Baraat & Guest Convoys?
            </h4>
            <p className="text-zinc-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
              We coordinate full guest fleets including multiple Innovas, Sedans, and luxury Tempo Travellers with live GPS tracking and dedicated fleet supervisors.
            </p>
          </div>

          <a
            href={`https://wa.me/${rawPhone}?text=${encodeURIComponent('Hello Parth Rental, I need bulk car fleet booking (10+ vehicles) for a destination wedding in Udaipur. Please provide a custom coordinator package.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-lg transition-all"
          >
            <FaWhatsapp size={16} />
            <span>Discuss Bulk Fleet</span>
          </a>
        </div>

      </div>
    </section>
  );
}
