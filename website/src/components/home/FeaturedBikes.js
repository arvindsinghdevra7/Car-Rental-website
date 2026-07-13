'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useBooking } from '@/context/BookingContext';
import { motion } from 'framer-motion';

const FEATURED_BIKES = [
  {
    id: '5',
    brand: 'Royal Enfield',
    model: 'Bullet 350',
    category: 'Bike',
    transmission: 'Manual',
    fuel: 'Petrol',
    seats: 2,
    price: 1000,
    image: '/bullet.png'
  },
  {
    id: '6',
    brand: 'Royal Enfield',
    model: 'Hunter 350',
    category: 'Bike',
    transmission: 'Manual',
    fuel: 'Petrol',
    seats: 2,
    price: 900,
    image: '/hunter.png'
  },
  {
    id: '7',
    brand: 'Honda',
    model: 'Activa 6G',
    category: 'Bike',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 2,
    price: 400,
    image: '/activa.png'
  },
  {
    id: '8',
    brand: 'Hero',
    model: 'Splendor Plus',
    category: 'Bike',
    transmission: 'Manual',
    fuel: 'Petrol',
    seats: 2,
    price: 350,
    image: '/splendor.png'
  }
];

export default function FeaturedBikes() {
  const { openBooking } = useBooking();
  const [dbBikes, setDbBikes] = useState([]);

  // Load database bikes dynamically on mount
  useEffect(() => {
    const fetchBikes = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/cars');
        if (res.ok) {
          const data = await res.json();
          // Filter to bikes and show first 4
          const bikes = data.filter(c => c.category === 'Bike' && c.isAvailable).slice(0, 4);
          setDbBikes(bikes);
        }
      } catch (err) {
        console.warn('Backend offline, using mock bikes fallback.');
      }
    };
    fetchBikes();
  }, []);

  const activeList = dbBikes.length > 0 ? dbBikes : FEATURED_BIKES;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-12 sm:py-16 bg-[#fbfbfa] text-zinc-950 relative border-t border-zinc-200/80">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14 space-y-2"
        >
          <p className="text-red-600 uppercase tracking-widest text-xs sm:text-sm font-bold">Two-Wheelers Fleet</p>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-zinc-900">Featured Bikes & Scooters</h2>
          <div className="w-12 sm:w-16 h-[3px] bg-red-600 mx-auto mt-2 sm:mt-3"></div>
        </motion.div>

        {/* Bikes Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-8"
        >
          {activeList.map((bike) => {
            const bikeId = bike._id || bike.id;
            const price = bike.pricePerDay || bike.price;
            const seats = bike.seats || 2;
            const fuel = bike.fuel || 'Petrol';
            const transmission = bike.transmission || 'Manual';

            return (
              <motion.div 
                key={bikeId} 
                variants={cardVariants}
                className="bg-white border border-zinc-200/80 rounded-xl sm:rounded-2xl overflow-hidden hover:border-red-600/40 transition-all duration-300 flex flex-col group hover:translate-y-[-4px] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)]"
              >
                
                {/* Bike Image Header */}
                <div className="relative h-[110px] sm:h-[180px] w-full p-2 sm:p-4 flex items-center justify-center bg-white border-b border-zinc-100/80 overflow-hidden">
                  <div className="relative w-full h-full flex items-center justify-center">
                    <Image
                      src={bike.image}
                      alt={`${bike.brand} ${bike.model}`}
                      width={260}
                      height={160}
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-contain w-auto h-full max-h-[85px] sm:max-h-none group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Category Tag */}
                  <span className="absolute top-2 left-2 bg-red-600 text-[8px] sm:text-[10px] uppercase font-bold tracking-wider sm:tracking-widest px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-white">
                    {bike.category}
                  </span>
                </div>

                {/* Bike Details Content */}
                <div className="p-3 sm:p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-zinc-400 text-[9px] sm:text-xs font-semibold uppercase truncate">{bike.brand}</h3>
                    <h4 className="text-sm sm:text-lg font-bold text-zinc-900 group-hover:text-red-600 transition-colors duration-300 mt-0.5 truncate">
                      {bike.model}
                    </h4>

                    {/* Specs Badges */}
                    <div className="grid grid-cols-3 gap-1 sm:gap-2 mt-3 text-center">
                      <div className="bg-zinc-50 border border-zinc-100 rounded-md sm:rounded-lg py-1 px-0.5">
                        <p className="text-[8px] sm:text-[10px] text-zinc-400 font-medium">Trans</p>
                        <p className="text-[9px] sm:text-[11px] text-zinc-700 font-bold mt-0.5 truncate">{transmission === 'Automatic' ? 'Auto' : 'Manual'}</p>
                      </div>
                      <div className="bg-zinc-50 border border-zinc-100 rounded-md sm:rounded-lg py-1 px-0.5">
                        <p className="text-[8px] sm:text-[10px] text-zinc-400 font-medium">Fuel</p>
                        <p className="text-[9px] sm:text-[11px] text-zinc-700 font-bold mt-0.5 truncate">{fuel}</p>
                      </div>
                      <div className="bg-zinc-50 border border-zinc-100 rounded-md sm:rounded-lg py-1 px-0.5">
                        <p className="text-[8px] sm:text-[10px] text-zinc-400 font-medium">Seats</p>
                        <p className="text-[9px] sm:text-[11px] text-zinc-700 font-bold mt-0.5 truncate">{seats} Str</p>
                      </div>
                    </div>
                  </div>

                  {/* Footer Part: Pricing and Action */}
                  <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-zinc-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-0">
                    <div className="leading-tight">
                      <span className="text-zinc-400 text-[8px] sm:text-[10px] uppercase font-bold tracking-wider block">Per Day</span>
                      <span className="text-red-600 font-extrabold text-base sm:text-lg">₹{price}</span>
                    </div>
                    
                    {/* Book Now Button */}
                    <button
                      onClick={() => openBooking(bikeId)}
                      className="w-full sm:w-auto bg-red-600 hover:bg-red-700 text-white text-[10px] sm:text-xs font-bold px-3 sm:px-4 py-2 sm:py-2.5 rounded-md sm:rounded-lg transition-all duration-300 shadow-md hover:shadow-red-600/10 cursor-pointer text-center"
                    >
                      Book Now
                    </button>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </motion.div>

        {/* Explore All Link Button */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10 sm:mt-12"
        >
          <Link 
            href="/cars" 
            className="inline-block border-2 border-red-600 hover:bg-red-600 text-red-600 hover:text-white font-extrabold px-8 py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-red-600/10 text-sm sm:text-base cursor-pointer"
          >
            Explore All Bikes
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
