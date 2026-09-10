'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaMapMarkerAlt, FaClock, FaCheckCircle, FaInfoCircle, FaTimes, FaPhone, FaUser, FaCalendarAlt, FaPlane, FaCar, FaUsers } from 'react-icons/fa';
import { useBooking } from '@/context/BookingContext';

/* =========================================================================
   AIRPORT ROUTES — edit destination names, distances, and durations here.
   ========================================================================= */
const AIRPORT_ROUTES = [
  {
    id: 'pichola',
    destination: 'City Palace / Lake Pichola Area Hotels',
    landmark: 'Taj Lake Palace, Leela Palace, Trident, Jagdish Temple area',
    distance: '~24 km',
    duration: '45 mins',
  },
  {
    id: 'fatehsagar',
    destination: 'Fateh Sagar Lake & Old City Area',
    landmark: 'Ambrai Ghat, Saheliyon Ki Bari, Radisson Blu, Rani Road',
    distance: '~26 km',
    duration: '50 mins',
  },
  {
    id: 'railway',
    destination: 'Udaipur City Railway Station & Bus Stand',
    landmark: 'Udaipur Junction, Paras Circle, Udiapole hotels',
    distance: '~22 km',
    duration: '40 mins',
  },
  {
    id: 'chittor_road',
    destination: 'Chittor Road & Nakoda Nagar Hotels',
    landmark: 'Transport Nagar, Adarsh Nagar, Airport Highway hotels',
    distance: '~15 km',
    duration: '25 mins',
  },
  {
    id: 'bhuwana',
    destination: 'Bhuwana / Sukher / Celebration Mall Zone',
    landmark: 'Forum Celebration Mall, Sukher industrial area & luxury resorts',
    distance: '~23 km',
    duration: '40 mins',
  },
  {
    id: 'sector14',
    destination: 'Sector 14 / Hiran Magri / Goverdhan Vilas',
    landmark: 'IIM Udaipur road, Balicha circle, South Udaipur hotels',
    distance: '~27 km',
    duration: '45 mins',
  },
];

const VEHICLES = [
  { value: 'Maruti Swift (Sedan)',          label: 'Maruti Swift',              sub: 'Sedan',   passengers: '4', luggage: '2 bags',   tag: 'Economy' },
  { value: 'Maruti Suzuki Dzire (Sedan)',   label: 'Maruti Suzuki Dzire',       sub: 'Sedan',   passengers: '4', luggage: '2 bags',   tag: 'Economy' },
  { value: 'Hyundai Creta (SUV)',           label: 'Hyundai Creta',             sub: 'SUV',     passengers: '5', luggage: '3 bags',   tag: 'Comfort' },
  { value: 'Maruti Suzuki Fronx (SUV)',     label: 'Maruti Suzuki Fronx',       sub: 'SUV',     passengers: '5', luggage: '3 bags',   tag: 'Comfort' },
  { value: 'Maruti Suzuki Ertiga (MUV)',    label: 'Maruti Suzuki Ertiga',      sub: 'MUV',     passengers: '7', luggage: '4 bags',   tag: 'Family' },
  { value: 'Mahindra Scorpio Classic (SUV)',label: 'Mahindra Scorpio Classic',  sub: 'SUV',     passengers: '7', luggage: '4 bags',   tag: 'Family' },
  { value: 'TATA Safari (SUV)',             label: 'TATA Safari',               sub: 'SUV',     passengers: '7', luggage: '4 bags',   tag: 'Premium' },
  { value: 'Mahindra Thar (SUV)',           label: 'Mahindra Thar',             sub: 'SUV 4x4', passengers: '4', luggage: '2 bags',   tag: 'Adventure' },
];

/* =========================================================================
   QUOTE MODAL
   ========================================================================= */
