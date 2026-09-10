'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaUserFriends, 
  FaWhatsapp, 
  FaShieldAlt, 
  FaTimes, 
  FaCalendarAlt, 
  FaClock, 
  FaPlane, 
  FaMapMarkerAlt, 
  FaUser, 
  FaPhoneAlt, 
  FaCar,
  FaCheck
} from 'react-icons/fa';
import { useBooking } from '@/context/BookingContext';

const FLEET_VEHICLES = [
  {
    id: 'dzire',
    title: 'Maruti Suzuki Dzire',
    type: 'Sedan',
    category: 'Sedan',
    image: 'https://res.cloudinary.com/bmndy6fe/image/upload/v1788324613/parth_rental/uxmgg8byineai2calnqi.png',
    passengers: '4 Passengers',
    tag: 'Most Popular',
    tagColor: 'bg-red-600',
    features: ['Chilled AC', 'Rear Legroom', 'Sanitized Cabin', 'Chauffeur Driven'],
    popularFor: 'Couples, solo & business visits'
  },
  {
    id: 'ertiga',
    title: 'Maruti Suzuki Ertiga',
    type: 'MUV',
    category: 'MUV',
    image: 'https://res.cloudinary.com/bmndy6fe/image/upload/v1788324220/parth_rental/cuxpc7fgdotl7mymtyx1.png',
    passengers: '7 Passengers',
    tag: 'Best for Families',
    tagColor: 'bg-emerald-600',
    features: ['Dual Roof AC', '7-Seater Space', 'Luggage Carrier', 'Highway Drive'],
    popularFor: 'Family vacations & group transfers'
  },
  {
    id: 'creta',
    title: 'Hyundai Creta',
    type: 'SUV',
    category: 'SUV',
    image: '/creta.webp',
    passengers: '5 Passengers',
    tag: 'Comfort SUV',
    tagColor: 'bg-zinc-900',
    features: ['High Clearance', 'Plush Seats', 'Silent Cabin', 'Climate Control'],
    popularFor: 'Luxury seekers & small families'
  },
  {
    id: 'swift',
    title: 'Maruti Swift',
    type: 'Sedan',
    category: 'Sedan',
    image: 'https://res.cloudinary.com/bmndy6fe/image/upload/v1788323953/parth_rental/vum0ivdcdybpdmpv2yyy.png',
    passengers: '4 Passengers',
    tag: 'Most Economical',
    tagColor: 'bg-blue-600',
    features: ['Budget Fare', 'Chilled AC', 'Quick Hotel Drop', 'Smooth Transit'],
    popularFor: 'Solo tourists & quick city drop'
  },
  {
    id: 'scorpio',
    title: 'Mahindra Scorpio Classic',
    type: 'SUV',
    category: 'SUV',
    image: 'https://res.cloudinary.com/bmndy6fe/image/upload/v1788324772/parth_rental/aioz81zyfpw9qsemgp0j.avif',
    passengers: '7 Passengers',
    tag: 'Power & Space',
    tagColor: 'bg-amber-600',
    features: ['Bold Presence', '7-Passenger Cabin', 'Dual AC', 'Rugged Ride'],
    popularFor: 'Groups & royal arrival'
  },
  {
    id: 'safari',
    title: 'TATA Safari',
    type: 'SUV',
    category: 'SUV',
    image: 'https://res.cloudinary.com/bmndy6fe/image/upload/v1788324916/parth_rental/ohni9hthajyoxgx85mhu.avif',
    passengers: '7 Passengers',
    tag: 'VIP / Luxury',
    tagColor: 'bg-gradient-to-r from-red-600 to-amber-600',
    features: ['Plush Leather Seats', 'Palace Arrival', 'VIP Comfort', 'Uniformed Chauffeur'],
    popularFor: 'VIP delegates & luxury palace stays'
  },
  {
    id: 'thar',
    title: 'Mahindra Thar',
    type: 'SUV 4x4',
    category: 'SUV',
    image: 'https://res.cloudinary.com/bmndy6fe/image/upload/v1788324326/parth_rental/yvhhcxxi2kzzq60zksjr.avif',
    passengers: '4 Passengers',
    tag: 'Adventure & Style',
    tagColor: 'bg-rose-600',
    features: ['4x4 Heritage Style', 'Eye Catcher', 'High Clearance', 'Chilled AC'],
    popularFor: 'Young travellers & royal style'
  },
  {
    id: 'fronx',
    title: 'Maruti Suzuki Fronx',
    type: 'SUV',
    category: 'SUV',
    image: 'https://res.cloudinary.com/bmndy6fe/image/upload/v1788323771/parth_rental/xampvpxhizto6rgcrbpd.webp',
    passengers: '5 Passengers',
    tag: 'Modern Crossover',
    tagColor: 'bg-teal-700',
    features: ['Sporty Design', 'Smooth Suspension', 'Luggage Boot', 'Refined Ride'],
    popularFor: 'City hotel transfers & couples'
  }
];

