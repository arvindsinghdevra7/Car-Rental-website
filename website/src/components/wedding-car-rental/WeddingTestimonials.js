'use client';

import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar, FaHeart } from 'react-icons/fa';

const WEDDING_TESTIMONIALS = [
  {
    id: 1,
    name: 'Ananya & Rohan Sharma',
    role: 'Destination Wedding',
    venue: 'Jagmandir Palace, Udaipur',
    carRented: 'Decorated Thar & 10 Dzires',
    rating: 5,
    quote: 'Parth Car Rental managed our entire 3-day wedding transportation for 180 guests. The decorated Mahindra Thar for the Baraat entry stole the show! Not a single delay across 12 vehicles.'
  },
  {
    id: 2,
    name: 'Vikramaditya & Meera',
    role: 'Palace Wedding',
    venue: 'Fateh Garh Resort, Udaipur',
    carRented: 'Toyota Fortuner VIP & Innovas',
    rating: 5,
    quote: 'From midnight sangeet drops to early morning photoshoots at Lake Pichola, the chauffeurs were exceptionally polite and punctual. Having a dedicated coordinator made everything effortless.'
  },
  {
    id: 3,
    name: 'Karan & Sneha Malhotra',
    role: 'Destination Wedding',
    venue: 'Taj Aravali Resort & Spa',
    carRented: '8 Innovas & 2 Fortuners',
    rating: 5,
    quote: 'We booked 8 Innovas and 2 Fortuners for our guests arriving from Mumbai and Delhi. Airport pickups and venue shuttles were handled flawlessly with live tracking.'
  },
  {
    id: 4,
    name: 'Aditya & Pooja Singhal',
    role: 'Royal Palace Wedding',
    venue: 'The Leela Palace, Udaipur',
    carRented: 'Baraat Thar & Guest Fleets',
    rating: 5,
    quote: 'Booked a fleet of 10 cars including Baraat Thar and guest Innovas for our Leela Palace wedding. Punctual, impeccably clean cars, and courteous chauffeurs throughout.'
  },
  {
    id: 5,
    name: 'Divya & Harshil Mehta',
    role: 'Heritage Wedding',
    venue: 'The Oberoi Udaivilas',
    carRented: 'Fortuner Doli & Ertiga Fleet',
    rating: 5,
    quote: 'Flawless coordination for our wedding guests. The Fortuner doli setup was magnificent and our outstation guests were super impressed with the punctual airport transfers.'
  },
  {
    id: 6,
    name: 'Rahul & Simran Chawla',
    role: 'Grand Destination Wedding',
    venue: 'Chunda Palace, Udaipur',
    carRented: 'Scorpio Classic Convoy & Sedans',
    rating: 5,
    quote: 'The Scorpio Classic convoy for the baraat was majestic! Parth Rental coordinated all logistics seamlessly. Best wedding car service in Udaipur without a doubt.'
  }
];

