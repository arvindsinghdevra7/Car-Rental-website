'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { useBooking } from '@/context/BookingContext';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSearch } from 'react-icons/fa';

// Expanded Cars List for Fleet Page
const FLEET_CARS = [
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
  },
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

export default function FleetShowroom() {
  const { openBooking } = useBooking();
  const [dbCars, setDbCars] = useState([]);

  // Load database fleet dynamically on mount
  useEffect(() => {
    const fetchShowroom = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/cars');
        if (res.ok) {
          const data = await res.json();
          setDbCars(data);
        }
      } catch (err) {
        console.warn('Backend API offline, using fallback mock fleet.');
      }
    };
    fetchShowroom();
  }, []);

  const activeFleet = dbCars.length > 0 ? dbCars : FLEET_CARS;

  // Filters State
  const [category, setCategory] = useState('All');
  const [transmission, setTransmission] = useState('All');
  const [fuel, setFuel] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter Logic
  const filteredCars = activeFleet.filter((car) => {
    const isBike = car.category === 'Bike';
    const matchesCategory = 
      category === 'All' ||
      (category === 'Bike' && isBike) ||
      (category === 'Cars' && !isBike);
    const matchesTransmission = transmission === 'All' || (car.transmission || 'Manual') === transmission;
    const matchesFuel = fuel === 'All' || (car.fuel || 'Petrol') === fuel;
    const matchesSearch = car.brand.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          car.model.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesTransmission && matchesFuel && matchesSearch && car.isAvailable;
  });

  const resetFilters = () => {
    setCategory('All');
    setTransmission('All');
    setFuel('All');
    setSearchQuery('');
  };

  return (
    <section className="py-12 sm:py-20 bg-[#fbfbfa] text-zinc-900 min-h-[60vh] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* Filters Panel Card */}
        <div className="bg-white border border-zinc-200/80 rounded-2xl p-6 mb-12 shadow-[0_4px_20px_rgba(0,0,0,0.01)] flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Category Tabs */}
          <div className="flex bg-zinc-100 p-1 rounded-xl w-full md:w-auto overflow-x-auto scrollbar-none">
            {[
              { label: 'All', value: 'All' },
              { label: 'Cars', value: 'Cars' },
              { label: 'Bikes / Scooters', value: 'Bike' }
            ].map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value)}
                className="flex-grow md:flex-initial px-6 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all duration-200 cursor-pointer whitespace-nowrap text-zinc-500 hover:text-zinc-800"
                style={{
                  backgroundColor: category === cat.value ? '#dc2626' : 'transparent',
                  color: category === cat.value ? 'white' : ''
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Selector Dropdowns */}
          <div className="flex flex-wrap gap-4 w-full md:w-auto items-center justify-end">
            
            {/* Live Search Input Bar */}
            <div className="relative flex-grow md:flex-initial w-full md:w-60">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                <FaSearch size={13} />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search vehicle model..."
                className="w-full bg-zinc-50 border border-zinc-200 focus:border-red-600 rounded-xl pl-9 pr-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-700 focus:outline-none placeholder-zinc-400"
              />
            </div>

            {/* Transmission Selector */}
            <div className="flex-grow md:flex-initial">
              <select
                value={transmission}
                onChange={(e) => setTransmission(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-700 focus:outline-none focus:border-red-600 cursor-pointer"
              >
                <option value="All">All Transmissions</option>
                <option value="Manual">Manual</option>
                <option value="Automatic">Automatic</option>
              </select>
            </div>

            {/* Fuel Selector */}
            <div className="flex-grow md:flex-initial">
              <select
                value={fuel}
                onChange={(e) => setFuel(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-700 focus:outline-none focus:border-red-600 cursor-pointer"
              >
                <option value="All">All Fuel Types</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
              </select>
            </div>

            {/* Reset Button (Only visible when filters are custom active) */}
            {(category !== 'All' || transmission !== 'All' || fuel !== 'All' || searchQuery !== '') && (
              <button
                onClick={resetFilters}
                className="w-full md:w-auto text-xs text-red-600 hover:text-red-700 font-bold px-4 py-2 rounded-lg cursor-pointer transition-colors duration-200"
              >
                Reset Filters
              </button>
            )}

          </div>

        </div>

        {/* Cars Grid Showroom */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredCars.length > 0 ? (
              filteredCars.map((car) => {
                const carId = car._id || car.id;
                const price = car.pricePerDay || car.price;
                const seats = car.seats || (car.category === 'Bike' ? 2 : 5);
                const fuel = car.fuel || 'Petrol';
                const transmission = car.transmission || 'Manual';

                return (
                  <motion.div 
                    key={carId} 
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white border border-zinc-200/80 rounded-xl sm:rounded-2xl overflow-hidden hover:border-red-600/40 transition-all duration-300 flex flex-col group hover:translate-y-[-4px] shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
                  >
                    
                    {/* Car Image Header */}
                    <div className="relative h-[110px] sm:h-[180px] w-full p-2 sm:p-4 flex items-center justify-center bg-zinc-50/60 border-b border-zinc-100/80 overflow-hidden">
                      <div className="relative w-full h-full flex items-center justify-center">
                        <Image
                          src={car.image}
                          alt={`${car.brand} ${car.model}`}
                          width={260}
                          height={160}
                          sizes="(max-width: 768px) 50vw, 25vw"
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
              })
            ) : (
              /* No Cars Found Empty State */
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-2 lg:col-span-4 text-center py-20"
              >
                <p className="text-zinc-400 text-base font-bold">No vehicles match your selected filters.</p>
                <button
                  onClick={resetFilters}
                  className="text-red-600 hover:text-red-700 font-bold mt-3 underline cursor-pointer"
                >
                  Clear all filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
