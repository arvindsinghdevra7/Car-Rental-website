'use client';

import Image from 'next/image';
import { useBooking } from '@/context/BookingContext';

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

  return (
    <section className="py-20 bg-zinc-950 text-white relative">
      
      {/* Decorative Blur Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-red-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-3">
          <p className="text-red-500 uppercase tracking-widest text-sm font-bold">Our Premium Fleet</p>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Featured Rental Cars</h2>
          <div className="w-16 h-[3px] bg-red-600 mx-auto mt-4"></div>
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURED_CARS.map((car) => (
            <div 
              key={car.id} 
              className="bg-zinc-900/50 border border-zinc-800/80 rounded-2xl overflow-hidden hover:border-red-600/40 transition-all duration-300 flex flex-col group hover:translate-y-[-4px] shadow-lg"
            >
              
              {/* Car Image Header */}
              <div className="relative h-[180px] w-full p-4 flex items-center justify-center bg-zinc-900 border-b border-zinc-800/60 overflow-hidden">
                <Image
                  src={car.image}
                  alt={`${car.brand} ${car.model}`}
                  width={260}
                  height={160}
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Category Tag */}
                <span className="absolute top-3 left-3 bg-red-600 text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-full text-white">
                  {car.category}
                </span>
              </div>

              {/* Car Details Content */}
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-zinc-400 text-xs font-semibold uppercase">{car.brand}</h3>
                  <h4 className="text-lg font-bold text-white group-hover:text-red-500 transition-colors duration-300 mt-0.5">
                    {car.model}
                  </h4>

                  {/* Specs Badges */}
                  <div className="grid grid-cols-3 gap-2 mt-4 text-center">
                    <div className="bg-zinc-900 border border-zinc-800/55 rounded-lg py-1.5 px-1">
                      <p className="text-[10px] text-zinc-500 font-medium">Trans</p>
                      <p className="text-[11px] text-zinc-300 font-bold mt-0.5">{car.transmission}</p>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800/55 rounded-lg py-1.5 px-1">
                      <p className="text-[10px] text-zinc-500 font-medium">Fuel</p>
                      <p className="text-[11px] text-zinc-300 font-bold mt-0.5">{car.fuel}</p>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800/55 rounded-lg py-1.5 px-1">
                      <p className="text-[10px] text-zinc-500 font-medium">Seats</p>
                      <p className="text-[11px] text-zinc-300 font-bold mt-0.5">{car.seats} Seats</p>
                    </div>
                  </div>
                </div>

                {/* Footer Part: Pricing and Action */}
                <div className="mt-6 pt-4 border-t border-zinc-800/60 flex justify-between items-center">
                  <div>
                    <span className="text-zinc-500 text-[10px] uppercase font-bold tracking-wider block">Per Day</span>
                    <span className="text-red-500 font-extrabold text-lg">₹{car.price}</span>
                  </div>
                  
                  {/* Trigger Booking Modal with this car preselected */}
                  <button
                    onClick={() => openBooking(car.id)}
                    className="bg-red-600 hover:bg-red-700 text-white text-xs font-bold px-4 py-2.5 rounded-lg transition-all duration-300 shadow-md hover:shadow-red-600/10 cursor-pointer"
                  >
                    Book Now
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
