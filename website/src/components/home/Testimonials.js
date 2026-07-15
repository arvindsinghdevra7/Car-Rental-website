'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaStar, FaQuoteLeft, FaSpinner } from 'react-icons/fa';

export default function Testimonials() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/reviews/public`);
        if (!res.ok) throw new Error('Failed to fetch reviews');
        const data = await res.json();
        setReviews(data);
      } catch (err) {
        console.error(err);
        setError('Could not load reviews.');
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, []);

  const getMarqueeItems = () => {
    let arr = [...reviews];
    // Ensure we have enough items to fill the screen width so the scroll loops seamlessly
    while (arr.length < 6) {
      arr = [...arr, ...reviews];
    }
    // Double the array. The animation will scroll exactly -50% and then snap back.
    return [...arr, ...arr]; 
  };

  const marqueeItems = reviews.length > 0 ? getMarqueeItems() : [];

  if (loading) {
    return (
      <section className="py-12 sm:py-20 bg-[#fbfbfa] border-t border-zinc-100 flex justify-center items-center">
        <FaSpinner className="animate-spin text-4xl text-red-600" />
      </section>
    );
  }

  if (error || reviews.length === 0) {
    return null; // Hide section if no reviews exist
  }

  return (
    <section className="py-12 sm:py-20 bg-[#fbfbfa] text-zinc-900 relative overflow-hidden border-t border-zinc-100">
      
      {/* Decorative Blur Ambient Light */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[150px] sm:h-[250px] bg-red-600/[0.02] rounded-full blur-[90px] sm:blur-[120px] pointer-events-none z-0"></div>

      <div className="max-w-screen-2xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16 space-y-2 sm:space-y-3 px-4"
        >
          <p className="text-red-600 uppercase tracking-widest text-xs sm:text-sm font-bold">Reviews</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900">Customer Testimonials</h2>
          <div className="w-12 sm:w-16 h-[3px] bg-red-600 mx-auto mt-2 sm:mt-4"></div>
        </motion.div>

        {/* 🖥️ Desktop view: Infinite Marquee Container */}
        <div className="hidden md:flex relative w-full overflow-hidden py-4">
          
          {/* Gradient Masks for smooth fade out at the edges */}
          <div className="absolute left-0 top-0 bottom-0 w-48 bg-gradient-to-r from-[#fbfbfa] to-transparent z-20 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-48 bg-gradient-to-l from-[#fbfbfa] to-transparent z-20 pointer-events-none"></div>

          <motion.div 
            className="flex gap-8 w-max pr-8"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ ease: "linear", duration: marqueeItems.length * 3, repeat: Infinity }}
          >
            {marqueeItems.map((review, index) => (
              <div
                key={`${review._id}-${index}`}
                className="w-[400px] shrink-0 bg-white border border-zinc-200/80 p-8 rounded-2xl flex flex-col justify-between group hover:border-red-600/40 transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)] relative"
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
                    {review.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                  </div>
                  
                  <div className="overflow-hidden">
                    <h4 className="text-sm sm:text-base font-bold text-zinc-900 group-hover:text-red-600 transition-colors duration-300 truncate">
                      {review.name}
                    </h4>
                    <p className="text-zinc-400 text-xs mt-0.5 truncate w-[250px]">
                      {review.role} — <span className="text-red-600 font-semibold">Rented {review.carRented}</span>
                    </p>
                  </div>
                </div>

              </div>
            ))}
          </motion.div>
        </div>

        {/* 📱 Mobile view: Touch-Swipable Scroll Container */}
        <div 
          className="flex md:hidden relative w-full overflow-x-auto snap-x snap-mandatory py-4 px-6 gap-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {reviews.map((review) => (
            <div
              key={review._id}
              className="w-[82vw] shrink-0 snap-center bg-white border border-zinc-200/80 p-6 rounded-2xl flex flex-col justify-between shadow-[0_4px_15px_rgba(0,0,0,0.02)] relative"
            >
              {/* Quote Icon watermark */}
              <FaQuoteLeft className="absolute top-5 right-5 text-zinc-100 text-3xl pointer-events-none" />

              {/* Review Text */}
              <div className="space-y-3">
                {/* Stars */}
                <div className="flex gap-0.5">
                  {[...Array(review.rating)].map((_, i) => (
                    <FaStar key={i} className="text-amber-500 text-xs" />
                  ))}
                </div>
                
                <p className="text-zinc-650 text-xs sm:text-sm italic leading-relaxed">
                  "{review.text}"
                </p>
              </div>

              {/* Customer Profile Footer */}
              <div className="mt-6 pt-5 border-t border-zinc-100 flex items-center gap-3">
                {/* Initials Avatar */}
                <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-amber-600 rounded-full flex items-center justify-center font-bold text-white shadow-sm text-xs shrink-0">
                  {review.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </div>
                
                <div className="overflow-hidden">
                  <h4 className="text-xs sm:text-sm font-bold text-zinc-900 truncate">
                    {review.name}
                  </h4>
                  <p className="text-zinc-400 text-[10px] mt-0.5 truncate w-[190px]">
                    {review.role} — <span className="text-red-600 font-semibold">Rented {review.carRented}</span>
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