export default function WeddingTestimonials() {
  const getMarqueeItems = () => {
    let arr = [...WEDDING_TESTIMONIALS];
    while (arr.length < 6) {
      arr = [...arr, ...WEDDING_TESTIMONIALS];
    }
    return [...arr, ...arr];
  };

  const marqueeItems = getMarqueeItems();

  return (
    <section className="py-12 sm:py-20 md:py-24 bg-[#fbfbfa] text-zinc-900 relative overflow-hidden border-t border-zinc-200/80">
      
      {/* Decorative Ambient Glow */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[150px] sm:h-[250px] bg-red-600/[0.03] rounded-full blur-[90px] sm:blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-screen-2xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14 space-y-2 sm:space-y-3 px-4">
          <span className="text-red-600 text-xs sm:text-sm font-extrabold uppercase tracking-widest block">
            Client Love
          </span>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black text-zinc-900 tracking-tight leading-tight">
            Trusted by Couples & Families Across India
          </h2>
          <div className="w-16 h-[3px] bg-red-600 mx-auto mt-2"></div>
          <p className="text-zinc-500 text-xs sm:text-base font-medium pt-1.5 leading-relaxed px-2">
            Real stories from couples who chose Parth Car Rental to power their dream destination weddings in the City of Lakes.
          </p>
        </div>

        {/* 🖥️ Desktop view: Infinite Smooth Marquee Moving Side-to-Side */}
        <div className="hidden md:flex relative w-full overflow-hidden py-4">
          
          {/* Gradient Masks for smooth fade out at edges */}
          <div className="absolute left-0 top-0 bottom-0 w-36 bg-gradient-to-r from-[#fbfbfa] to-transparent z-20 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-36 bg-gradient-to-l from-[#fbfbfa] to-transparent z-20 pointer-events-none"></div>

          <motion.div 
            className="flex gap-6 w-max pr-6"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: marqueeItems.length * 3.5, repeat: Infinity }}
          >
            {marqueeItems.map((review, index) => (
              <div
                key={`${review.id}-${index}`}
                className="w-[380px] shrink-0 bg-white border border-zinc-200/80 p-6 rounded-2xl flex flex-col justify-between group hover:border-red-600/40 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)] relative"
              >
                {/* Watermark Quote Icon */}
                <FaQuoteLeft className="absolute top-5 right-5 text-zinc-100 text-3xl pointer-events-none" />

                {/* Content */}
                <div className="space-y-3 relative z-10">
                  <div className="flex gap-1 text-amber-500">
                    {[...Array(review.rating)].map((_, i) => (
                      <FaStar key={i} className="text-xs" />
                    ))}
                  </div>
                  
                  <p className="text-zinc-600 text-xs sm:text-sm italic leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                {/* Profile Footer */}
                <div className="mt-6 pt-4 border-t border-zinc-100 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-amber-600 rounded-full flex items-center justify-center font-bold text-white shadow-sm text-xs shrink-0">
                    {review.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </div>
                  
                  <div className="overflow-hidden">
                    <h4 className="text-xs sm:text-sm font-bold text-zinc-900 group-hover:text-red-600 transition-colors duration-300 truncate flex items-center gap-1">
                      <span className="truncate">{review.name}</span>
                      <FaHeart className="text-red-500 text-[10px] shrink-0" />
                    </h4>
                    <p className="text-zinc-400 text-[11px] truncate mt-0.5">
                      {review.venue} — <span className="text-red-600 font-semibold">{review.carRented}</span>
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </motion.div>
        </div>

        {/* 📱 Mobile view: Touch-Swipable Side-by-Side Snap Carousel (Same as Home Page) */}
        <div 
          className="flex md:hidden relative w-full overflow-x-auto snap-x snap-mandatory py-4 px-4 gap-3.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {WEDDING_TESTIMONIALS.map((review) => (
            <div
              key={review.id}
              className="w-[82vw] shrink-0 snap-center bg-white border border-zinc-200/90 p-5 rounded-2xl flex flex-col justify-between shadow-[0_4px_15px_rgba(0,0,0,0.03)] relative"
            >
              {/* Quote Icon watermark */}
              <FaQuoteLeft className="absolute top-4 right-4 text-zinc-100 text-3xl pointer-events-none" />

              {/* Review Text */}
              <div className="space-y-2.5 relative z-10">
                <div className="flex gap-0.5 text-amber-500">
                  {[...Array(review.rating)].map((_, i) => (
                    <FaStar key={i} className="text-xs" />
                  ))}
                </div>
                
                <p className="text-zinc-650 text-xs italic leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              {/* Profile Footer */}
              <div className="mt-5 pt-3.5 border-t border-zinc-100 flex items-center gap-2.5">
                <div className="w-9 h-9 bg-gradient-to-br from-red-600 to-amber-600 rounded-full flex items-center justify-center font-bold text-white shadow-sm text-xs shrink-0">
                  {review.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </div>
                
                <div className="overflow-hidden min-w-0">
                  <h4 className="text-xs font-bold text-zinc-900 truncate flex items-center gap-1">
                    <span className="truncate">{review.name}</span>
                    <FaHeart className="text-red-500 text-[8px] shrink-0" />
                  </h4>
                  <p className="text-zinc-400 text-[10px] truncate mt-0.5">
                    {review.venue} — <span className="text-red-600 font-semibold">{review.carRented}</span>
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
