import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useBooking } from '@/context/BookingContext';
import { motion } from 'framer-motion';

// Featured Cars List (Mock Data)
const FEATURED_CARS = [
  {
    id: '1',
    brand: 'Mahindra',
    model: 'Thar 4x4',
    category: 'SUV',
    transmission: 'Manual',
    fuel: 'Diesel',
    seats: 4,
    price: 3500,
    image: '/thar.png'
  },
  {
    id: '2',
    brand: 'Maruti Suzuki',
    model: 'Swift VXI',
    category: 'Hatchback',
    transmission: 'Manual',
    fuel: 'Petrol',
    seats: 5,
    price: 1500,
    image: '/swift.png'
  },
  {
    id: '3',
    brand: 'Hyundai',
    model: 'Creta SX',
    category: 'SUV',
    transmission: 'Automatic',
    fuel: 'Petrol',
    seats: 5,
    price: 2500,
    image: '/creta.png'
  },
  {
    id: '4',
    brand: 'Toyota',
    model: 'Fortuner Legender',
    category: 'SUV',
    transmission: 'Automatic',
    fuel: 'Diesel',
    seats: 7,
    price: 5000,
    image: '/fortuner.png'
  }
];

export default function FeaturedCars() {
  const { openBooking } = useBooking();
  const [dbCars, setDbCars] = useState([]);

  // Load database cars dynamically on mount
  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/cars');
        if (res.ok) {
          const data = await res.json();
          // Filter out bikes and limit to first 4 entries
          const cars = data.filter(c => c.category !== 'Bike' && c.isAvailable).slice(0, 4);
          setDbCars(cars);
        }
      } catch (err) {
        console.warn('Backend offline, using fallback mock fleet.');
      }
    };
    fetchFeatured();
  }, []);

  const activeList = dbCars.length > 0 ? dbCars : FEATURED_CARS;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="py-12 sm:py-20 bg-[#fbfbfa] text-zinc-900 relative">
      
      {/* Decorative Warm Accent Light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] h-[150px] sm:h-[300px] bg-red-600/[0.03] rounded-full blur-[80px] sm:blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-16 space-y-2 sm:space-y-3"
        >
          <p className="text-red-600 uppercase tracking-widest text-xs sm:text-sm font-bold">Our Premium Fleet</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-900">Featured Rental Cars</h2>
          <div className="w-12 sm:w-16 h-[3px] bg-red-600 mx-auto mt-2 sm:mt-4"></div>
        </motion.div>

        {/* Cars Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-8"
        >
          {activeList.map((car) => {
            const carId = car._id || car.id;
            const price = car.pricePerDay || car.price;
            const seats = car.seats || 5;
            const fuel = car.fuel || 'Petrol';
            const transmission = car.transmission || 'Manual';

            return (
              <motion.div 
                key={carId} 
                variants={cardVariants}
                className="bg-white border border-zinc-200/80 rounded-xl sm:rounded-2xl overflow-hidden hover:border-red-600/40 transition-all duration-300 flex flex-col group hover:translate-y-[-4px] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.08)]"
              >
                
                {/* Car Image Header */}
                <div className="relative h-[110px] sm:h-[180px] w-full p-2 sm:p-4 flex items-center justify-center bg-zinc-50/60 border-b border-zinc-100/80 overflow-hidden">
                  <div className="relative w-full h-full flex items-center justify-center">
                    <Image
                      src={car.image}
                      alt={`${car.brand} ${car.model}`}
                      width={260}
                      height={160}
                      className="object-contain w-auto h-full max-h-[80px] sm:max-h-none group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  
                  {/* Category Tag */}
                  <span className="absolute top-2 left-2 bg-red-600 text-[8px] sm:text-[10px] uppercase font-bold tracking-wider sm:tracking-widest px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-white">
                    {car.category}
                  </span>
                </div>

                {/* Car Details Content */}
                <div className="p-3 sm:p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="text-zinc-400 text-[9px] sm:text-xs font-semibold uppercase truncate">{car.brand}</h3>
                    <h4 className="text-sm sm:text-lg font-bold text-zinc-900 group-hover:text-red-600 transition-colors duration-300 mt-0.5 truncate">
                      {car.model}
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
                      onClick={() => openBooking(carId)}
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
            Explore All Cars
          </Link>
        </motion.div>

      </div>
    </section>
  );
}