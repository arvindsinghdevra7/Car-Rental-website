'use client';

import { motion } from 'framer-motion';
import { FaCheckCircle, FaWhatsapp, FaCrown, FaStar, FaGem } from 'react-icons/fa';
import { useBooking } from '@/context/BookingContext';

/* =========================================================================
   EDITABLE PRICING PLACEHOLDERS
   You can easily edit package names, rates, and features below.
   ========================================================================= */
const WEDDING_PACKAGES = [
  {
    id: 'basic-entry',
    name: 'Royal Entry Package',
    tagline: 'Ideal for Bride/Groom Entry & Baraat Lead',
    price: '₹4,999',              // <-- EDIT BASIC TIER PRICE HERE
    priceUnit: 'per day / event',
    icon: <FaStar className="text-amber-500 text-xl" />,
    badge: 'Single Vehicle',
    badgeColor: 'bg-zinc-900',
    popular: false,
    features: [
      '1 Premium Entry Car (Thar 4x4 or Fortuner)',
      'Fresh floral ribbon & bonnet decoration included',
      'Uniformed, background-verified chauffeur',
      '8 Hours / 80 Km local Udaipur event coverage',
      'Fuel & driver allowance included',
      'Backup vehicle standby guarantee'
    ]
  },
  {
    id: 'standard-multi',
    name: 'Family & Rituals Package',
    tagline: 'Most Popular for 2-3 Day Destination Weddings',
    price: '₹14,999',             // <-- EDIT STANDARD TIER PRICE HERE
    priceUnit: 'per day (Fleet of 4)',
    icon: <FaCrown className="text-red-500 text-xl" />,
    badge: 'Most Popular',
    badgeColor: 'bg-red-600',
    popular: true,
    features: [
      '1 Decorated Groom/Bride Car (Thar or Fortuner)',
      '3 Dedicated Guest Sedans / SUVs (Dzire / Ertiga)',
      'Covers Mehendi, Sangeet, Wedding & Reception',
      'Airport/Railway pickups for close relatives',
      '12 Hours / 120 Km per day per vehicle',
      'Dedicated phone support manager'
    ]
  },
  {
    id: 'premium-grand',
    name: 'Grand Palace Fleet',
    tagline: 'Complete End-to-End Logistics for 10+ Cars',
    price: 'Custom Quote',        // <-- EDIT PREMIUM TIER / CUSTOM QUOTE
    priceUnit: 'tailored to guest count',
    icon: <FaGem className="text-amber-400 text-xl" />,
    badge: 'VIP Full Fleet',
    badgeColor: 'bg-gradient-to-r from-red-600 to-amber-600',
    popular: false,
    features: [
      '10 to 25+ Vehicles (Sedans, SUVs & Tempo Travellers)',
      'Multiple decorated Baraat & Doli vehicles',
      'Dedicated On-Ground Wedding Coordinator present at venue',
      'Live GPS fleet dispatch & guest arrival tracking',
      '24/7 unlimited multi-day venue shuttle convoys',
      'Personalized guest welcome boards at UDR airport'
    ]
  }
];

export default function WeddingPackages() {
  const { settings } = useBooking();
  const phone = settings?.phone || '+91 93523 35772';
  const rawPhone = phone.replace(/[^0-9]/g, '');

  return (
    <section id="packages" className="py-16 sm:py-24 bg-white text-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3">
          <span className="text-red-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">
            Flexible Event Tiers
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            Wedding Car Rental Packages & Rates
          </h2>
          <div className="w-16 h-[3px] bg-red-600 mx-auto mt-2"></div>
          <p className="text-zinc-500 text-xs sm:text-base font-medium pt-2 leading-relaxed">
            Transparent pricing packages customized for destination weddings in Udaipur, Kumbhalgarh, and Rajasthan.
          </p>
        </div>

        {/* Package Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
          {WEDDING_PACKAGES.map((pkg, index) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`rounded-3xl p-7 sm:p-9 flex flex-col justify-between transition-all duration-300 relative ${
                pkg.popular
                  ? 'bg-zinc-950 text-white border-2 border-red-600 shadow-2xl lg:-translate-y-2'
                  : 'bg-zinc-50/70 border border-zinc-200 text-zinc-900 hover:shadow-xl hover:border-zinc-300'
              }`}
            >
              {/* Top Popular Badge */}
              <div className="flex justify-between items-center mb-6">
                <span className={`text-[10px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-full text-white ${pkg.badgeColor}`}>
                  {pkg.badge}
                </span>
                <div className="p-2 rounded-xl bg-white/10">
                  {pkg.icon}
                </div>
              </div>

              {/* Package Header */}
              <div className="space-y-2 mb-6">
                <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                  {pkg.name}
                </h3>
                <p className={`text-xs ${pkg.popular ? 'text-zinc-400' : 'text-zinc-500'} font-medium`}>
                  {pkg.tagline}
                </p>
              </div>

              {/* Price Display */}
              <div className={`py-4 mb-6 border-y ${pkg.popular ? 'border-zinc-800' : 'border-zinc-200/80'}`}>
                <div className="flex items-baseline gap-1.5">
                  <span className={`text-3xl sm:text-4xl font-black ${pkg.popular ? 'text-red-500' : 'text-zinc-900'}`}>
                    {pkg.price}
                  </span>
                  <span className={`text-xs ${pkg.popular ? 'text-zinc-400' : 'text-zinc-500'} font-semibold`}>
                    / {pkg.priceUnit}
                  </span>
                </div>
              </div>

              {/* Features List */}
              <ul className="space-y-3 text-xs sm:text-sm flex-grow mb-8">
                {pkg.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <FaCheckCircle className={`text-sm shrink-0 mt-0.5 ${pkg.popular ? 'text-red-500' : 'text-green-600'}`} />
                    <span className={pkg.popular ? 'text-zinc-300' : 'text-zinc-700'}>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Action Button */}
              <a
                href={`https://wa.me/${rawPhone}?text=${encodeURIComponent(`Hello Parth Rental, I want to book/inquire about the ${pkg.name} for our wedding event in Udaipur.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full inline-flex items-center justify-center gap-2 font-bold py-3.5 px-6 rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md ${
                  pkg.popular
                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-red-600/30'
                    : 'bg-zinc-900 hover:bg-red-600 text-white'
                }`}
              >
                <FaWhatsapp size={16} />
                <span>Book This Package</span>
              </a>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