const POPULAR_DESTINATIONS = [
  'City Palace / Lake Pichola Hotels',
  'Fateh Sagar Lake & Old City Area',
  'Udaipur City Railway Station / Bus Stand',
  'Chittor Road & Nakoda Nagar Hotels',
  'Bhuwana / Sukher / Celebration Mall Area',
  'Sector 14 / Goverdhan Vilas / Balicha',
  'Other / Custom Hotel or Address'
];

/* =========================================================================
   AIRPORT VEHICLE BOOKING MODAL
   ========================================================================= */
function VehicleBookingModal({ vehicle, rawPhone, onClose }) {
  const [destinationOption, setDestinationOption] = useState(POPULAR_DESTINATIONS[0]);
  const [customDestination, setCustomDestination] = useState('');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    flightNo: '',
    passengers: vehicle?.passengers?.split(' ')[0] || '4'
  });

  const isCustom = destinationOption === 'Other / Custom Hotel or Address';

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const finalDest = isCustom ? customDestination.trim() : destinationOption;
    if (isCustom && !finalDest) {
      alert('Please enter your hotel or drop location.');
      return;
    }

    const msg = 
      `*Udaipur Airport Taxi Booking Request* 🚖\n` +
      `-----------------------------------\n` +
      `🚗 *Vehicle:* ${vehicle.title} (${vehicle.type})\n` +
      `📍 *Pickup:* Maharana Pratap Airport (UDR)\n` +
      `🏁 *Drop Location:* ${finalDest}\n` +
      `👤 *Passenger Name:* ${form.name}\n` +
      `📞 *Phone:* ${form.phone}\n` +
      `📅 *Date:* ${form.date || 'Not specified'}\n` +
      `⏰ *Pickup Time:* ${form.time || 'Not specified'}\n` +
      `✈️ *Flight No:* ${form.flightNo || 'Will share later'}\n` +
      `👥 *Passengers:* ${form.passengers}\n` +
      `-----------------------------------\n` +
      `Hello Parth Rental, please confirm vehicle availability and fare quote.`;

    window.open(`https://wa.me/${rawPhone}?text=${encodeURIComponent(msg)}`, '_blank');
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4" role="dialog" aria-modal="true">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-zinc-900/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[92vh] overflow-y-auto z-10 border border-zinc-100 flex flex-col"
      >
        <div className="bg-zinc-900 text-white px-4 py-3.5 sm:px-5 sm:py-4 rounded-t-2xl flex items-center justify-between sticky top-0 z-20 shadow-sm">
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            <div className="relative w-12 h-10 sm:w-14 sm:h-11 bg-white/10 rounded-lg p-1 flex items-center justify-center shrink-0">
              <Image 
                src={vehicle.image} 
                alt={vehicle.title} 
                width={56} 
                height={44} 
                className="object-contain max-h-9" 
              />
            </div>
            <div className="min-w-0">
              <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-red-400 block truncate">
                Airport Transfer
              </span>
              <h3 className="text-sm sm:text-base font-black tracking-tight text-white leading-tight truncate">
                {vehicle.title}
              </h3>
              <p className="text-[10px] sm:text-[11px] text-zinc-400 font-medium">
                {vehicle.type} · {vehicle.passengers}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="text-zinc-400 hover:text-white p-2 rounded-lg hover:bg-zinc-800 transition-colors shrink-0 ml-2 cursor-pointer"
          >
            <FaTimes size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-3 sm:space-y-4">
          <div>
            <label className="block text-xs font-bold text-zinc-700 mb-1 flex items-center gap-1.5">
              <FaMapMarkerAlt className="text-red-600" size={12} />
              <span>Where should we drop you? *</span>
            </label>
            <select
              value={destinationOption}
              onChange={(e) => setDestinationOption(e.target.value)}
              className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2.5 sm:px-3.5 text-xs sm:text-sm font-semibold text-zinc-800 focus:outline-none focus:border-red-600 focus:bg-white transition-all cursor-pointer"
            >
              {POPULAR_DESTINATIONS.map((dest) => (
                <option key={dest} value={dest}>{dest}</option>
              ))}
            </select>

            {isCustom && (
              <input
                type="text"
                placeholder="Enter hotel name, resort or exact address..."
                value={customDestination}
                onChange={(e) => setCustomDestination(e.target.value)}
                required
                className="w-full mt-2 bg-zinc-50 border border-red-300 focus:border-red-600 rounded-xl px-3 py-2.5 sm:px-3.5 text-xs sm:text-sm font-semibold text-zinc-800 focus:outline-none focus:bg-white transition-all"
              />
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1 flex items-center gap-1.5">
                <FaUser className="text-zinc-400" size={11} />
                <span>Your Name *</span>
              </label>
              <input
                type="text"
                name="name"
                placeholder="e.g. Rahul Sharma"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2.5 sm:px-3.5 text-xs sm:text-sm font-semibold text-zinc-800 focus:outline-none focus:border-red-600 focus:bg-white transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1 flex items-center gap-1.5">
                <FaPhoneAlt className="text-zinc-400" size={11} />
                <span>WhatsApp / Phone *</span>
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="e.g. 9876543210"
                required
                value={form.phone}
                onChange={handleChange}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2.5 sm:px-3.5 text-xs sm:text-sm font-semibold text-zinc-800 focus:outline-none focus:border-red-600 focus:bg-white transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1 flex items-center gap-1.5">
                <FaCalendarAlt className="text-zinc-400" size={11} />
                <span>Arrival Date *</span>
              </label>
              <input
                type="date"
                name="date"
                required
                value={form.date}
                onChange={handleChange}
                min={new Date().toISOString().split('T')[0]}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2.5 sm:px-3.5 text-xs sm:text-sm font-semibold text-zinc-800 focus:outline-none focus:border-red-600 focus:bg-white transition-all cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1 flex items-center gap-1.5">
                <FaClock className="text-zinc-400" size={11} />
                <span>Pickup Time *</span>
              </label>
              <input
                type="time"
                name="time"
                required
                value={form.time}
                onChange={handleChange}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2.5 sm:px-3.5 text-xs sm:text-sm font-semibold text-zinc-800 focus:outline-none focus:border-red-600 focus:bg-white transition-all cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1 flex items-center gap-1.5">
                <FaPlane className="text-zinc-400" size={11} />
                <span>Flight No. (Optional)</span>
              </label>
              <input
                type="text"
                name="flightNo"
                placeholder="e.g. 6E-234 (For live tracking)"
                value={form.flightNo}
                onChange={handleChange}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2.5 sm:px-3.5 text-xs sm:text-sm font-semibold text-zinc-800 focus:outline-none focus:border-red-600 focus:bg-white transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1 flex items-center gap-1.5">
                <FaUserFriends className="text-zinc-400" size={11} />
                <span>Passengers</span>
              </label>
              <select
                name="passengers"
                value={form.passengers}
                onChange={handleChange}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-3 py-2.5 sm:px-3.5 text-xs sm:text-sm font-semibold text-zinc-800 focus:outline-none focus:border-red-600 focus:bg-white transition-all cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-amber-50/80 border border-amber-200/80 rounded-xl p-2.5 sm:p-3 text-[11px] text-amber-900 space-y-1">
            <p className="font-bold flex items-center gap-1.5 text-amber-950">
              <FaCheck className="text-green-600 text-xs shrink-0" /> Free Flight Delay Waiting & Name Placard Included
            </p>
            <p className="text-zinc-600 text-[10px] leading-relaxed">
              On submit, details will be sent to our WhatsApp team for immediate car booking confirmation.
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-[#25D366] hover:bg-[#20ba59] active:scale-[0.99] text-white font-black py-3.5 px-4 rounded-xl text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-green-600/25 transition-all duration-200 cursor-pointer"
          >
            <FaWhatsapp size={18} />
            <span>Send Details on WhatsApp</span>
          </button>
        </form>
      </motion.div>
    </div>
  );
}

/* =========================================================================
   MAIN COMPONENT (2-Column Mobile Grid for Cars)
   ========================================================================= */
export default function AirportVehicles() {
  const { settings } = useBooking();
  const phone = settings?.phone || '+91 93523 35772';
  const rawPhone = phone.replace(/[^0-9]/g, '');

  const [activeTab, setActiveTab] = useState('All');
  const [selectedVehicleForModal, setSelectedVehicleForModal] = useState(null);

  const categories = ['All', 'Sedan', 'MUV', 'SUV'];

  const filteredVehicles = activeTab === 'All' 
    ? FLEET_VEHICLES 
    : FLEET_VEHICLES.filter(v => v.category === activeTab);

  return (
    <section className="py-12 sm:py-20 bg-[#fafaf9] text-zinc-900 relative border-t border-zinc-200/60">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-12 space-y-2 sm:space-y-3">
          <span className="text-red-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">
            Our Airport Cab Fleet
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            Choose Your Airport Vehicle
          </h2>
          <div className="w-16 h-[3px] bg-red-600 mx-auto mt-2"></div>
          <p className="text-zinc-600 text-xs sm:text-base font-medium pt-1.5 leading-relaxed max-w-2xl mx-auto px-2">
            Select from our verified, clean and AC airport cabs. Click <strong>Book Now</strong> below any car to send your flight and hotel details directly on WhatsApp!
          </p>

          {/* Category Filter Pills */}
          <div className="flex items-center justify-start sm:justify-center gap-1.5 sm:gap-2 pt-3 overflow-x-auto scrollbar-none pb-1 -mx-2.5 px-2.5 sm:mx-0 sm:px-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-bold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 ${
                  activeTab === cat
                    ? 'bg-zinc-900 text-white shadow-md'
                    : 'bg-white text-zinc-600 border border-zinc-200 hover:border-zinc-400 hover:text-zinc-900'
                }`}
              >
                {cat === 'All' ? 'All Vehicles (8)' : cat === 'MUV' ? '7-Seater MUVs' : `${cat}s`}
              </button>
            ))}
          </div>
        </div>

        {/* Vehicle Cards Grid (2 columns on mobile, 4 on desktop) */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5 md:gap-6">
          {filteredVehicles.map((vehicle, index) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              className="bg-white border border-zinc-200 rounded-xl sm:rounded-2xl overflow-hidden hover:shadow-xl hover:border-red-600/40 transition-all duration-300 flex flex-col group shadow-sm justify-between"
            >
              {/* Image Box */}
              <div className="relative h-28 sm:h-44 md:h-48 bg-white flex items-center justify-center p-1.5 sm:p-3 border-b border-zinc-100">
                <span className={`absolute top-1.5 left-1.5 sm:top-3 sm:left-3 ${vehicle.tagColor} text-white text-[7px] sm:text-[9px] font-extrabold uppercase tracking-wider px-1.5 sm:px-2.5 py-0.5 rounded-full shadow-sm z-10 truncate max-w-[90px] sm:max-w-none`}>
                  {vehicle.tag}
                </span>

                <span className="absolute top-1.5 right-1.5 sm:top-3 sm:right-3 bg-zinc-100 text-zinc-700 text-[8px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-md z-10">
                  {vehicle.type}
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
                  <h3 className="text-xs sm:text-base md:text-lg font-extrabold text-zinc-900 group-hover:text-red-600 transition-colors leading-tight truncate">
                    {vehicle.title}
                  </h3>

                  {/* Passengers Badge */}
                  <div className="flex items-center gap-1 sm:gap-2 mt-1 sm:mt-1.5 text-[10px] sm:text-xs font-bold text-zinc-600">
                    <FaUserFriends className="text-red-600 shrink-0" />
                    <span>{vehicle.passengers}</span>
                  </div>

                  {/* Features List (Compact 2 features for 2-col mobile) */}
                  <ul className="mt-2 space-y-1 text-[9px] sm:text-[11px] text-zinc-600">
                    {vehicle.features.slice(0, 2).map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-1">
                        <FaShieldAlt className="text-green-600 shrink-0 text-[8px] sm:text-[10px]" />
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Popular For - visible on tablet/desktop, compact text */}
                  <div className="hidden sm:block mt-3 bg-zinc-50 p-2 rounded-lg border border-zinc-100 text-[10px] text-zinc-500 font-medium">
                    <strong className="text-zinc-800 font-bold">Best for:</strong> {vehicle.popularFor}
                  </div>
                </div>

                {/* Book Now Button */}
                <div className="pt-1 sm:pt-2">
                  <button
                    onClick={() => setSelectedVehicleForModal(vehicle)}
                    className="w-full flex items-center justify-center gap-1 sm:gap-2 bg-red-600 hover:bg-zinc-900 active:scale-[0.99] text-white font-extrabold py-2 sm:py-2.5 px-2 rounded-lg sm:rounded-xl text-[10px] sm:text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md"
                  >
                    <FaCar size={11} className="hidden sm:inline" />
                    <span>Book Now</span>
                  </button>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Booking Modal with Selected Car Details */}
      <AnimatePresence>
        {selectedVehicleForModal && (
          <VehicleBookingModal
            vehicle={selectedVehicleForModal}
            rawPhone={rawPhone}
            onClose={() => setSelectedVehicleForModal(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
