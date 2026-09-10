'use client';

import { motion } from 'framer-motion';
import { 
  FaCrown, 
  FaCar, 
  FaUsers, 
  FaCalendarAlt, 
  FaUserTie, 
  FaHeadset 
} from 'react-icons/fa';

const OFFERS = [
  {
    id: 1,
    title: 'Decorated Bride & Groom Entry Cars',
    description: 'Make a royal statement. Choose custom floral-decorated Mahindra Thar 4x4, Toyota Fortuner, or luxury sedans tailored to your wedding aesthetic.',
    icon: FaCrown
  },
  {
    id: 2,
    title: 'Baraat & Procession Vehicles',
    description: 'High-impact open and closed SUVs designed to lead your baraat procession safely with uniformed, patient chauffeurs who move with your rhythm.',
    icon: FaCar
  },
  {
    id: 3,
    title: 'Coordinated Guest Fleet Transport',
    description: 'Seamless movement for outstation guests from Maharana Pratap Airport (UDR) and Udaipur Junction straight to heritage palace resorts in synchronized convoys.',
    icon: FaUsers
  },
  {
    id: 4,
    title: 'Multi-Day Event Packages',
    description: 'Comprehensive 2 to 5-day packages covering Mehendi, Sangeet, Haldi, Phere, and Reception with round-the-clock driver availability on standby.',
    icon: FaCalendarAlt
  },
  {
    id: 5,
    title: 'VIP & Celebrity Delegations',
    description: 'Executive luxury fleet for VIP family elders, high-profile guests, and celebrity performers with premium tinted-glass SUVs and polished chauffeurs.',
    icon: FaUserTie
  },
  {
    id: 6,
    title: 'Dedicated On-Ground Coordinator',
    description: 'A single point of contact who manages vehicle dispatch, driver tracking, guest arrivals, and venue coordination so your family enjoys stress-free celebrations.',
    icon: FaHeadset
  }
];

export default function WeddingOffers() {
  return (
    <section className="py-12 sm:py-20 md:py-24 bg-white text-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-2.5 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-16 space-y-2 sm:space-y-3">
          <span className="text-red-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">
            What We Offer
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            Complete Wedding Transportation Solutions in Udaipur
          </h2>
          <div className="w-16 h-[3px] bg-red-600 mx-auto mt-2"></div>
          <p className="text-zinc-500 text-xs sm:text-base font-medium pt-1.5 leading-relaxed px-2">
            From intimate ceremonies to grand 500+ guest destination weddings at Udaipur’s iconic palaces, we manage every journey with luxury and punctuality.
          </p>
        </div>

        {/* Offers Grid: 2 columns on mobile, 3 columns on desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6 md:gap-8">
          {OFFERS.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="bg-zinc-50/70 border border-zinc-200/80 rounded-xl sm:rounded-2xl p-3 sm:p-6 md:p-8 hover:bg-white hover:border-red-600/40 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-red-50 border border-red-100 flex items-center justify-center mb-2.5 sm:mb-5 group-hover:bg-red-600 transition-colors duration-300">
                    <IconComponent className="text-red-600 group-hover:text-white transition-colors duration-300 text-sm sm:text-2xl" />
                  </div>
                  <h3 className="text-xs sm:text-lg md:text-xl font-bold text-zinc-900 mb-1.5 sm:mb-2.5 group-hover:text-red-600 transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-zinc-600 text-[10px] sm:text-sm leading-relaxed font-normal line-clamp-3 sm:line-clamp-none">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
