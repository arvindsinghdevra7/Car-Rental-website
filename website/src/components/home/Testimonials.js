'use client';

import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';

// Testimonials Mock Data
const TESTIMONIALS = [
  {
    id: 1,
    name: 'Rahul Sen',
    role: 'Business Traveler',
    carRented: 'Mahindra Thar 4x4',
    rating: 5,
    text: 'Renting the Thar was the best decision for my trip. The vehicle was in immaculate condition, clean, and drove like a dream. Highly professional service!'
  },
  {
    id: 2,
    name: 'Priyanka Patel',
    role: 'Family Trip',
    carRented: 'Hyundai Creta SX',
    rating: 5,
    text: 'Extremely easy booking process. We opted for the With Driver option, and the driver was polite, punctual, and knew all the routes. Will definitely book again!'
  },
  {
    id: 3,
    name: 'Vikram Malhotra',
    role: 'Weekend Getaway',
    carRented: 'Toyota Fortuner',
    rating: 5,
    text: 'ParthCarRental offers premium quality. The price estimation on the website is accurate with zero hidden fees. Absolute peace of mind!'
  }
];

export default function Testimonials() {
  // Stagger Container Animation
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  // Card Animation (Fades in and slides up from viewport bottom)
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section className="py-12 sm:py-20 bg-[#fbfbfa] text-zinc-900 relative overflow-hidden border-t border-zinc-100">
      
      {/* Decorative Blur Ambient Light */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[150px] sm:h-[250px] bg-red-600/[0.02] rounded-full blur-[90px] sm:blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16 space-y-2 sm:space-y-3"
        >
          <p className="text-red-600 uppercase tracking-widest text-xs sm:text-sm font-bold">Reviews</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900">Customer Testimonials</h2>
          <div className="w-12 sm:w-16 h-[3px] bg-red-600 mx-auto mt-2 sm:mt-4"></div>
        </motion.div>

        {/* Testimonials Grid Container */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
        >
          {TESTIMONIALS.map((review) => (
            <motion.div
              key={review.id}
              variants={cardVariants}
              className="bg-white border border-zinc-200/80 p-6 sm:p-8 rounded-2xl flex flex-col justify-between group hover:border-red-600/40 hover:translate-y-[-4px] transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)] relative"
            >
              
              {/* Quote Icon watermark */}
              <FaQuoteLeft className="absolute top-6 right-6 text-zinc-100 text-4xl pointer-events-none" />

              {/* Review Text */}
              <div className="space-y-4">
                {/* Stars */}
                <div className="flex gap-1">
                  {[...Array(review.rating)].map((_, i) => (
                    <FaStar key={i} className="text-amber-500 text-sm" />
                  ))}
                </div>
                
                <p className="text-zinc-600 text-sm sm:text-base italic leading-relaxed">
                  "{review.text}"
                </p>
              </div>

              {/* Customer Profile Footer */}
              <div className="mt-8 pt-6 border-t border-zinc-100 flex items-center gap-4">
                {/* Initials Avatar */}
                <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-amber-600 rounded-full flex items-center justify-center font-bold text-white shadow-md text-sm shrink-0">
                  {review.name.split(' ').map(n => n[0]).join('')}
                </div>
                
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-zinc-900 group-hover:text-red-600 transition-colors duration-300">
                    {review.name}
                  </h4>
                  <p className="text-zinc-400 text-xs mt-0.5">
                    {review.role} — <span className="text-red-600 font-semibold">Rented {review.carRented}</span>
                  </p>
                </div>
              </div>

            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