function QuoteModal({ route, rawPhone, onClose }) {
  const isCustom = !!route.isCustom;
  const [form, setForm] = useState({
    name: '',
    vehicle: VEHICLES[0].value,
    customDestination: '',
    date: '',
    flightNo: '',
    pickupTime: '',
    passengers: '1',
    phone: '',
  });

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const dest = isCustom ? form.customDestination.trim() : route.destination;
    if (isCustom && !dest) { alert("Please enter your destination before sending."); return; }
    const msg =
      `Hi Parth Rental! I need an airport taxi quote.\n\n` +
      `📍 *Route:* Maharana Pratap Airport → ${isCustom ? form.customDestination : route.destination}\n` +
      `🚗 *Vehicle:* ${form.vehicle}\n` +
      `👤 *Name:* ${form.name}\n` +
      `📅 *Travel Date:* ${form.date}\n` +
      `⏰ *Pickup Time:* ${form.pickupTime}\n` +
      `✈️ *Flight No:* ${form.flightNo || 'Not provided'}\n` +
      `👥 *Passengers:* ${form.passengers}\n` +
      `📞 *My Phone:* ${form.phone}`;
    window.open(`https://wa.me/${rawPhone}?text=${encodeURIComponent(msg)}`, '_blank');
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-zinc-900/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[92vh] overflow-y-auto z-10"
      >
        {/* Modal Header */}
        <div className="bg-zinc-900 rounded-t-2xl px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-red-400 text-xs font-extrabold uppercase tracking-widest mb-1">{isCustom ? "Custom Destination" : "Get Instant Quote"}</p>
            <h3 className="text-white font-extrabold text-base leading-snug">{isCustom ? "Airport to Any Destination" : route.destination}</h3>
            <p className="text-zinc-400 text-xs mt-0.5 flex items-center gap-1.5">
              <FaMapMarkerAlt className="text-red-500 shrink-0" /> {route.distance} &nbsp;·&nbsp;
              <FaClock className="text-zinc-500 shrink-0" /> {route.duration}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-zinc-400 hover:text-white transition-colors shrink-0 mt-0.5"
            aria-label="Close"
          >
            <FaTimes size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-3.5 sm:space-y-4">

          {/* Custom Destination Input - only when isCustom */}
          {isCustom && (
            <div>
              <label className="block text-xs font-bold text-zinc-600 uppercase tracking-wider mb-1.5">
                <FaMapMarkerAlt className="inline mr-1.5 text-red-500" />Your Destination
              </label>
              <input
                type="text"
                name="customDestination"
                value={form.customDestination}
                onChange={handleChange}
                required
                placeholder="e.g. Kumbhalgarh Fort, Chittorgarh, Nathdwara..."
                className="w-full border border-zinc-200 rounded-xl px-4 py-2.5 text-sm text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition"
              />
              <p className="text-[10px] text-zinc-400 mt-1">Enter the full destination name or area</p>
            </div>
          )}

          {/* Vehicle */}
          <div>
            <label className="block text-xs font-bold text-zinc-600 uppercase tracking-wider mb-1.5">
              <FaCar className="inline mr-1.5 text-red-500" />Select Vehicle
            </label>
            <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-zinc-300 scrollbar-track-transparent">
              {VEHICLES.map((v) => (
                <label
                  key={v.value}
                  className={[
                    'flex items-center gap-3 cursor-pointer rounded-xl border-2 p-3 transition-all',
                    form.vehicle === v.value ? 'border-red-500 bg-red-50' : 'border-zinc-200 hover:border-zinc-300 bg-white'
                  ].join(' ')}
                >
                  <input type="radio" name="vehicle" value={v.value} checked={form.vehicle === v.value} onChange={handleChange} className="sr-only" />
                  <div className={['w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center', form.vehicle === v.value ? 'border-red-500' : 'border-zinc-300'].join(' ')}>
                    {form.vehicle === v.value && <div className="w-2 h-2 rounded-full bg-red-500" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={['text-sm font-extrabold', form.vehicle === v.value ? 'text-red-600' : 'text-zinc-800'].join(' ')}>{v.label}</span>
                      <span className={['text-[10px] font-bold px-2 py-0.5 rounded-full', form.vehicle === v.value ? 'bg-red-100 text-red-600' : 'bg-zinc-100 text-zinc-500'].join(' ')}>{v.tag}</span>
                    </div>
                    <div className="text-[11px] text-zinc-400 mt-0.5">{v.sub}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-[11px] font-bold text-zinc-600">{v.passengers} Passengers</div>
                  </div>
                </label>
              ))}
            </div>
          </div>
          
          {/* Name */}
          <div>
            <label className="block text-xs font-bold text-zinc-600 uppercase tracking-wider mb-1.5">
              <FaUser className="inline mr-1.5 text-red-500" />Your Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="e.g. Rahul Sharma"
              className="w-full border border-zinc-200 rounded-xl px-4 py-2.5 text-sm text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition"
            />
          </div>

          {/* Date + Pickup Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-zinc-600 uppercase tracking-wider mb-1.5">
                <FaCalendarAlt className="inline mr-1.5 text-red-500" />Travel Date
              </label>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                required
                min={new Date().toISOString().split('T')[0]}
                className="w-full border border-zinc-200 rounded-xl px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-600 uppercase tracking-wider mb-1.5">
                <FaClock className="inline mr-1.5 text-red-500" />Pickup Time
              </label>
              <input
                type="time"
                name="pickupTime"
                value={form.pickupTime}
                onChange={handleChange}
                required
                className="w-full border border-zinc-200 rounded-xl px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition"
              />
            </div>
          </div>

          {/* Flight No + Passengers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-zinc-600 uppercase tracking-wider mb-1.5">
                <FaPlane className="inline mr-1.5 text-red-500" />Flight No. <span className="text-zinc-400 normal-case font-normal">(optional)</span>
              </label>
              <input
                type="text"
                name="flightNo"
                value={form.flightNo}
                onChange={handleChange}
                placeholder="e.g. 6E-201"
                className="w-full border border-zinc-200 rounded-xl px-4 py-2.5 text-sm text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-zinc-600 uppercase tracking-wider mb-1.5">
                <FaUsers className="inline mr-1.5 text-red-500" />Passengers
              </label>
              <select
                name="passengers"
                value={form.passengers}
                onChange={handleChange}
                className="w-full border border-zinc-200 rounded-xl px-4 py-2.5 text-sm text-zinc-800 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition bg-white"
              >
                {['1','2','3','4','5','6','7','8'].map(n => (
                  <option key={n} value={n}>{n} {n === '1' ? 'Passenger' : 'Passengers'}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-bold text-zinc-600 uppercase tracking-wider mb-1.5">
              <FaPhone className="inline mr-1.5 text-red-500" />Your Phone Number
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              placeholder="e.g. 98765 43210"
              className="w-full border border-zinc-200 rounded-xl px-4 py-2.5 text-sm text-zinc-800 placeholder-zinc-400 focus:outline-none focus:border-red-400 focus:ring-2 focus:ring-red-100 transition"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#20ba59] text-white font-extrabold py-3.5 px-6 rounded-xl text-sm uppercase tracking-wider shadow-md hover:shadow-lg transition-all"
          >
            <FaWhatsapp size={18} />
            Send Quote Request on WhatsApp
          </button>

          <p className="text-center text-zinc-400 text-[11px]">
            We respond within minutes. No spam, just your fare quote.
          </p>
        </form>
      </motion.div>
    </div>
  );
}

/* =========================================================================
   MAIN COMPONENT
   ========================================================================= */
export default function AirportPricingTable() {
  const { settings } = useBooking();
  const phone = settings?.phone || '+91 93523 35772';
  const rawPhone = phone.replace(/[^0-9]/g, '');

  const [selectedRoute, setSelectedRoute] = useState(null);

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-[#fbfbfa] text-zinc-900 border-t border-zinc-200/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="text-red-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">
            Popular Airport Routes
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            Popular Airport Transfer Routes & Destinations
          </h2>
          <div className="w-16 h-[3px] bg-red-600 mx-auto mt-2"></div>
          <p className="text-zinc-500 text-xs sm:text-base font-medium pt-2 leading-relaxed">
            Check estimated travel time and distances from Maharana Pratap Airport (UDR) to all major Udaipur hotel zones, lakes, and resorts. Click Book Cab for an instant, flat-rate quote on WhatsApp with zero hidden charges.
          </p>
        </div>

        {/* ----------------------------------------------------------------
        {/* Desktop Table — 1 Book Cab button per row */}
        <div className="hidden lg:block bg-white rounded-2xl border border-zinc-200 shadow-sm overflow-hidden mb-6">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-zinc-900 text-white text-xs uppercase tracking-wider">
                <th className="py-4 px-6 font-extrabold">Destination Area from Airport (UDR)</th>
                <th className="py-4 px-4 font-extrabold">Distance / Time</th>
                <th className="py-4 px-6 font-extrabold text-center">Book Cab</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-sm">
              {AIRPORT_ROUTES.map((route) => (
                <tr key={route.id} className="hover:bg-zinc-50/80 transition-colors">
                  <td className="py-4 px-6">
                    <div className="font-extrabold text-zinc-900 text-base">{route.destination}</div>
                    <div className="text-xs text-zinc-400 mt-0.5">{route.landmark}</div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap text-zinc-600 font-semibold text-xs">
                    <div className="flex items-center gap-1.5"><FaMapMarkerAlt className="text-red-500" /> {route.distance}</div>
                    <div className="flex items-center gap-1.5 text-zinc-400 mt-1"><FaClock className="text-zinc-400" /> {route.duration}</div>
                  </td>
                  <td className="py-4 px-6 text-center whitespace-nowrap">
                    <button
                      onClick={() => setSelectedRoute(route)}
                      className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-all"
                    >
                      <FaWhatsapp size={13} />
                      Book Cab
                    </button>
                  </td>
                </tr>
              ))}
              {/* Other / Custom Destination Row */}
              <tr className="bg-zinc-50 hover:bg-zinc-100/80 transition-colors border-t-2 border-dashed border-zinc-200">
                <td className="py-4 px-6">
                  <div className="font-extrabold text-zinc-900 text-base flex items-center gap-2">
                    <FaMapMarkerAlt className="text-red-400" />
                    Other Destination
                  </div>
                  <div className="text-xs text-zinc-400 mt-0.5">Any hotel, resort, village, or city not listed above</div>
                </td>
                <td className="py-4 px-4 text-xs text-zinc-400 font-medium">Varies</td>
                <td className="py-4 px-6 text-center whitespace-nowrap">
                  <button
                    onClick={() => setSelectedRoute({ id: 'custom', destination: '', isCustom: true })}
                    className="inline-flex items-center gap-1.5 bg-zinc-800 hover:bg-zinc-900 text-white font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-all"
                  >
                    <FaWhatsapp size={13} />
                    Enter Destination
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Mobile Cards (2 per row on mobile) */}
        <div className="lg:hidden grid grid-cols-2 gap-2.5 sm:gap-4 mb-6">
          {AIRPORT_ROUTES.map((route) => (
            <motion.div
              key={route.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-xl sm:rounded-2xl border border-zinc-200 p-3 sm:p-5 shadow-sm flex flex-col justify-between hover:border-red-600/30 transition-all"
            >
              <div>
                <h3 className="font-extrabold text-xs sm:text-base text-zinc-900 leading-tight line-clamp-2">{route.destination}</h3>
                <p className="text-[10px] sm:text-xs text-zinc-400 mt-1 line-clamp-2">{route.landmark}</p>
              </div>

              <div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 text-[10px] sm:text-xs font-semibold text-zinc-500 py-1.5 my-2 border-y border-zinc-100">
                  <span className="flex items-center gap-1"><FaMapMarkerAlt className="text-red-500 shrink-0 text-[10px]" /> {route.distance}</span>
                  <span className="flex items-center gap-1"><FaClock className="text-zinc-400 shrink-0 text-[10px]" /> {route.duration}</span>
                </div>
                <button
                  onClick={() => setSelectedRoute(route)}
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-red-600 hover:bg-red-700 active:scale-[0.99] text-white font-extrabold py-2 sm:py-2.5 px-2 rounded-lg sm:rounded-xl text-[10px] sm:text-xs uppercase tracking-wider shadow-sm transition-all cursor-pointer"
                >
                  <FaWhatsapp size={12} />
                  Book Cab
                </button>
              </div>
            </motion.div>
          ))}

          {/* Other Destination Mobile Card */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-zinc-50 rounded-xl sm:rounded-2xl border-2 border-dashed border-zinc-300 p-3 sm:p-5 shadow-sm flex flex-col justify-between hover:border-zinc-400 transition-all"
          >
            <div>
              <h3 className="font-extrabold text-xs sm:text-base text-zinc-900 leading-tight flex items-center gap-1.5">
                <FaMapMarkerAlt className="text-red-500 shrink-0 text-xs" /> Other Place
              </h3>
              <p className="text-[10px] sm:text-xs text-zinc-400 mt-1 line-clamp-2">Any hotel, resort, village or city not listed above</p>
            </div>
            <div className="pt-2">
              <button
                onClick={() => setSelectedRoute({ id: 'custom', destination: '', isCustom: true })}
                className="w-full inline-flex items-center justify-center gap-1.5 bg-zinc-800 hover:bg-zinc-900 active:scale-[0.99] text-white font-extrabold py-2 sm:py-2.5 px-2 rounded-lg sm:rounded-xl text-[10px] sm:text-xs uppercase tracking-wider shadow-sm transition-all cursor-pointer"
              >
                <FaWhatsapp size={12} />
                Custom Place
              </button>
            </div>
          </motion.div>
        </div>

        {/* Note below table */}
        <p className="text-center text-zinc-500 text-xs sm:text-sm mb-10 flex items-center justify-center gap-2 flex-wrap">
          <FaPhone className="text-red-500 shrink-0" />
          Prefer to talk? Call us directly at{' '}
          <a href="tel:+919352335772" className="font-bold text-zinc-800 hover:text-red-600 transition-colors">
            +91 93523 35772
          </a>
          {' '}for instant fare confirmation.
        </p>

        
        {/* Inclusions Banner */}
        <div className="bg-white border border-zinc-200/80 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-extrabold text-zinc-900 text-sm sm:text-base flex items-center justify-center sm:justify-start gap-2">
              <FaInfoCircle className="text-red-600" /> What is included in your Airport fare?
            </h4>
            <p className="text-zinc-500 text-xs sm:text-sm">
              AC vehicle, commercial road taxes, airport entry tolls, parking charges, and 60 minutes free delay waiting.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0 text-xs font-bold text-zinc-700 bg-zinc-50 px-4 py-2.5 rounded-xl border border-zinc-100">
            <FaCheckCircle className="text-green-600" /> Guaranteed Lowest Transparent Pricing
          </div>
        </div>

      </div>

      {/* ----------------------------------------------------------------
          Quote Modal (Portal-style, renders over everything)
      ---------------------------------------------------------------- */}
      <AnimatePresence>
        {selectedRoute && (
          <QuoteModal
            route={selectedRoute}
            rawPhone={rawPhone}
            onClose={() => setSelectedRoute(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
